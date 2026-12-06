<?php

namespace App\Services;

use App\Models\Achievement;
use App\Models\CatalogLesson;
use App\Models\ExerciseAttempt;
use App\Models\LessonCompletion;
use App\Models\ProjectProgress;
use App\Models\QuizResult;
use App\Models\Review;
use App\Models\User;
use App\Models\UserAchievement;
use App\Models\UserExperience;
use App\Models\UserNote;
use App\Models\UserSkill;
use Illuminate\Support\Facades\DB;

class AchievementService
{
    public function __construct(private readonly XpService $xp)
    {
    }

    /**
     * Пересчитывает достижения по серверным данным и выдаёт только новые.
     * Повторный вызов не начисляет награду второй раз.
     */
    public function evaluate(User $user): array
    {
        $stats = $this->stats($user);
        $unlocked = UserAchievement::where('user_id', $user->id)->pluck('achievement_id')->all();
        $new = [];

        foreach (Achievement::orderBy('id')->get() as $achievement) {
            if (in_array($achievement->id, $unlocked, true)) {
                continue;
            }
            if (! $this->satisfied($achievement->rule, $stats)) {
                continue;
            }

            DB::transaction(function () use ($user, $achievement, &$new) {
                $record = UserAchievement::firstOrCreate(
                    ['user_id' => $user->id, 'achievement_id' => $achievement->id],
                    ['unlocked_at' => now()],
                );
                if (! $record->wasRecentlyCreated) {
                    return;
                }
                $this->xp->award($user, $achievement->xp, 'achievement', $achievement->title, $achievement->description);
                $new[] = $achievement->key;
            });
        }

        return $new;
    }

    public function stats(User $user): array
    {
        $experience = UserExperience::where('user_id', $user->id)->first();
        $streak = DB::table('learning_progress')->where('user_id', $user->id)->first();
        $activeStreak = 0;
        if ($streak?->streak_last_day) {
            $last = \Illuminate\Support\Carbon::parse($streak->streak_last_day)->toDateString();
            if (in_array($last, [now()->toDateString(), now()->subDay()->toDateString()], true)) {
                $activeStreak = (int) $streak->streak_count;
            }
        }

        $territories = LessonCompletion::query()
            ->where('lesson_completions.user_id', $user->id)
            ->join('catalog_lessons', 'catalog_lessons.id', '=', 'lesson_completions.lesson_id')
            ->distinct()
            ->count('catalog_lessons.territory_id');

        return [
            'lessons_completed' => LessonCompletion::where('user_id', $user->id)->count(),
            'perfect_quizzes' => QuizResult::where('user_id', $user->id)->whereColumn('best_correct', 'total')->where('total', '>', 0)->count(),
            'exercises_passed' => ExerciseAttempt::where('user_id', $user->id)->where('passed', true)->distinct()->count('exercise_id'),
            'project_stages' => ProjectProgress::where('user_id', $user->id)->get()->sum(fn ($p) => count($p->completed_stages ?? [])),
            'level' => (int) ($experience->level ?? 1),
            'streak' => $activeStreak,
            'skills_at_least_2' => UserSkill::where('user_id', $user->id)->where('level', '>=', 2)->count(),
            'reviews' => (int) Review::where('user_id', $user->id)->sum('reps'),
            'territories_touched' => $territories,
            'notes' => UserNote::where('user_id', $user->id)->where('text', '!=', '')->count(),
        ];
    }

    private function satisfied(string $rule, array $stats): bool
    {
        return match ($rule) {
            'first-lesson' => $stats['lessons_completed'] >= 1,
            'lessons-5' => $stats['lessons_completed'] >= 5,
            'lessons-15' => $stats['lessons_completed'] >= 15,
            'perfect-quiz' => $stats['perfect_quizzes'] >= 1,
            'first-exercise' => $stats['exercises_passed'] >= 1,
            'exercises-5' => $stats['exercises_passed'] >= 5,
            'first-project-stage' => $stats['project_stages'] >= 1,
            'level-5' => $stats['level'] >= 5,
            'streak-3' => $stats['streak'] >= 3,
            'skills-10' => $stats['skills_at_least_2'] >= 10,
            'reviews-5' => $stats['reviews'] >= 5,
            'all-territories' => $stats['territories_touched'] >= 6,
            'notes-5' => $stats['notes'] >= 5,
            default => false,
        };
    }
}
