import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { EXERCISES, LESSONS, SKILLS, TERRITORIES } from '../src/data/curriculum'
import { ACHIEVEMENTS } from '../src/data/achievements'
import { PROJECTS } from '../src/data/projects'

/**
 * Экспортирует учебный каталог для Backend.
 * Backend использует его как источник правды для XP, навыков и проверок:
 * клиент не может прислать свои награды.
 *
 * Запуск: npx vite-node scripts/export-catalog.ts
 */
const catalog = {
  generatedAt: new Date().toISOString(),
  territories: TERRITORIES.map((territory) => ({
    id: territory.id,
    title: territory.title,
    order: territory.order,
  })),
  lessons: LESSONS.map((lesson) => ({
    id: lesson.id,
    territoryId: lesson.territoryId,
    moduleId: lesson.moduleId,
    title: lesson.title,
    xp: lesson.xp,
    skills: lesson.skills,
    quiz: lesson.quiz.map((question) => ({
      id: question.id,
      correct: question.correct,
      total: question.options.length,
    })),
  })),
  exercises: EXERCISES.map((exercise) => ({
    id: exercise.id,
    tech: exercise.tech,
    title: exercise.title,
    xp: exercise.xp,
    skills: exercise.skills,
    hints: exercise.hints.length,
    tests: exercise.tests.map((test) => ({ id: test.id, description: test.description })),
  })),
  skills: SKILLS.map((skill) => ({
    id: skill.id,
    tech: skill.tech,
    name: skill.name,
    dependsOn: skill.dependsOn,
  })),
  achievements: ACHIEVEMENTS.map((achievement) => ({
    id: achievement.id,
    title: achievement.title,
    description: achievement.description,
    icon: achievement.icon,
    xp: achievement.xp,
    rule: achievement.rule,
  })),
  projects: PROJECTS.map((project) => ({
    id: project.id,
    title: project.title,
    xp: project.xp,
    stages: project.stages.map((stage) => ({ id: stage.id, skills: stage.skills })),
  })),
}

const target = resolve(process.cwd(), 'backend/database/data/catalog.json')
mkdirSync(dirname(target), { recursive: true })
writeFileSync(target, JSON.stringify(catalog, null, 2), 'utf8')
console.log(`catalog.json: ${catalog.lessons.length} уроков, ${catalog.exercises.length} упражнений, ${catalog.skills.length} навыков, ${catalog.achievements.length} достижений, ${catalog.projects.length} проектов`)
