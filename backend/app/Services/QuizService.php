<?php

namespace App\Services;

use App\Models\CatalogLesson;
use App\Models\QuizResult;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class QuizService
{
    public function __construct(
        private readonly XpService $xp,
        private readonly SkillService $skills,
        private readonly ReviewService $reviews,
        private readonly StreakService $streak,
        private readonly AchievementService $achievements,
    ) {
    }

    /**
     * Проверяет ответы на сервере по каталогу.
     * Клиент присылает только выбранные индексы, не правильные ответы и не XP.
     */
    public function submit(User $user, string $lessonId, array $answers): array
    {
        $lesson = CatalogLesson::find($lessonId);
        if (! $lesson) {
            throw new NotFoundHttpException('Урок не найден в каталоге.');
        }

        $quiz = collect($lesson->quiz ?? []);
        if ($quiz->isEmpty()) {
            throw ValidationException::withMessages(['lesson' => 'У этого урока нет квиза.']);
        }

        $total = $quiz->count();
        $correct = 0;
        foreach ($quiz as $question) {
            $answer = $answers[$question['id']] ?? null;
            if ($answer !== null && (int) $answer === (int) $question['correct']) {
                $correct++;
            }
        }

        return DB::transaction(function () use ($user, $lesson, $correct, $total) {
            $result = QuizResult::firstOrCreate(
                ['user_id' => $user->id, 'lesson_id' => $lesson->id],
                ['attempts' => 0, 'best_correct' => 0, 'total' => $total, 'last_correct' => 0, 'last_at' => now()],
            );

            $previousBest = $result->best_correct;
            $best = max($previousBest, $correct);
            $gained = max(0, $best - $previousBest) * 6;

            $result->fill([
                'attempts' => $result->attempts + 1,
                'best_correct' => $best,
                'total' => $total,
                'last_correct' => $correct,
                'last_at' => now(),
            ])->save();

            if ($gained > 0) {
                $this->xp->award($user, $gained, 'quiz', 'Квиз: ' . $lesson->title, "{$correct} из {$total} верно", $lesson->territory_id);
            }

            $ratio = $total > 0 ? $correct / $total : 0;
            if ($correct === $total) {
                foreach ($lesson->skills ?? [] as $skill) {
                    $this->skills->set($user, $skill, 2, 'quiz');
                }
            }

            $this->reviews->schedule($user, $lesson->id, $ratio >= 0.8 ? 'good' : ($ratio >= 0.5 ? 'hard' : 'again'));
            $this->streak->touch($user);
            $this->achievements->evaluate($user);

            return [
                'correct' => $correct,
                'total' => $total,
                'best' => $best,
                'xp' => $gained,
            ];
        });
    }
}
