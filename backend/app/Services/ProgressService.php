<?php

namespace App\Services;

use App\Models\ActivityEntry;
use App\Models\LearningProgress;
use App\Models\LessonCompletion;
use App\Models\Profile;
use App\Models\QuizResult;
use App\Models\ExerciseAttempt;
use App\Models\HintUsage;
use App\Models\Review;
use App\Models\User;
use App\Models\UserAchievement;
use App\Models\UserExperience;
use App\Models\UserFavorite;
use App\Models\UserNote;
use App\Models\UserSkill;
use App\Models\UserSetting;
use App\Models\ProjectProgress;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class ProgressService
{
    /**
     * Собирает полное состояние пользователя в формате, который уже понимает Pinia-store.
     * Сервер — источник подтверждённых данных, клиент хранит только кеш.
     */
    public function snapshot(User $user): array
    {
        $experience = UserExperience::firstOrCreate(['user_id' => $user->id], ['xp' => 0, 'level' => 1]);
        $progress = LearningProgress::firstOrCreate(['user_id' => $user->id]);
        $settings = UserSetting::firstOrCreate(['user_id' => $user->id]);
        $profile = Profile::firstOrCreate(['user_id' => $user->id], ['display_name' => $user->name]);

        $completedLessons = $user->lessonCompletions()->get()
            ->mapWithKeys(fn ($completion) => [
                $completion->lesson_id => $completion->completed_at?->toIso8601String() ?? now()->toIso8601String(),
            ])->all();

        $quizResults = $user->quizResults()->get()
            ->mapWithKeys(fn ($quiz) => [
                $quiz->lesson_id => [
                    'lessonId' => $quiz->lesson_id,
                    'attempts' => $quiz->attempts,
                    'bestCorrect' => $quiz->best_correct,
                    'total' => $quiz->total,
                    'lastAt' => $quiz->last_at?->toIso8601String(),
                ],
            ])->all();

        $skills = $user->skills()->get()
            ->mapWithKeys(fn ($skill) => [
                $skill->skill_id => [
                    'level' => $skill->level,
                    'updatedAt' => $skill->updated_at?->toIso8601String(),
                    'source' => $skill->source,
                ],
            ])->all();

        $exerciseAttempts = $user->exerciseAttempts()->orderByDesc('id')->limit(200)->get()
            ->map(fn ($attempt) => [
                'id' => 'attempt-' . $attempt->id,
                'exerciseId' => $attempt->exercise_id,
                'at' => $attempt->created_at?->toIso8601String(),
                'passed' => $attempt->passed,
                'attempts' => $attempt->attempt_no,
                'hintsUsed' => $attempt->hints_used,
                'code' => $attempt->code ?? ['html' => '', 'css' => '', 'js' => ''],
                'failedTests' => $attempt->failed_tests ?? [],
            ])->all();

        $projects = $user->projects()->get()
            ->mapWithKeys(fn ($project) => [
                $project->project_id => [
                    'completedStages' => $project->completed_stages ?? [],
                    'lastAt' => $project->last_at?->toIso8601String(),
                    'notes' => $project->notes ?? '',
                ],
            ])->all();

        $achievements = UserAchievement::query()
            ->where('user_achievements.user_id', $user->id)
            ->join('achievements', 'achievements.id', '=', 'user_achievements.achievement_id')
            ->orderBy('user_achievements.unlocked_at')
            ->pluck('achievements.key')
            ->all();

        $notes = $user->notes()->get()->mapWithKeys(fn ($note) => [$note->lesson_id => $note->text])->all();
        $favorites = $user->favorites()->pluck('lesson_id')->all();

        $history = ActivityEntry::where('user_id', $user->id)->orderByDesc('id')->limit(250)->get()
            ->map(fn ($entry) => [
                'id' => 'act-' . $entry->id,
                'at' => $entry->occurred_at?->toIso8601String(),
                'type' => $entry->type,
                'title' => $entry->title,
                'detail' => $entry->detail,
                'xp' => $entry->xp,
                'tech' => $entry->tech,
            ])->all();

        $reviews = $user->reviews()->get()
            ->mapWithKeys(fn ($review) => [
                $review->lesson_id => [
                    'lessonId' => $review->lesson_id,
                    'dueAt' => $review->due_at?->toIso8601String(),
                    'intervalDays' => $review->interval_days,
                    'ease' => $review->ease,
                    'reps' => $review->reps,
                    'lastResult' => $review->last_result,
                ],
            ])->all();

        return [
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
            ],
            'xp' => (int) $experience->xp,
            'level' => (int) $experience->level,
            'completedLessons' => $completedLessons,
            'quizResults' => $quizResults,
            'skills' => $skills,
            'exerciseAttempts' => $exerciseAttempts,
            'projects' => $projects,
            'achievements' => $achievements,
            'notes' => $notes,
            'favorites' => $favorites,
            'history' => $history,
            'reviews' => $reviews,
            'streak' => [
                'count' => $progress->streak_count,
                'best' => $progress->streak_best,
                'lastDay' => $progress->streak_last_day?->toDateString() ?? '',
            ],
            'onboarding' => [
                'completed' => (bool) $progress->onboarding_completed,
                'goal' => $progress->onboarding_goal,
                'diagnostics' => $progress->diagnostics ?? [],
            ],
            'lessonPositions' => $progress->lesson_positions ?? [],
            'settings' => [
                'theme' => $settings->theme,
                'sidebarCollapsed' => (bool) $settings->sidebar_collapsed,
                'lessonFontSize' => $settings->lesson_font_size,
                'motion' => $settings->motion,
                'explanationMode' => $settings->explanation_mode,
            ],
            'profile' => [
                'displayName' => $profile->display_name,
                'avatarColor' => $profile->avatar_color,
                'bio' => $profile->bio,
                'goal' => $profile->goal,
            ],
            'serverTime' => Carbon::now()->toIso8601String(),
        ];
    }

    /**
     * Полный сброс учебного прогресса пользователя на сервере.
     * Аккаунт, настройки и профиль сохраняются; история sync_operations остаётся
     * для защиты от повторного применения старых операций.
     */
    public function reset(User $user): array
    {
        DB::transaction(function () use ($user) {
            LessonCompletion::where('user_id', $user->id)->delete();
            QuizResult::where('user_id', $user->id)->delete();
            ExerciseAttempt::where('user_id', $user->id)->delete();
            HintUsage::where('user_id', $user->id)->delete();
            UserSkill::where('user_id', $user->id)->delete();
            UserAchievement::where('user_id', $user->id)->delete();
            ProjectProgress::where('user_id', $user->id)->delete();
            Review::where('user_id', $user->id)->delete();
            UserNote::where('user_id', $user->id)->delete();
            UserFavorite::where('user_id', $user->id)->delete();
            ActivityEntry::where('user_id', $user->id)->delete();

            $progress = LearningProgress::firstOrCreate(['user_id' => $user->id]);
            $progress->fill([
                'streak_count' => 0,
                'streak_best' => 0,
                'streak_last_day' => null,
                'onboarding_completed' => false,
                'onboarding_goal' => null,
                'diagnostics' => null,
                'lesson_positions' => null,
            ])->save();

            $experience = UserExperience::firstOrCreate(['user_id' => $user->id], ['xp' => 0, 'level' => 1]);
            $experience->fill(['xp' => 0, 'level' => 1])->save();
        });

        return $this->snapshot($user->fresh());
    }
}
