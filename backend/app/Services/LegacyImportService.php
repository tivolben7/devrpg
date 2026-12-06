<?php

namespace App\Services;

use App\Models\Achievement;
use App\Models\ActivityEntry;
use App\Models\CatalogExercise;
use App\Models\CatalogLesson;
use App\Models\CatalogProject;
use App\Models\CatalogSkill;
use App\Models\LearningProgress;
use App\Models\LessonCompletion;
use App\Models\ProjectProgress;
use App\Models\QuizResult;
use App\Models\Review;
use App\Models\User;
use App\Models\UserAchievement;
use App\Models\UserExperience;
use App\Models\UserFavorite;
use App\Models\UserNote;
use App\Models\UserSkill;
use App\Support\Levels;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class LegacyImportService
{
    /**
     * Однократно переносит прогресс из localStorage в серверную модель.
     * Повторный вызов ничего не меняет: legacy_imported_at защищает от двойного XP.
     */
    public function import(User $user, array $payload): array
    {
        $progress = LearningProgress::firstOrCreate(['user_id' => $user->id]);
        if ($progress->legacy_imported_at) {
            return ['imported' => false, 'reason' => 'already-imported'];
        }

        $catalogLessons = CatalogLesson::pluck('id')->flip();
        $catalogExercises = CatalogExercise::pluck('id')->flip();
        $catalogSkills = CatalogSkill::pluck('id')->flip();
        $catalogProjects = CatalogProject::all()->keyBy('id');
        $achievementKeys = Achievement::pluck('id', 'key');

        DB::transaction(function () use ($user, $payload, $progress, $catalogLessons, $catalogExercises, $catalogSkills, $catalogProjects, $achievementKeys) {
            $experience = UserExperience::firstOrCreate(['user_id' => $user->id], ['xp' => 0, 'level' => 1]);
            $xp = max($experience->xp, (int) ($payload['xp'] ?? 0));
            $experience->xp = $xp;
            $experience->level = Levels::levelForXp($xp);
            $experience->save();

            foreach ((array) ($payload['completedLessons'] ?? []) as $lessonId => $completedAt) {
                if (! $catalogLessons->has($lessonId)) {
                    continue;
                }
                LessonCompletion::firstOrCreate(
                    ['user_id' => $user->id, 'lesson_id' => $lessonId],
                    ['xp_awarded' => 0, 'completed_at' => $this->date($completedAt)],
                );
            }

            foreach ((array) ($payload['quizResults'] ?? []) as $lessonId => $quiz) {
                if (! $catalogLessons->has($lessonId)) {
                    continue;
                }
                $row = QuizResult::firstOrCreate(
                    ['user_id' => $user->id, 'lesson_id' => $lessonId],
                    ['attempts' => 0, 'best_correct' => 0, 'total' => 0, 'last_correct' => 0, 'last_at' => now()],
                );
                $row->attempts = max($row->attempts, (int) ($quiz['attempts'] ?? 0));
                $row->best_correct = max($row->best_correct, (int) ($quiz['bestCorrect'] ?? 0));
                $row->total = max($row->total, (int) ($quiz['total'] ?? 0));
                $row->last_at = $this->date($quiz['lastAt'] ?? null);
                $row->save();
            }

            foreach ((array) ($payload['skills'] ?? []) as $skillId => $skill) {
                if (! $catalogSkills->has($skillId)) {
                    continue;
                }
                $row = UserSkill::firstOrNew(['user_id' => $user->id, 'skill_id' => $skillId]);
                $level = min(4, max(0, (int) ($skill['level'] ?? 0)));
                if (! $row->exists || $row->level < $level) {
                    $row->level = $level;
                    $row->source = 'import';
                    $row->updated_at = $this->date($skill['updatedAt'] ?? null);
                    $row->save();
                }
            }

            foreach ((array) ($payload['exerciseAttempts'] ?? []) as $attempt) {
                if (! $catalogExercises->has($attempt['exerciseId'] ?? '')) {
                    continue;
                }
                $this->importAttempt($user, $attempt);
            }

            foreach ((array) ($payload['projects'] ?? []) as $projectId => $project) {
                $catalog = $catalogProjects->get($projectId);
                if (! $catalog) {
                    continue;
                }
                $validStages = collect($catalog->stages ?? [])->pluck('id')->all();
                $stages = array_values(array_intersect((array) ($project['completedStages'] ?? []), $validStages));
                $row = ProjectProgress::firstOrCreate(
                    ['user_id' => $user->id, 'project_id' => $projectId],
                    ['completed_stages' => [], 'last_at' => now()],
                );
                $row->completed_stages = array_values(array_unique(array_merge($row->completed_stages ?? [], $stages)));
                $row->notes = $row->notes ?: ($project['notes'] ?? null);
                $row->last_at = $this->date($project['lastAt'] ?? null);
                $row->save();
            }

            foreach ((array) ($payload['achievements'] ?? []) as $key) {
                if (isset($achievementKeys[$key])) {
                    UserAchievement::firstOrCreate(
                        ['user_id' => $user->id, 'achievement_id' => $achievementKeys[$key]],
                        ['unlocked_at' => now()],
                    );
                }
            }

            foreach ((array) ($payload['notes'] ?? []) as $lessonId => $text) {
                if (! $catalogLessons->has($lessonId) || trim((string) $text) === '') {
                    continue;
                }
                UserNote::updateOrCreate(
                    ['user_id' => $user->id, 'lesson_id' => $lessonId],
                    ['text' => mb_substr((string) $text, 0, 20000)],
                );
            }

            foreach ((array) ($payload['favorites'] ?? []) as $lessonId) {
                if ($catalogLessons->has($lessonId)) {
                    UserFavorite::firstOrCreate(['user_id' => $user->id, 'lesson_id' => $lessonId]);
                }
            }

            foreach ((array) ($payload['reviews'] ?? []) as $lessonId => $review) {
                if (! $catalogLessons->has($lessonId)) {
                    continue;
                }
                Review::updateOrCreate(
                    ['user_id' => $user->id, 'lesson_id' => $lessonId],
                    [
                        'due_at' => $this->date($review['dueAt'] ?? null),
                        'interval_days' => max(1, (int) ($review['intervalDays'] ?? 1)),
                        'ease' => (float) ($review['ease'] ?? 2.3),
                        'reps' => max(0, (int) ($review['reps'] ?? 0)),
                        'last_result' => $review['lastResult'] ?? null,
                    ],
                );
            }

            $streak = (array) ($payload['streak'] ?? []);
            $progress->streak_count = max($progress->streak_count, (int) ($streak['count'] ?? 0));
            $progress->streak_best = max($progress->streak_best, (int) ($streak['best'] ?? 0));
            $progress->streak_last_day = $streak['lastDay'] ?: $progress->streak_last_day;
            $onboarding = (array) ($payload['onboarding'] ?? []);
            $progress->onboarding_completed = $progress->onboarding_completed || (bool) ($onboarding['completed'] ?? false);
            $progress->onboarding_goal = $progress->onboarding_goal ?: ($onboarding['goal'] ?? null);
            $progress->diagnostics = array_merge($onboarding['diagnostics'] ?? [], $progress->diagnostics ?? []);
            $progress->lesson_positions = array_merge($payload['lessonPositions'] ?? [], $progress->lesson_positions ?? []);
            $progress->legacy_imported_at = now();
            $progress->save();

            foreach (array_reverse((array) ($payload['history'] ?? [])) as $entry) {
                ActivityEntry::create([
                    'user_id' => $user->id,
                    'type' => (string) ($entry['type'] ?? 'lesson'),
                    'title' => mb_substr((string) ($entry['title'] ?? 'Событие обучения'), 0, 200),
                    'detail' => isset($entry['detail']) ? mb_substr((string) $entry['detail'], 0, 255) : 'Перенесено из локального прогресса',
                    'xp' => (int) ($entry['xp'] ?? 0),
                    'tech' => $entry['tech'] ?? null,
                    'occurred_at' => $this->date($entry['at'] ?? null),
                ]);
            }
        });

        return ['imported' => true];
    }

    private function date(?string $value): Carbon
    {
        try {
            return $value ? Carbon::parse($value) : now();
        } catch (\Throwable) {
            return now();
        }
    }
    private function importAttempt(User $user, array $attempt): void
    {
        $exerciseId = (string) ($attempt['exerciseId'] ?? '');
        if ($exerciseId === '') {
            return;
        }
        $attemptNo = \App\Models\ExerciseAttempt::where('user_id', $user->id)->where('exercise_id', $exerciseId)->count() + 1;
        \App\Models\ExerciseAttempt::create([
            'user_id' => $user->id,
            'exercise_id' => $exerciseId,
            'attempt_no' => $attemptNo,
            'passed' => (bool) ($attempt['passed'] ?? false),
            'hints_used' => min(255, max(0, (int) ($attempt['hintsUsed'] ?? 0))),
            'code' => (array) ($attempt['code'] ?? ['html' => '', 'css' => '', 'js' => '']),
            'failed_tests' => (array) ($attempt['failedTests'] ?? []),
            'xp_awarded' => 0,
            'created_at' => isset($attempt['at']) ? Carbon::parse($attempt['at']) : now(),
        ]);
    }
}