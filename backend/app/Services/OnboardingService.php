<?php

namespace App\Services;

use App\Models\LearningProgress;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class OnboardingService
{
    public function __construct(private readonly SkillService $skills)
    {
    }

    public function diagnostic(User $user, string $tech, int $score): array
    {
        $score = max(0, min(100, $score));
        $level = $score >= 75 ? 'confident' : ($score >= 40 ? 'basic' : 'none');

        return DB::transaction(function () use ($user, $tech, $score, $level) {
            $progress = LearningProgress::firstOrCreate(['user_id' => $user->id]);
            $diagnostics = $progress->diagnostics ?? [];
            $diagnostics[$tech] = ['tech' => $tech, 'score' => $score, 'level' => $level, 'at' => now()->toIso8601String()];
            $progress->diagnostics = $diagnostics;
            $progress->save();

            $techSkills = \App\Models\CatalogSkill::where('tech', $tech)->pluck('id');
            foreach ($techSkills as $skillId) {
                if ($level === 'confident') {
                    $this->skills->set($user, $skillId, 2, 'diagnostic');
                } elseif ($level === 'basic') {
                    $this->skills->set($user, $skillId, 1, 'diagnostic');
                }
            }

            return ['tech' => $tech, 'score' => $score, 'level' => $level];
        });
    }

    public function complete(User $user, string $goal): array
    {
        $progress = LearningProgress::firstOrCreate(['user_id' => $user->id]);
        $progress->onboarding_completed = true;
        $progress->onboarding_goal = $goal;
        $progress->save();

        return ['completed' => true, 'goal' => $goal];
    }
}
