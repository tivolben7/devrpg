<?php

namespace App\Services;

use App\Models\Invitation;
use App\Models\User;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class InvitationService
{
    public function create(?User $creator, ?string $email = null, ?int $days = 14): Invitation
    {
        return Invitation::create([
            'code' => Str::upper(Str::random(4)) . '-' . Str::upper(Str::random(4)) . '-' . Str::upper(Str::random(4)),
            'email' => $email,
            'created_by' => $creator?->id,
            'expires_at' => $days ? now()->addDays($days) : null,
        ]);
    }

    /** Проверяет приглашение и возвращает его для регистрации. */
    public function valid(string $code): Invitation
    {
        $invitation = Invitation::where('code', Str::upper(trim($code)))->first();

        if (! $invitation) {
            throw ValidationException::withMessages(['invitation' => 'Приглашение не найдено.']);
        }
        if ($invitation->used_at) {
            throw ValidationException::withMessages(['invitation' => 'Приглашение уже использовано.']);
        }
        if ($invitation->expires_at && $invitation->expires_at->isPast()) {
            throw ValidationException::withMessages(['invitation' => 'Срок действия приглашения истёк.']);
        }

        return $invitation;
    }
}
