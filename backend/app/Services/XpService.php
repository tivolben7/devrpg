<?php

namespace App\Services;

use App\Models\ActivityEntry;
use App\Models\User;
use App\Models\UserExperience;
use App\Support\Levels;
use Illuminate\Support\Facades\DB;

class XpService
{
    /**
     * Начисляет XP и пишет запись в историю обучения.
     * Вызывается только из серверной логики после подтверждённого события.
     */
    public function award(
        User $user,
        int $amount,
        string $type,
        string $title,
        ?string $detail = null,
        ?string $tech = null,
    ): int {
        if ($amount <= 0) {
            return 0;
        }

        return DB::transaction(function () use ($user, $amount, $type, $title, $detail, $tech) {
            $experience = UserExperience::firstOrCreate(
                ['user_id' => $user->id],
                ['xp' => 0, 'level' => 1],
            );
            $experience->xp += $amount;
            $experience->level = Levels::levelForXp($experience->xp);
            $experience->save();

            ActivityEntry::create([
                'user_id' => $user->id,
                'type' => $type,
                'title' => $title,
                'detail' => $detail,
                'xp' => $amount,
                'tech' => $tech,
                'occurred_at' => now(),
            ]);

            return $amount;
        });
    }

    public function totalXp(User $user): int
    {
        return (int) (UserExperience::where('user_id', $user->id)->value('xp') ?? 0);
    }
}
