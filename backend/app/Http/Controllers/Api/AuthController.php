<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\ForgotPasswordRequest;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterRequest;
use App\Http\Requests\Auth\ResetPasswordRequest;
use App\Models\Invitation;
use App\Models\LearningProgress;
use App\Models\Profile;
use App\Models\User;
use App\Models\UserExperience;
use App\Models\UserSetting;
use App\Services\InvitationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Password;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(RegisterRequest $request, InvitationService $invitations): JsonResponse
    {
        $data = $request->validated();
        $invitation = $invitations->valid($data['invitation']);

        $user = DB::transaction(function () use ($data, $invitation) {
            $locked = Invitation::whereKey($invitation->id)->lockForUpdate()->first();
            if (! $locked || $locked->used_at) {
                throw ValidationException::withMessages(['invitation' => 'Приглашение уже использовано.']);
            }

            $user = User::create([
                'name' => $data['name'],
                'email' => $data['email'],
                'password' => $data['password'],
                'role' => 'member',
            ]);

            Profile::create(['user_id' => $user->id, 'display_name' => $data['name']]);
            UserSetting::create(['user_id' => $user->id]);
            LearningProgress::create(['user_id' => $user->id]);
            UserExperience::create(['user_id' => $user->id, 'xp' => 0, 'level' => 1]);

            $locked->forceFill(['used_by' => $user->id, 'used_at' => now()])->save();

            return $user;
        });

        Auth::guard('web')->login($user);
        $request->session()->regenerate();

        return response()->json(['user' => $this->userPayload($user)], 201);
    }

    public function login(LoginRequest $request): JsonResponse
    {
        $request->authenticate();
        $request->session()->regenerate();

        $user = $request->user();
        $user->forceFill(['last_seen_at' => now()])->save();

        return response()->json(['user' => $this->userPayload($user)]);
    }

    public function logout(Request $request): JsonResponse
    {
        $token = $request->user()?->currentAccessToken();
        if ($token instanceof \Laravel\Sanctum\PersonalAccessToken) {
            $token->delete();
        }
        if ($request->hasSession()) {
            \Illuminate\Support\Facades\Auth::guard('web')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();
        }

        return response()->json(['message' => 'Вы вышли из аккаунта.']);
    }

    public function me(Request $request): JsonResponse
    {
        $user = $request->user();
        $user->forceFill(['last_seen_at' => now()])->save();

        return response()->json([
            'user' => $this->userPayload($user),
            'profile' => $user->profile,
            'settings' => $user->settings,
        ]);
    }

    public function forgotPassword(ForgotPasswordRequest $request): JsonResponse
    {
        Password::sendResetLink($request->only('email'));

        // Ответ не раскрывает, существует ли email.
        return response()->json(['message' => 'Если аккаунт существует, письмо со ссылкой отправлено.']);
    }

    public function resetPassword(ResetPasswordRequest $request): JsonResponse
    {
        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function (User $user, string $password) {
                $user->forceFill(['password' => $password])->save();
            },
        );

        if ($status !== Password::PASSWORD_RESET) {
            throw ValidationException::withMessages(['email' => 'Ссылка недействительна или устарела.']);
        }

        return response()->json(['message' => 'Пароль обновлён. Войдите с новым паролем.']);
    }

    private function userPayload(User $user): array
    {
        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $user->role,
        ];
    }
}
