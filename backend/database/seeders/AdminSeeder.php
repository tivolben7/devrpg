<?php

namespace Database\Seeders;

use App\Models\Invitation;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class AdminSeeder extends Seeder
{
    /**
     * Создаёт первого администратора и приглашение для входа.
     * Пароль берётся из ADMIN_PASSWORD или генерируется и выводится один раз.
     */
    public function run(): void
    {
        $email = (string) env('ADMIN_EMAIL', 'admin@example.com');
        $password = (string) env('ADMIN_PASSWORD', Str::password(16));

        $admin = User::firstOrCreate(
            ['email' => $email],
            ['name' => 'Администратор', 'password' => Hash::make($password), 'role' => 'admin'],
        );
        $admin->forceFill(['role' => 'admin'])->save();

        $invitation = Invitation::firstOrCreate(
            ['created_by' => $admin->id, 'used_at' => null],
            ['code' => Str::upper(Str::random(4)) . '-' . Str::upper(Str::random(4)) . '-' . Str::upper(Str::random(4)), 'expires_at' => now()->addDays(14)],
        );

        $this->command?->warn("Администратор: {$email}");
        if (! env('ADMIN_PASSWORD') && $admin->wasRecentlyCreated) {
            $this->command?->warn("Сгенерированный пароль (сохраните и удалите из истории): {$password}");
        }
        $this->command?->warn("Приглашение для регистрации: {$invitation->code}");
    }
}
