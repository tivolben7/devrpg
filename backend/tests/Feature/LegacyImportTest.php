<?php

namespace Tests\Feature;

use App\Models\UserSkill;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\Concerns\InteractsWithAcademy;
use Tests\TestCase;

class LegacyImportTest extends TestCase
{
    use InteractsWithAcademy, RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->setUpAcademy();
    }

    private function legacyPayload(): array
    {
        return [
            'xp' => 150,
            'completedLessons' => [
                'html-document' => '2026-01-01T10:00:00.000Z',
                'unknown-lesson' => '2026-01-01T10:00:00.000Z',
            ],
            'skills' => [
                'html-structure-skill' => ['level' => 2, 'updatedAt' => '2026-01-01T10:00:00.000Z', 'source' => 'quiz'],
            ],
            'quizResults' => [
                'html-document' => ['lessonId' => 'html-document', 'attempts' => 2, 'bestCorrect' => 2, 'total' => 3, 'lastAt' => '2026-01-01T10:00:00.000Z'],
            ],
            'projects' => [],
            'achievements' => ['ach-first-lesson'],
            'notes' => ['html-document' => 'doctype важен'],
            'favorites' => ['html-document'],
            'reviews' => [
                'html-document' => ['lessonId' => 'html-document', 'dueAt' => '2026-01-05T10:00:00.000Z', 'intervalDays' => 4, 'ease' => 2.4, 'reps' => 2, 'lastResult' => 'good'],
            ],
            'streak' => ['count' => 3, 'best' => 4, 'lastDay' => '2026-01-01'],
            'onboarding' => ['completed' => true, 'goal' => 'vue', 'diagnostics' => []],
            'lessonPositions' => ['html-document' => ['sectionIndex' => 2, 'updatedAt' => '2026-01-01T10:00:00.000Z']],
            'exerciseAttempts' => [
                ['exerciseId' => 'html-ex-card', 'at' => '2026-01-01T10:00:00.000Z', 'passed' => true, 'attempts' => 1, 'hintsUsed' => 0, 'code' => ['html' => '<div></div>', 'css' => '', 'js' => ''], 'failedTests' => []],
                ['exerciseId' => 'unknown-exercise', 'passed' => true],
            ],
            'history' => [
                ['at' => '2026-01-01T10:00:00.000Z', 'type' => 'lesson', 'title' => 'Первый урок', 'detail' => 'Пройден', 'xp' => 40, 'tech' => 'html'],
            ],
        ];
    }

    public function test_legacy_progress_is_imported_once_and_validated(): void
    {
        $user = $this->member();
        Sanctum::actingAs($user);

        $this->postJson('/api/progress/import', ['payload' => $this->legacyPayload()])
            ->assertOk()
            ->assertJsonPath('result.imported', true);

        $this->assertSame(150, $this->xpOf($user));
        $this->assertDatabaseHas('lesson_completions', ['user_id' => $user->id, 'lesson_id' => 'html-document']);
        $this->assertDatabaseMissing('lesson_completions', ['lesson_id' => 'unknown-lesson']);
        $this->assertDatabaseHas('user_notes', ['user_id' => $user->id, 'lesson_id' => 'html-document', 'text' => 'doctype важен']);
        $this->assertSame(1, \App\Models\ExerciseAttempt::where('user_id', $user->id)->count());
        $this->assertSame(2, UserSkill::where('user_id', $user->id)->where('skill_id', 'html-structure-skill')->value('level'));
    }

    public function test_second_import_is_noop_and_does_not_double_xp(): void
    {
        $user = $this->member();
        Sanctum::actingAs($user);

        $this->postJson('/api/progress/import', ['payload' => $this->legacyPayload()])->assertOk();
        $this->postJson('/api/progress/import', ['payload' => ['xp' => 99999]])
            ->assertOk()
            ->assertJsonPath('result.imported', false);

        $this->assertSame(150, $this->xpOf($user));
    }
}
