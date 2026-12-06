<?php

namespace App\Services;

use App\Models\CatalogProject;
use App\Models\ProjectProgress;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class ProjectService
{
    public function __construct(
        private readonly XpService $xp,
        private readonly SkillService $skills,
        private readonly StreakService $streak,
        private readonly AchievementService $achievements,
    ) {
    }

    public function completeStage(User $user, string $projectId, string $stageId): array
    {
        $project = CatalogProject::find($projectId);
        if (! $project) {
            throw new NotFoundHttpException('Проект не найден в каталоге.');
        }

        $stages = collect($project->stages ?? []);
        $stage = $stages->firstWhere('id', $stageId);
        if (! $stage) {
            throw ValidationException::withMessages(['stage' => 'Этап не принадлежит этому проекту.']);
        }

        return DB::transaction(function () use ($user, $project, $stage, $stages) {
            $progress = ProjectProgress::firstOrCreate(
                ['user_id' => $user->id, 'project_id' => $project->id],
                ['completed_stages' => [], 'last_at' => now()],
            );

            $completed = $progress->completed_stages ?? [];
            if (in_array($stage['id'], $completed, true)) {
                return ['stageId' => $stage['id'], 'awarded' => 0, 'alreadyCompleted' => true];
            }

            $completed[] = $stage['id'];
            $progress->completed_stages = $completed;
            $progress->last_at = now();
            $progress->save();

            $perStage = (int) round($project->xp / max(1, $stages->count()));
            $awarded = $this->xp->award($user, $perStage, 'project', $project->title . ': ' . $stage['id'], 'Этап проекта завершён', 'vue');

            foreach ($stage['skills'] ?? [] as $skill) {
                $this->skills->set($user, $skill, 2, 'project');
            }
            $this->streak->touch($user);
            $this->achievements->evaluate($user);

            return ['stageId' => $stage['id'], 'awarded' => $awarded, 'alreadyCompleted' => false];
        });
    }
}
