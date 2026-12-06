<?php

namespace Tests\Feature;

use App\Models\Invitation;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\Concerns\InteractsWithAcademy;
use Tests\TestCase;

class InvitationTest extends TestCase
{
    use InteractsWithAcademy, RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->setUpAcademy();
    }

    public function test_admin_can_create_and_list_invitations(): void
    {
        $admin = $this->member(['role' => 'admin']);
        Sanctum::actingAs($admin);

        $response = $this->postJson('/api/invitations', ['days' => 7])->assertCreated();
        $code = $response->json('invitation.code');
        $this->assertNotEmpty($code);

        $this->getJson('/api/invitations')->assertOk()->assertJsonFragment(['code' => $code]);
    }

    public function test_member_cannot_manage_invitations(): void
    {
        $member = $this->member();
        Sanctum::actingAs($member);

        $this->postJson('/api/invitations')->assertForbidden();
        $this->getJson('/api/invitations')->assertForbidden();
    }

    public function test_invitation_can_be_deleted_until_used(): void
    {
        $admin = $this->member(['role' => 'admin']);
        Sanctum::actingAs($admin);
        $invitation = app(\App\Services\InvitationService::class)->create($admin);

        $this->deleteJson('/api/invitations/' . $invitation->id)->assertOk();
        $this->assertDatabaseMissing('invitations', ['id' => $invitation->id]);
    }

    public function test_expired_invitation_is_rejected(): void
    {
        $invitation = Invitation::create([
            'code' => 'EXPIRED-CODE-0000',
            'expires_at' => now()->subDay(),
        ]);

        $this->spa()->postJson('/api/auth/register', [
            'name' => 'Поздний',
            'email' => 'late@example.com',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
            'invitation' => $invitation->code,
        ])->assertStatus(422)->assertJsonValidationErrors('invitation');
    }
}
