<?php

namespace Tests\Feature;

use App\Models\SyncOperation;
use App\Models\UserNote;
use App\Models\UserSetting;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\Concerns\InteractsWithAcademy;
use Tests\TestCase;

class SyncTest extends TestCase
{
    use InteractsWithAcademy, RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->setUpAcademy();
    }

    public function test_repeating_client_operation_does_not_award_twice(): void
    {
        $user = $this->member();
        Sanctum::actingAs($user);

        $operation = [
            'client_id' => 'op-1',
            'type' => 'lesson.complete',
            'payload' => ['lessonId' => 'html-document'],
        ];

        $first = $this->postJson('/api/sync/push', ['operations' => [$operation]])->assertOk()->json();
        $second = $this->postJson('/api/sync/push', ['operations' => [$operation]])->assertOk()->json();

        $this->assertSame([], $first['errors'], json_encode($first['errors'], JSON_UNESCAPED_UNICODE));
        $this->assertContains('op-1', $first['applied']);
        $this->assertContains('op-1', $second['applied']);
        $this->assertSame($first['results']['op-1'], $second['results']['op-1']);
        $xpAfterFirst = $this->xpOf($user);
        $this->assertGreaterThanOrEqual(40, $xpAfterFirst);
        $this->assertSame($xpAfterFirst, $this->xpOf($user));
        $this->assertSame(1, SyncOperation::where('user_id', $user->id)->count());
    }

    public function test_invalid_operation_does_not_break_the_batch(): void
    {
        $user = $this->member();
        Sanctum::actingAs($user);

        $response = $this->postJson('/api/sync/push', ['operations' => [
            ['client_id' => 'bad', 'type' => 'lesson.complete', 'payload' => ['lessonId' => 'does-not-exist']],
            ['client_id' => 'good', 'type' => 'lesson.complete', 'payload' => ['lessonId' => 'html-document']],
        ]])->assertOk()->json();

        $this->assertNotContains('bad', $response['applied']);
        $this->assertContains('good', $response['applied']);
        $this->assertCount(1, $response['errors']);
        $this->assertGreaterThanOrEqual(40, $this->xpOf($user));
        $this->assertDatabaseMissing('sync_operations', ['client_id' => 'bad']);
    }

    public function test_auxiliary_operations_are_applied(): void
    {
        $user = $this->member();
        Sanctum::actingAs($user);

        $this->postJson('/api/sync/push', ['operations' => [
            ['client_id' => 'note-1', 'type' => 'note.save', 'payload' => ['lessonId' => 'html-document', 'text' => 'Важно: doctype']],
            ['client_id' => 'fav-1', 'type' => 'favorite.toggle', 'payload' => ['lessonId' => 'html-document']],
            ['client_id' => 'pos-1', 'type' => 'lesson.position', 'payload' => ['lessonId' => 'html-document', 'sectionIndex' => 4]],
            ['client_id' => 'settings-1', 'type' => 'settings.update', 'payload' => ['theme' => 'light', 'lessonFontSize' => 'large', 'explanationMode' => 'beginner']],
            ['client_id' => 'profile-1', 'type' => 'profile.update', 'payload' => ['displayName' => 'Анна']],
        ]])->assertOk();

        $this->assertSame('Важно: doctype', UserNote::where('user_id', $user->id)->value('text'));
        $this->assertSame('light', UserSetting::where('user_id', $user->id)->value('theme'));
        $this->assertSame('beginner', UserSetting::where('user_id', $user->id)->value('explanation_mode'));
        $this->assertSame('Анна', $user->fresh()->name);
        $snapshot = $this->getJson('/api/progress')->assertOk()->json();
        $this->assertContains('html-document', $snapshot['favorites']);
        $this->assertSame(4, $snapshot['lessonPositions']['html-document']['sectionIndex']);
    }

    public function test_review_answer_updates_schedule_and_awards_xp(): void
    {
        $user = $this->member();
        Sanctum::actingAs($user);

        $this->postJson('/api/sync/push', ['operations' => [
            ['client_id' => 'lesson', 'type' => 'lesson.complete', 'payload' => ['lessonId' => 'html-document']],
            ['client_id' => 'review', 'type' => 'review.answer', 'payload' => ['lessonId' => 'html-document', 'result' => 'good']],
        ]])->assertOk();

        $snapshot = $this->getJson('/api/progress')->json();
        $this->assertArrayHasKey('html-document', $snapshot['reviews']);
        $this->assertSame(15, \App\Models\ActivityEntry::where('user_id', $user->id)->where('type', 'review')->sum('xp'));
    }

    public function test_reset_operation_clears_server_progress(): void
    {
        $user = $this->member();
        Sanctum::actingAs($user);

        $this->postJson('/api/sync/push', ['operations' => [
            ['client_id' => 'lesson-1', 'type' => 'lesson.complete', 'payload' => ['lessonId' => 'html-document']],
            ['client_id' => 'reset-1', 'type' => 'progress.reset', 'payload' => []],
        ]])->assertOk();

        $this->assertSame(0, $this->xpOf($user));
        $this->assertSame(0, \App\Models\LessonCompletion::where('user_id', $user->id)->count());

        // Повторная отправка той же операции идемпотентна.
        $this->postJson('/api/sync/push', ['operations' => [
            ['client_id' => 'reset-1', 'type' => 'progress.reset', 'payload' => []],
        ]])->assertOk();
    }
}
