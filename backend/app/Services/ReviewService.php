<?php

namespace App\Services;

use App\Models\Review;
use App\Models\User;

class ReviewService
{
    /** Интервальное повторение: та же схема, что и на клиенте. */
    public function next(array $current, string $result): array
    {
        $interval = (int) $current['interval_days'];
        $ease = (float) $current['ease'];
        $reps = (int) $current['reps'];

        if ($result === 'again') {
            $interval = 1;
            $ease = max(1.3, $ease - 0.2);
            $reps = 0;
        } elseif ($result === 'hard') {
            $interval = max(1, (int) round($interval * 1.4));
            $ease = max(1.3, $ease - 0.05);
            $reps++;
        } else {
            $interval = max(2, (int) round(max(1, $interval) * $ease));
            $ease = min(3, $ease + 0.05);
            $reps++;
        }

        return [
            'interval_days' => $interval,
            'ease' => $ease,
            'reps' => $reps,
            'due_at' => now()->addDays($interval),
            'last_result' => $result,
        ];
    }

    public function schedule(User $user, string $lessonId, string $result = 'good'): Review
    {
        $review = Review::firstOrCreate(
            ['user_id' => $user->id, 'lesson_id' => $lessonId],
            ['due_at' => now()->addDay(), 'interval_days' => 1, 'ease' => 2.3, 'reps' => 0],
        );

        $next = $this->next([
            'interval_days' => $review->interval_days,
            'ease' => $review->ease,
            'reps' => $review->reps,
        ], $result);

        $review->fill($next)->save();

        return $review;
    }

    public function answer(User $user, string $lessonId, string $result): Review
    {
        return $this->schedule($user, $lessonId, $result);
    }
}
