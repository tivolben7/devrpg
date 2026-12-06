<?php

namespace Database\Seeders;

use App\Models\Achievement;
use App\Models\CatalogExercise;
use App\Models\CatalogLesson;
use App\Models\CatalogProject;
use App\Models\CatalogSkill;
use Illuminate\Database\Seeder;

class CatalogSeeder extends Seeder
{
    /**
     * Загружает учебный каталог, экспортированный из Frontend.
     * Каталог общий для всех пользователей и не дублируется по аккаунтам.
     */
    public function run(): void
    {
        $path = database_path('data/catalog.json');
        if (! is_file($path)) {
            $this->command?->warn('catalog.json не найден: выполните npx vite-node scripts/export-catalog.ts');

            return;
        }

        $catalog = json_decode(file_get_contents($path), true, flags: JSON_THROW_ON_ERROR);

        foreach ($catalog['lessons'] ?? [] as $lesson) {
            CatalogLesson::updateOrCreate(['id' => $lesson['id']], [
                'territory_id' => $lesson['territoryId'],
                'module_id' => $lesson['moduleId'],
                'title' => $lesson['title'],
                'xp' => $lesson['xp'],
                'skills' => $lesson['skills'] ?? [],
                'quiz' => $lesson['quiz'] ?? [],
            ]);
        }

        foreach ($catalog['exercises'] ?? [] as $exercise) {
            CatalogExercise::updateOrCreate(['id' => $exercise['id']], [
                'tech' => $exercise['tech'],
                'title' => $exercise['title'],
                'xp' => $exercise['xp'],
                'skills' => $exercise['skills'] ?? [],
                'hints' => $exercise['hints'] ?? 0,
                'tests' => $exercise['tests'] ?? [],
            ]);
        }

        foreach ($catalog['skills'] ?? [] as $skill) {
            CatalogSkill::updateOrCreate(['id' => $skill['id']], [
                'tech' => $skill['tech'],
                'name' => $skill['name'],
                'depends_on' => $skill['dependsOn'] ?? [],
            ]);
        }

        foreach ($catalog['projects'] ?? [] as $project) {
            CatalogProject::updateOrCreate(['id' => $project['id']], [
                'title' => $project['title'],
                'xp' => $project['xp'],
                'stages' => $project['stages'] ?? [],
            ]);
        }

        foreach ($catalog['achievements'] ?? [] as $achievement) {
            Achievement::updateOrCreate(['key' => $achievement['id']], [
                'title' => $achievement['title'],
                'description' => $achievement['description'],
                'icon' => $achievement['icon'] ?? 'trophy',
                'xp' => $achievement['xp'],
                'rule' => $achievement['rule'],
            ]);
        }

        $this->command?->info(sprintf(
            'Каталог загружен: %d уроков, %d упражнений, %d навыков, %d проектов, %d достижений.',
            count($catalog['lessons'] ?? []),
            count($catalog['exercises'] ?? []),
            count($catalog['skills'] ?? []),
            count($catalog['projects'] ?? []),
            count($catalog['achievements'] ?? []),
        ));
    }
}
