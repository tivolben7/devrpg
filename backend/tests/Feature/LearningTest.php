<?php

namespace Tests\Feature;

use App\Models\LessonCompletion;
use App\Models\QuizResult;
use App\Models\UserExperience;
use App\Services\AchievementService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\Concerns\InteractsWithAcademy;
use Tests\TestCase;

class LearningTest extends TestCase
{
    use InteractsWithAcademy, RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->setUpAcademy();
    }

    public function test_lesson_reward_is_awarded_once(): void
    {
        $user = $this->member();
        Sanctum::actingAs($user);

        $this->postJson('/api/lessons/html-document/complete')
            ->assertOk()
            ->assertJsonPath('awarded', 40)
            ->assertJsonPath('alreadyCompleted', false);

        $this->postJson('/api/lessons/html-document/complete')
            ->assertOk()
            ->assertJsonPath('awarded', 0)
            ->assertJsonPath('alreadyCompleted', true);

        $xpAfterFirst = $this->xpOf($user);
        $this->assertGreaterThanOrEqual(40, $xpAfterFirst);
        $this->assertSame(40, \App\Models\ActivityEntry::where('user_id', $user->id)->where('type', 'lesson')->sum('xp'));
        $this->assertDatabaseCount('lesson_completions', 1);
    }

    public function test_client_cannot_inject_xp_into_lesson_completion(): void
    {
        $user = $this->member();
        Sanctum::actingAs($user);

        $this->postJson('/api/lessons/html-document/complete', ['xp' => 999999, 'level' => 99])->assertOk();

        $this->assertSame(40, \App\Models\ActivityEntry::where('user_id', $user->id)->where('type', 'lesson')->sum('xp'));
        $this->assertSame(1, (int) UserExperience::where('user_id', $user->id)->value('level'));
    }

    public function test_progress_is_isolated_between_users(): void
    {
        $anna = $this->member();
        $boris = $this->member();

        Sanctum::actingAs($anna);
        $this->postJson('/api/lessons/html-document/complete')->assertOk();

        Sanctum::actingAs($boris);
        $snapshot = $this->getJson('/api/progress')->assertOk()->json();
        $this->assertSame([], $snapshot['completedLessons']);
        $this->assertSame(0, $snapshot['xp']);

        Sanctum::actingAs($anna);
        $snapshot = $this->getJson('/api/progress')->assertOk()->json();
        $this->assertArrayHasKey('html-document', $snapshot['completedLessons']);
        $this->assertGreaterThanOrEqual(40, $snapshot['xp']);
    }

    public function test_quiz_is_scored_on_the_server(): void
    {
        $lesson = \App\Models\CatalogLesson::findOrFail('html-document');
        $correct = collect($lesson->quiz)->mapWithKeys(fn ($question) => [$question['id'] => $question['correct']])->all();
        $wrong = collect($lesson->quiz)->mapWithKeys(fn ($question) => [$question['id'] => ($question['correct'] + 1) % $question['total']])->all();

        $user = $this->member();
        Sanctum::actingAs($user);

        $this->postJson('/api/lessons/html-document/quiz', ['answers' => $wrong])
            ->assertOk()
            ->assertJsonPath('correct', 0)
            ->assertJsonPath('xp', 0);

        $this->postJson('/api/lessons/html-document/quiz', ['answers' => $correct])
            ->assertOk()
            ->assertJsonPath('correct', count($correct))
            ->assertJsonPath('xp', count($correct) * 6);

        // Повторный идеальный ответ не начисляет XP второй раз.
        $this->postJson('/api/lessons/html-document/quiz', ['answers' => $correct])
            ->assertOk()
            ->assertJsonPath('xp', 0);

        $this->assertSame(count($correct) * 6, \App\Models\ActivityEntry::where('user_id', $user->id)->where('type', 'quiz')->sum('xp'));
        $result = QuizResult::where('user_id', $user->id)->firstOrFail();
        $this->assertSame(3, $result->attempts);
        $this->assertSame(count($correct), $result->best_correct);
        $skill = $user->skills()->where('skill_id', 'html-structure-skill')->first();
        $this->assertSame(2, $skill->level);
    }

    public function test_exercise_requires_exact_catalog_test_set(): void
    {
        $user = $this->member();
        Sanctum::actingAs($user);

        $this->postJson('/api/exercises/html-ex-card/submit', [
            'code' => ['html' => '<div></div>', 'css' => '', 'js' => ''],
            'results' => [['id' => 'fake-test', 'passed' => true]],
        ])->assertStatus(422);

        $this->assertSame(0, $this->xpOf($user));
    }

    public function test_exercise_passed_with_all_tests_awards_xp_with_hint_penalty(): void
    {
        $exercise = \App\Models\CatalogExercise::findOrFail('html-ex-card');
        $results = collect($exercise->tests)->map(fn ($test) => ['id' => $test['id'], 'passed' => true])->all();
        $user = $this->member();
        Sanctum::actingAs($user);

        $this->postJson('/api/exercises/html-ex-card/hint', ['hintIndex' => 0])->assertOk()->assertJsonPath('hintsUsed', 1);

        $this->postJson('/api/exercises/html-ex-card/submit', [
            'code' => ['html' => '<article>...</article>', 'css' => '', 'js' => ''],
            'results' => $results,
        ])->assertOk()->assertJsonPath('passed', true);

        $this->assertSame((int) round($exercise->xp * 0.85), \App\Models\ActivityEntry::where('user_id', $user->id)->where('type', 'exercise')->sum('xp'));

        // Повторное прохождение не начисляет XP.
        $this->postJson('/api/exercises/html-ex-card/submit', [
            'code' => ['html' => '<article>...</article>', 'css' => '', 'js' => ''],
            'results' => $results,
        ])->assertOk()->assertJsonPath('xp', 0);
    }

    public function test_achievement_is_awarded_only_once(): void
    {
        $user = $this->member();
        LessonCompletion::create([
            'user_id' => $user->id,
            'lesson_id' => 'html-document',
            'xp_awarded' => 40,
            'completed_at' => now(),
        ]);

        $service = app(AchievementService::class);
        $first = $service->evaluate($user);
        $second = $service->evaluate($user);

        $this->assertContains('ach-first-lesson', $first);
        $this->assertNotContains('ach-first-lesson', $second);
        $this->assertSame(20, $this->xpOf($user));
        $this->assertSame(1, $user->achievements()->count());
    }

    public function test_progress_reset_clears_learning_data_but_keeps_account(): void
    {
        $user = $this->member(['role' => 'admin']);
        Sanctum::actingAs($user);

        $this->postJson('/api/lessons/html-document/complete')->assertOk();
        $this->postJson('/api/projects/project-catalog/stages/catalog-1/complete')->assertOk();
        $this->assertGreaterThan(0, $this->xpOf($user));

        $this->deleteJson('/api/progress')->assertOk()->assertJsonPath('xp', 0);

        $this->assertSame(0, $this->xpOf($user));
        $this->assertSame(0, LessonCompletion::where('user_id', $user->id)->count());
        $this->assertSame(0, \App\Models\UserAchievement::where('user_id', $user->id)->count());
        $this->assertSame(0, \App\Models\ProjectProgress::where('user_id', $user->id)->count());
        $this->assertSame('admin', $user->fresh()->role);

        $snapshot = $this->getJson('/api/progress')->assertOk()->json();
        $this->assertSame([], $snapshot['completedLessons']);
        $this->assertSame(0, $snapshot['xp']);
    }

    public function test_project_stage_is_validated_against_catalog(): void
    {
        $user = $this->member();
        Sanctum::actingAs($user);

        $this->postJson('/api/projects/project-catalog/stages/fake-stage/complete')->assertStatus(422);

        $this->postJson('/api/projects/project-catalog/stages/catalog-1/complete')->assertOk();
        $this->postJson('/api/projects/project-catalog/stages/catalog-1/complete')
            ->assertOk()
            ->assertJsonPath('alreadyCompleted', true);
    }
}
