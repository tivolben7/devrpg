<?php

namespace Tests\Concerns;

use App\Models\LearningProgress;
use App\Models\Profile;
use App\Models\User;
use App\Models\UserExperience;
use App\Models\UserSetting;
use Database\Seeders\CatalogSeeder;

trait InteractsWithAcademy
{
    protected function setUpAcademy(): void
    {
        $this->seed(CatalogSeeder::class);
    }

    /** Создаёт пользователя со всеми связанными записями, как после регистрации. */
    protected function member(array $attributes = []): User
    {
        $user = User::factory()->create($attributes);
        Profile::create(['user_id' => $user->id, 'display_name' => $user->name]);
        UserSetting::create(['user_id' => $user->id]);
        LearningProgress::create(['user_id' => $user->id]);
        UserExperience::create(['user_id' => $user->id, 'xp' => 0, 'level' => 1]);

        return $user;
    }

    /** Запросы от SPA-домена: включает cookie-сессию Sanctum. */
    protected function spa(): static
    {
        return $this->withHeader('Origin', 'http://localhost:5180');
    }

    protected function xpOf(User $user): int
    {
        return (int) (UserExperience::where('user_id', $user->id)->value('xp') ?? 0);
    }
}
