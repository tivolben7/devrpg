<?php

namespace App\Services;

use App\Models\CatalogExercise;
use App\Models\ExerciseAttempt;
use App\Models\ExerciseResult;
use App\Models\HintUsage;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class ExerciseService
{
    public function __construct(
        private readonly XpService $xp,
        private readonly SkillService $skills,
        private readonly StreakService $streak,
        private readonly AchievementService $achievements,
    ) {
    }

    public function exercise(string $id): CatalogExercise
    {
        $exercise = CatalogExercise::find($id);
        if (! $exercise) {
            throw new NotFoundHttpException('Упражнение не найдено в каталоге.');
        }

        return $exercise;
    }

    public function hint(User $user, string $exerciseId, int $index): array
    {
        $exercise = $this->exercise($exerciseId);
        if ($index < 0 || $index >= $exercise->hints) {
            throw ValidationException::withMessages(['hint' => 'Такой подсказки нет.']);
        }

        HintUsage::firstOrCreate(
            ['user_id' => $user->id, 'exercise_id' => $exercise->id, 'hint_index' => $index],
            ['used_at' => now()],
        );

        return [
            'hintsUsed' => HintUsage::where('user_id', $user->id)->where('exercise_id', $exercise->id)->count(),
        ];
    }

    /**
     * Принимает структурированный результат проверок из песочницы.
     *
     * Важное ограничение: код исполняется в браузерной песочнице, поэтому сервер
     * не может независимо доказать его корректность. Сервер проверяет, что набор
     * проверок совпадает с каталогом, что все проверки пройдены, и сам считает XP
     * и навыки. Полное серверное исполнение кода вынесено в отдельный verifier.
     */
    public function submit(User $user, string $exerciseId, array $code, array $results): array
    {
        $exercise = $this->exercise($exerciseId);
        $code = [
            'html' => (string) ($code['html'] ?? ''),
            'css' => (string) ($code['css'] ?? ''),
            'js' => (string) ($code['js'] ?? ''),
        ];

        $expected = collect($exercise->tests ?? [])->pluck('id')->sort()->values()->all();
        $submitted = collect($results)->pluck('id')->sort()->values()->all();
        if ($expected !== $submitted) {
            throw ValidationException::withMessages(['results' => 'Набор проверок не соответствует заданию.']);
        }

        $allPassed = collect($results)->every(fn ($result) => (bool) ($result['passed'] ?? false));
        $hintsUsed = HintUsage::where('user_id', $user->id)->where('exercise_id', $exercise->id)->count();

        return DB::transaction(function () use ($user, $exercise, $code, $results, $allPassed, $hintsUsed) {
            $attemptNo = ExerciseAttempt::where('user_id', $user->id)->where('exercise_id', $exercise->id)->count() + 1;
            $previouslyPassed = ExerciseAttempt::where('user_id', $user->id)
                ->where('exercise_id', $exercise->id)
                ->where('passed', true)
                ->exists();

            $attempt = ExerciseAttempt::create([
                'user_id' => $user->id,
                'exercise_id' => $exercise->id,
                'attempt_no' => $attemptNo,
                'passed' => $allPassed,
                'hints_used' => $hintsUsed,
                'code' => $code,
                'failed_tests' => collect($results)->where('passed', false)->pluck('id')->values()->all(),
                'xp_awarded' => 0,
                'created_at' => now(),
            ]);

            foreach ($results as $result) {
                ExerciseResult::create([
                    'exercise_attempt_id' => $attempt->id,
                    'test_id' => (string) $result['id'],
                    'passed' => (bool) ($result['passed'] ?? false),
                    'message' => isset($result['message']) ? mb_substr((string) $result['message'], 0, 255) : null,
                ]);
            }

            $awarded = 0;
            if ($allPassed && ! $previouslyPassed) {
                $penalty = match (true) {
                    $hintsUsed >= 3 => 0.5,
                    $hintsUsed === 2 => 0.7,
                    $hintsUsed === 1 => 0.85,
                    default => 1.0,
                };
                $awarded = (int) round($exercise->xp * $penalty);
                $attempt->update(['xp_awarded' => $awarded]);
                $this->xp->award($user, $awarded, 'exercise', $exercise->title, 'Решение проверено', $exercise->tech);
            }

            if ($allPassed) {
                foreach ($exercise->skills ?? [] as $skill) {
                    $this->skills->set($user, $skill, $hintsUsed === 0 ? 3 : 2, 'exercise');
                }
                $this->streak->touch($user);
                $this->achievements->evaluate($user);
            }

            return [
                'passed' => $allPassed,
                'xp' => $awarded,
                'attempt' => [
                    'id' => $attempt->id,
                    'attempt_no' => $attemptNo,
                    'passed' => $allPassed,
                    'hints_used' => $hintsUsed,
                ],
            ];
        });
    }
}
