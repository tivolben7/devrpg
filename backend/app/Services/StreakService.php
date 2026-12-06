<?php

namespace App\Services;

use App\Models\LearningProgress;
use App\Models\User;

class StreakService
{
    public function touch(User $user): void
    {
        $progress = LearningProgress::firstOrCreate(['user_id' => $user->id]);
        $today = now()->toDateString();

        if ($progress->streak_last_day?->toDateString() === $today) {
            return;
        }

        $yesterday = now()->subDay()->toDateString();
        $progress->streak_count = $progress->streak_last_day?->toDateString() === $yesterday
            ? $progress->streak_count + 1
            : 1;
        $progress->streak_best = max($progress->streak_best, $progress->streak_count);
        $progress->streak_last_day = $today;
        $progress->save();
    }
}
