<?php

namespace App\Services;

use App\Models\CatalogSkill;
use App\Models\User;
use App\Models\UserSkill;

class SkillService
{
    /**
     * Уровень навыка только растёт: сервер никогда не понижает освоение
     * из-за повторной попытки или старого события.
     */
    public function set(User $user, string $skillId, int $target, string $source): void
    {
        if (! CatalogSkill::whereKey($skillId)->exists()) {
            return;
        }

        $skill = UserSkill::firstOrNew(['user_id' => $user->id, 'skill_id' => $skillId]);

        if ($skill->exists && $skill->level >= $target) {
            return;
        }

        $skill->level = $target;
        $skill->source = $source;
        $skill->updated_at = now();
        $skill->save();
    }

    public function levelOf(User $user, string $skillId): int
    {
        return (int) (UserSkill::where('user_id', $user->id)->where('skill_id', $skillId)->value('level') ?? 0);
    }

    /** Объяснимый уровень: зависимость не может быть освоена раньше фундамента. */
    public function capByDependencies(User $user, string $skillId, int $target): int
    {
        $skill = CatalogSkill::find($skillId);
        if (! $skill) {
            return $target;
        }

        $cap = $target;
        foreach ($skill->depends_on ?? [] as $dependency) {
            $dependencyLevel = $this->levelOf($user, $dependency);
            if ($dependencyLevel < 2) {
                $cap = min($cap, $dependencyLevel + 1);
            }
        }

        return $cap;
    }
}
