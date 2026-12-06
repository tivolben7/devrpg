<?php

namespace Tests\Feature;

use App\Models\Invitation;
use App\Models\User;
use App\Services\InvitationService;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Password;
use Laravel\Sanctum\Sanctum;
use Tests\Concerns\InteractsWithAcademy;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use InteractsWithAcademy, RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->setUpAcademy();
    }

    public function test_registration_requires_a_valid_invitation(): void
    {
        $this->spa()->postJson('/api/auth/register', [
            'name' => 'Анна',
            'email' => 'anna@example.com',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
            'invitation' => 'NOPE-NOPE-NOPE',
        ])->assertStatus(422)->assertJsonValidationErrors('invitation');

        $this->assertDatabaseMissing('users', ['email' => 'anna@example.com']);
    }

    public function test_registration_with_invitation_creates_account_and_uses_invitation(): void
    {
        $invitation = app(InvitationService::class)->create(null);

        $this->spa()->postJson('/api/auth/register', [
            'name' => 'Анна',
            'email' => 'anna@example.com',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
            'invitation' => $invitation->code,
        ])->assertCreated()->assertJsonPath('user.email', 'anna@example.com');

        $user = User::where('email', 'anna@example.com')->firstOrFail();
        $this->assertSame('member', $user->role);
        $this->assertNotNull($user->profile);
        $this->assertNotNull($user->settings);
        $this->assertNotNull($user->learningProgress);
        $this->assertNotNull($user->experience);
        $this->assertNotNull($invitation->fresh()->used_at);

        // Повторно то же приглашение использовать нельзя.
        $this->spa()->postJson('/api/auth/register', [
            'name' => 'Другой',
            'email' => 'other@example.com',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
            'invitation' => $invitation->code,
        ])->assertStatus(422);
    }

    public function test_login_and_logout_flow(): void
    {
        $user = $this->member(['email' => 'user@example.com']);

        $this->spa()->postJson('/api/auth/login', [
            'email' => 'user@example.com',
            'password' => 'password',
        ])->assertOk()->assertJsonPath('user.id', $user->id);

        $this->spa()->getJson('/api/auth/me')->assertOk()->assertJsonPath('user.id', $user->id);

        $this->spa()->postJson('/api/auth/logout')->assertOk();
    }

    public function test_login_with_wrong_password_fails(): void
    {
        $this->member(['email' => 'user@example.com']);

        $this->spa()->postJson('/api/auth/login', [
            'email' => 'user@example.com',
            'password' => 'wrong-password',
        ])->assertStatus(422)->assertJsonValidationErrors('email');
    }

    public function test_login_is_throttled_after_repeated_failures(): void
    {
        $this->member(['email' => 'user@example.com']);

        for ($i = 0; $i < 5; $i++) {
            $this->spa()->postJson('/api/auth/login', [
                'email' => 'user@example.com',
                'password' => 'wrong',
            ])->assertStatus(422);
        }

        $response = $this->spa()->postJson('/api/auth/login', [
            'email' => 'user@example.com',
            'password' => 'wrong',
        ])->assertStatus(422);

        $this->assertStringContainsString('Слишком много попыток', $response->json('errors.email.0'));
    }

    public function test_me_requires_authentication(): void
    {
        $this->getJson('/api/auth/me')->assertUnauthorized();
    }

    public function test_password_reset_sends_link_and_changes_password(): void
    {
        Notification::fake();
        $user = $this->member(['email' => 'reset@example.com']);

        $this->postJson('/api/auth/forgot-password', ['email' => 'reset@example.com'])
            ->assertOk()
            ->assertJsonPath('message', 'Если аккаунт существует, письмо со ссылкой отправлено.');

        Notification::assertSentTo($user, ResetPassword::class);

        $token = Password::broker()->createToken($user);

        $this->postJson('/api/auth/reset-password', [
            'token' => $token,
            'email' => 'reset@example.com',
            'password' => 'newpass123',
            'password_confirmation' => 'newpass123',
        ])->assertOk();

        $this->assertTrue(Hash::check('newpass123', $user->fresh()->password));
    }

    public function test_forgot_password_does_not_reveal_unknown_email(): void
    {
        $this->postJson('/api/auth/forgot-password', ['email' => 'ghost@example.com'])
            ->assertOk()
            ->assertJsonPath('message', 'Если аккаунт существует, письмо со ссылкой отправлено.');
    }

    public function test_reset_with_invalid_token_fails(): void
    {
        $this->member(['email' => 'reset@example.com']);

        $this->postJson('/api/auth/reset-password', [
            'token' => 'invalid-token',
            'email' => 'reset@example.com',
            'password' => 'newpass123',
            'password_confirmation' => 'newpass123',
        ])->assertStatus(422);
    }
}
