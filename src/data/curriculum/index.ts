import type { Exercise, Lesson, Module, Skill, Territory, TerritoryBundle, TechId } from '@/types'
import { htmlBundle } from '../territories/html'
import { cssBundle } from '../territories/css'
import { javascriptBundle } from '../territories/javascript'
import { tailwindBundle } from '../territories/tailwind'
import { vueBundle } from '../territories/vue'
import { vueTailwindBundle } from '../territories/vue-tailwind'

export const TERRITORY_BUNDLES: TerritoryBundle[] = [
  htmlBundle,
  cssBundle,
  javascriptBundle,
  tailwindBundle,
  vueBundle,
  vueTailwindBundle,
]

export const TERRITORIES: Territory[] = TERRITORY_BUNDLES.map((b) => b.territory).sort((a, b) => a.order - b.order)
export const MODULES: Module[] = TERRITORY_BUNDLES.flatMap((b) => b.modules)
export const LESSONS: Lesson[] = TERRITORY_BUNDLES.flatMap((b) => b.lessons)
export const SKILLS: Skill[] = TERRITORY_BUNDLES.flatMap((b) => b.skills)
export const EXERCISES: Exercise[] = TERRITORY_BUNDLES.flatMap((b) => b.exercises)

export const TERRITORY_BY_ID = new Map(TERRITORIES.map((t) => [t.id, t]))
export const MODULE_BY_ID = new Map(MODULES.map((m) => [m.id, m]))
export const LESSON_BY_ID = new Map(LESSONS.map((l) => [l.id, l]))
export const SKILL_BY_ID = new Map(SKILLS.map((s) => [s.id, s]))
export const EXERCISE_BY_ID = new Map(EXERCISES.map((e) => [e.id, e]))

export function modulesForTerritory(territoryId: TechId): Module[] {
  return MODULES.filter((m) => m.territoryId === territoryId)
}

export function lessonsForModule(moduleId: string): Lesson[] {
  return LESSONS.filter((l) => l.moduleId === moduleId)
}

export function lessonsForTerritory(territoryId: TechId): Lesson[] {
  return LESSONS.filter((l) => l.territoryId === territoryId)
}

export function exercisesForTech(tech: TechId): Exercise[] {
  return EXERCISES.filter((e) => e.tech === tech)
}

export function lessonIndex(lessonId: string): number {
  return LESSONS.findIndex((l) => l.id === lessonId)
}

export function adjacentLessons(lessonId: string): { prev?: Lesson; next?: Lesson } {
  const index = lessonIndex(lessonId)
  if (index < 0) return {}
  return {
    prev: index > 0 ? LESSONS[index - 1] : undefined,
    next: index < LESSONS.length - 1 ? LESSONS[index + 1] : undefined,
  }
}

export function skillsForTech(tech: TechId): Skill[] {
  return SKILLS.filter((s) => s.tech === tech)
}

export function lessonsForSkill(skillId: string): Lesson[] {
  const skill = SKILL_BY_ID.get(skillId)
  if (!skill) return []
  return skill.relatedLessons.map((id) => LESSON_BY_ID.get(id)).filter((l): l is Lesson => Boolean(l))
}

export function lessonTitle(lessonId: string): string {
  return LESSON_BY_ID.get(lessonId)?.title ?? lessonId
}
