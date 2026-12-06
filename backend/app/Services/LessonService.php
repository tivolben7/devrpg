<?php

namespace App\Services;

use App\Models\CatalogLesson;
use App\Models\LessonCompletion;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class LessonService
{
    public function __construct(
        private readonly XpService $xp,
        private readonly SkillService $skills,
        private readonly ReviewService $reviews,
        private readonly StreakService $streak,
        private readonly AchievementService $achievements,
    ) {
    }

    public function complete(User $user, string $lessonId): array
    {
        $lesson = CatalogLesson::find($lessonId);
        if (! $lesson) {
            throw new NotFoundHttpException('Урок не найден в каталоге.');
        }

        return DB::transaction(function () use ($user, $lesson) {
            $completion = LessonCompletion::firstOrCreate(
                ['user_id' => $user->id, 'lesson_id' => $lesson->id],
                ['xp_awarded' => $lesson->xp, 'completed_at' => now()],
            );

            $awarded = 0;
            if ($completion->wasRecentlyCreated) {
                $awarded = $this->xp->award($user, $lesson->xp, 'lesson', $lesson->title, 'Урок пройден', $lesson->territory_id);
                foreach ($lesson->skills ?? [] as $skill) {
                    $this->skills->set($user, $skill, 1, 'lesson');
                }
                $this->reviews->schedule($user, $lesson->id, 'good');
                $this->streak->touch($user);
                $this->achievements->evaluate($user);
            }

            return [
                'lessonId' => $lesson->id,
                'awarded' => $awarded,
                'alreadyCompleted' => ! $completion->wasRecentlyCreated,
            ];
        });
    }
}
