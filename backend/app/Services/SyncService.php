<?php

namespace App\Services;

use App\Models\LearningProgress;
use App\Models\Profile;
use App\Models\ProjectProgress;
use App\Models\SyncOperation;
use App\Models\User;
use App\Models\UserFavorite;
use App\Models\UserNote;
use App\Models\UserSetting;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Throwable;

class SyncService
{
    public function __construct(
        private readonly LessonService $lessons,
        private readonly QuizService $quiz,
        private readonly ExerciseService $exercises,
        private readonly ProjectService $projects,
        private readonly ReviewService $reviews,
        private readonly OnboardingService $onboarding,
        private readonly ProgressService $progress,
        private readonly ProfileService $profile,
    ) {
    }

    /**
     * Применяет очередь операций клиента идемпотентно.
     * client_id уникален в рамках пользователя: повторная отправка не начислит награду дважды.
     */
    public function apply(User $user, array $operations): array
    {
        $applied = [];
        $results = [];
        $errors = [];

        foreach ($operations as $operation) {
            $clientId = (string) ($operation['client_id'] ?? '');
            $type = (string) ($operation['type'] ?? '');
            $payload = is_array($operation['payload'] ?? null) ? $operation['payload'] : [];

            if ($clientId === '' || $type === '') {
                $errors[] = ['client_id' => $clientId, 'message' => 'Некорректная операция: нужны client_id и type.'];

                continue;
            }

            $existing = SyncOperation::where('user_id', $user->id)->where('client_id', $clientId)->first();
            if ($existing) {
                $applied[] = $clientId;
                $results[$clientId] = $existing->result;

                continue;
            }

            try {
                $result = DB::transaction(function () use ($user, $clientId, $type, $payload) {
                    $record = SyncOperation::create([
                        'user_id' => $user->id,
                        'client_id' => $clientId,
                        'type' => $type,
                        'payload' => $payload,
                    ]);
                    $result = $this->handle($user, $type, $payload);
                    $record->update(['result' => $result, 'processed_at' => now()]);

                    return $result;
                });
                $applied[] = $clientId;
                $results[$clientId] = $result;
            } catch (ValidationException $exception) {
                $errors[] = [
                    'client_id' => $clientId,
                    'message' => collect($exception->errors())->flatten()->first(),
                ];
            } catch (Throwable $exception) {
                report($exception);
                $errors[] = ['client_id' => $clientId, 'message' => 'Не удалось применить операцию.'];
            }
        }

        return [
            'applied' => $applied,
            'results' => (object) $results,
            'errors' => $errors,
            'progress' => $this->progress->snapshot($user->fresh()),
        ];
    }

    private function handle(User $user, string $type, array $payload): array
    {
        return match ($type) {
            'lesson.complete' => $this->lessons->complete($user, $this->required($payload, 'lessonId')),
            'quiz.submit' => $this->quiz->submit($user, $this->required($payload, 'lessonId'), (array) ($payload['answers'] ?? [])),
            'exercise.hint' => $this->exercises->hint($user, $this->required($payload, 'exerciseId'), (int) ($payload['hintIndex'] ?? 0)),
            'exercise.submit' => $this->exercises->submit(
                $user,
                $this->required($payload, 'exerciseId'),
                (array) ($payload['code'] ?? []),
                (array) ($payload['results'] ?? []),
            ),
            'project.stage' => $this->projects->completeStage($user, $this->required($payload, 'projectId'), $this->required($payload, 'stageId')),
            'project.notes' => $this->saveProjectNotes($user, $this->required($payload, 'projectId'), (string) ($payload['notes'] ?? '')),
            'review.answer' => $this->answerReview($user, $this->required($payload, 'lessonId'), (string) ($payload['result'] ?? 'good')),
            'note.save' => $this->saveNote($user, $this->required($payload, 'lessonId'), (string) ($payload['text'] ?? '')),
            'favorite.toggle' => $this->toggleFavorite($user, $this->required($payload, 'lessonId')),
            'lesson.position' => $this->savePosition($user, $this->required($payload, 'lessonId'), (int) ($payload['sectionIndex'] ?? 0)),
            'onboarding.diagnostic' => $this->onboarding->diagnostic($user, $this->required($payload, 'tech'), (int) ($payload['score'] ?? 0)),
            'onboarding.complete' => $this->onboarding->complete($user, (string) ($payload['goal'] ?? 'from-zero')),
            'settings.update' => $this->profile->updateSettings($user, $payload),
            'profile.update' => $this->profile->updateProfile($user, $payload),
            'progress.reset' => $this->progress->reset($user),
            default => throw ValidationException::withMessages(['type' => "Неизвестный тип операции: {$type}" ]),
        };
    }

    private function required(array $payload, string $key): string
    {
        $value = $payload[$key] ?? null;
        if (! is_string($value) || $value === '') {
            throw ValidationException::withMessages([$key => "Поле {$key} обязательно."]);
        }

        return $value;
    }

    private function saveProjectNotes(User $user, string $projectId, string $notes): array
    {
        $project = ProjectProgress::firstOrCreate(
            ['user_id' => $user->id, 'project_id' => $projectId],
            ['completed_stages' => [], 'last_at' => now()],
        );
        $project->notes = mb_substr($notes, 0, 20000);
        $project->last_at = now();
        $project->save();

        return ['projectId' => $projectId, 'saved' => true];
    }

    private function answerReview(User $user, string $lessonId, string $result): array
    {
        $result = in_array($result, ['again', 'hard', 'good'], true) ? $result : 'good';
        $review = $this->reviews->answer($user, $lessonId, $result);
        $gained = $result === 'good' ? 15 : ($result === 'hard' ? 10 : 5);
        app(XpService::class)->award($user, $gained, 'review', 'Повторение материала', $result, null);
        app(StreakService::class)->touch($user);
        app(AchievementService::class)->evaluate($user);

        return ['lessonId' => $review->lesson_id, 'dueAt' => $review->due_at?->toIso8601String(), 'xp' => $gained];
    }

    private function saveNote(User $user, string $lessonId, string $text): array
    {
        if (trim($text) === '') {
            UserNote::where('user_id', $user->id)->where('lesson_id', $lessonId)->delete();
        } else {
            UserNote::updateOrCreate(
                ['user_id' => $user->id, 'lesson_id' => $lessonId],
                ['text' => mb_substr($text, 0, 20000)],
            );
        }
        app(AchievementService::class)->evaluate($user);

        return ['lessonId' => $lessonId, 'saved' => true];
    }

    private function toggleFavorite(User $user, string $lessonId): array
    {
        $favorite = UserFavorite::where('user_id', $user->id)->where('lesson_id', $lessonId)->first();
        if ($favorite) {
            $favorite->delete();
            $state = false;
        } else {
            UserFavorite::create(['user_id' => $user->id, 'lesson_id' => $lessonId]);
            $state = true;
        }

        return ['lessonId' => $lessonId, 'favorite' => $state];
    }

    private function savePosition(User $user, string $lessonId, int $sectionIndex): array
    {
        $progress = LearningProgress::firstOrCreate(['user_id' => $user->id]);
        $positions = $progress->lesson_positions ?? [];
        $positions[$lessonId] = ['sectionIndex' => max(0, $sectionIndex), 'updatedAt' => now()->toIso8601String()];
        $progress->lesson_positions = $positions;
        $progress->save();

        return ['lessonId' => $lessonId, 'sectionIndex' => $sectionIndex];
    }
}
