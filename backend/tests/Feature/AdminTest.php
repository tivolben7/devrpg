<?php

namespace Tests\Feature;

use App\Models\ExerciseAttempt;
use App\Models\LessonCompletion;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\Sanctum;
use Tests\Concerns\InteractsWithAcademy;
use Tests\TestCase;

class AdminTest extends TestCase
{
    use InteractsWithAcademy, RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->setUpAcademy();
    }

    private function learnerWithProgress(): User
    {
        $user = $this->member(['name' => 'Ученик']);
        LessonCompletion::create([
            'user_id' => $user->id,
            'lesson_id' => 'html-document',
            'xp_awarded' => 40,
            'completed_at' => now(),
        ]);
        ExerciseAttempt::create([
            'user_id' => $user->id,
            'exercise_id' => 'html-ex-card',
            'attempt_no' => 1,
            'passed' => true,
            'hints_used' => 1,
            'code' => ['html' => '', 'css' => '', 'js' => ''],
            'failed_tests' => [],
            'xp_awarded' => 51,
            'created_at' => now(),
        ]);
        \App\Models\QuizResult::create([
            'user_id' => $user->id,
            'lesson_id' => 'html-document',
            'attempts' => 1,
            'best_correct' => 2,
            'total' => 3,
            'last_correct' => 2,
            'last_at' => now(),
        ]);
        $user->experience()->update(['xp' => 91, 'level' => 1]);

        return $user;
    }

    public function test_member_cannot_access_admin_endpoints(): void
    {
        $member = $this->member();
        Sanctum::actingAs($member);

        $this->getJson('/api/admin/overview')->assertForbidden();
        $this->getJson('/api/admin/users')->assertForbidden();
        $this->patchJson("/api/admin/users/{$member->id}/role", ['role' => 'admin'])->assertForbidden();
    }

    public function test_admin_sees_platform_overview(): void
    {
        $admin = $this->member(['role' => 'admin']);
        $this->learnerWithProgress();
        Sanctum::actingAs($admin);

        $response = $this->getJson('/api/admin/overview')->assertOk();
        $response->assertJsonPath('users.total', 2);
        $response->assertJsonPath('users.admins', 1);
        $response->assertJsonPath('learning.lessons_completed', 1);
        $response->assertJsonPath('learning.exercise_solutions', 1);
        $this->assertGreaterThanOrEqual(91, $response->json('learning.total_xp'));
    }

    public function test_admin_lists_users_with_learning_stats_and_search(): void
    {
        $admin = $this->member(['role' => 'admin']);
        $learner = $this->learnerWithProgress();
        Sanctum::actingAs($admin);

        $response = $this->getJson('/api/admin/users')->assertOk();
        $row = collect($response->json('data'))->firstWhere('id', $learner->id);
        $this->assertNotNull($row);
        $this->assertSame(1, $row['lessons_completed']);
        $this->assertSame(1, $row['exercises_solved']);

        $search = $this->getJson('/api/admin/users?search=Ученик')->assertOk();
        $this->assertSame(1, $search->json('meta.total'));
    }

    public function test_admin_sees_user_detail(): void
    {
        $admin = $this->member(['role' => 'admin']);
        $learner = $this->learnerWithProgress();
        Sanctum::actingAs($admin);

        $response = $this->getJson("/api/admin/users/{$learner->id}")->assertOk();
        $response->assertJsonPath('user.id', $learner->id);
        $response->assertJsonPath('exercise.passed', 1);
        $response->assertJsonPath('lessons_by_territory.html', 1);
        $this->assertNotEmpty($response->json('quiz'));
    }

    public function test_admin_can_promote_and_demote_users_but_not_the_last_admin(): void
    {
        $admin = $this->member(['role' => 'admin']);
        $member = $this->member();
        Sanctum::actingAs($admin);

        $this->patchJson("/api/admin/users/{$member->id}/role", ['role' => 'admin'])
            ->assertOk()->assertJsonPath('user.role', 'admin');
        $this->assertSame('admin', $member->fresh()->role);

        $this->patchJson("/api/admin/users/{$member->id}/role", ['role' => 'member'])
            ->assertOk()->assertJsonPath('user.role', 'member');

        // Последний администратор остаётся администратором.
        $this->patchJson("/api/admin/users/{$admin->id}/role", ['role' => 'member'])
            ->assertStatus(422)
            ->assertJsonValidationErrors('role');
        $this->assertSame('admin', $admin->fresh()->role);
    }

    public function test_admin_resets_password_and_revokes_tokens(): void
    {
        $admin = $this->member(['role' => 'admin']);
        $member = $this->member();
        $member->createToken('test-device');
        $this->assertSame(1, $member->tokens()->count());
        Sanctum::actingAs($admin);

        $response = $this->postJson("/api/admin/users/{$member->id}/reset-password")->assertOk();
        $temporary = $response->json('temporary_password');
        $this->assertIsString($temporary);
        $this->assertTrue(Hash::check($temporary, $member->fresh()->password));
        $this->assertSame(0, $member->tokens()->count());
    }
}
