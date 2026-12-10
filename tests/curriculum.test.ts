import { describe, expect, it } from 'vitest'
import { EXERCISES, LESSONS, MODULES, SKILLS, TERRITORIES } from '@/data/curriculum'
import { PROJECTS } from '@/data/projects'

const lessonIds = new Set(LESSONS.map((lesson) => lesson.id))
const moduleIds = new Set(MODULES.map((module) => module.id))
const skillIds = new Set(SKILLS.map((skill) => skill.id))

function lineCount(code: string): number {
  return code.split('\n').length
}

describe('целостность учебной программы', () => {
  it('все территории на месте и их id уникальны', () => {
    expect(TERRITORIES).toHaveLength(6)
    expect(new Set(TERRITORIES.map((t) => t.id)).size).toBe(TERRITORIES.length)
  })

  it('id модулей, уроков, навыков и упражнений уникальны', () => {
    expect(moduleIds.size).toBe(MODULES.length)
    expect(lessonIds.size).toBe(LESSONS.length)
    expect(skillIds.size).toBe(SKILLS.length)
    expect(new Set(EXERCISES.map((e) => e.id)).size).toBe(EXERCISES.length)
    expect(new Set(PROJECTS.map((p) => p.id)).size).toBe(PROJECTS.length)
  })

  it('ссылки уроков корректны', () => {
    for (const lesson of LESSONS) {
      expect(moduleIds.has(lesson.moduleId), `модуль для ${lesson.id}`).toBe(true)
      for (const skill of lesson.skills) {
        expect(skillIds.has(skill), `навык ${skill} урока ${lesson.id}`).toBe(true)
      }
      for (const prerequisite of lesson.prerequisites) {
        expect(lessonIds.has(prerequisite), `пререквизит ${prerequisite} урока ${lesson.id}`).toBe(true)
      }
      expect(lesson.quiz.length, `квиз ${lesson.id}`).toBeGreaterThan(0)
      for (const question of lesson.quiz) {
        expect(question.correct).toBeGreaterThanOrEqual(0)
        expect(question.correct).toBeLessThan(question.options.length)
        expect(question.explanation.length).toBeGreaterThan(20)
      }
      expect(new Set(lesson.quiz.map((q) => q.id)).size).toBe(lesson.quiz.length)
    }
  })

  it('навыки ссылаются на существующие зависимости и уроки', () => {
    for (const skill of SKILLS) {
      for (const dependency of skill.dependsOn) {
        expect(skillIds.has(dependency), `зависимость ${dependency} навыка ${skill.id}`).toBe(true)
      }
      for (const lesson of skill.relatedLessons) {
        expect(lessonIds.has(lesson), `урок ${lesson} навыка ${skill.id}`).toBe(true)
      }
    }
  })

  it('упражнения ссылаются на существующие навыки и уроки', () => {
    for (const exercise of EXERCISES) {
      for (const skill of exercise.skills) {
        expect(skillIds.has(skill), `навык ${skill} упражнения ${exercise.id}`).toBe(true)
      }
      if (exercise.relatedLessonId) {
        expect(lessonIds.has(exercise.relatedLessonId), `урок упражнения ${exercise.id}`).toBe(true)
      }
      expect(exercise.tests.length, `тесты ${exercise.id}`).toBeGreaterThan(0)
      expect(new Set(exercise.tests.map((t) => t.id)).size).toBe(exercise.tests.length)
      expect(exercise.hints.length).toBeGreaterThanOrEqual(3)
    }
  })

  it('интерактивные секции уроков валидны', () => {
    for (const lesson of LESSONS) {
      for (const section of lesson.sections) {
        if (section.type === 'walkthrough' || section.type === 'trace') {
          const total = lineCount(section.code)
          expect(section.steps.length, `${lesson.id}: шаги`).toBeGreaterThan(0)
          for (const step of section.steps) {
            for (const line of step.lines) {
              expect(line, `${lesson.id}: строка ${line} из ${total}`).toBeGreaterThanOrEqual(1)
              expect(line, `${lesson.id}: строка ${line} из ${total}`).toBeLessThanOrEqual(total)
            }
          }
        }
        if (section.type === 'task') {
          if (section.variant === 'predict') {
            expect(section.options?.length ?? 0).toBeGreaterThan(1)
            expect(section.correct ?? -1).toBeGreaterThanOrEqual(0)
            expect(section.correct ?? -1).toBeLessThan(section.options?.length ?? 0)
          }
          if (section.variant === 'find-bug') {
            expect(section.buggyLine ?? 0).toBeGreaterThanOrEqual(1)
            expect(section.buggyLine ?? 0).toBeLessThanOrEqual(lineCount(section.code ?? ''))
          }
          if (section.variant === 'order') {
            expect(section.items?.length ?? 0).toBeGreaterThan(1)
          }
          if (section.variant === 'match') {
            expect(section.pairs?.length ?? 0).toBeGreaterThan(1)
            const rights = (section.pairs ?? []).map((pair) => pair.right)
            expect(new Set(rights).size, `${lesson.id}: уникальные правые части`).toBe(rights.length)
          }
          if (section.variant === 'fill') {
            for (const blank of section.blanks ?? []) {
              expect(section.code ?? '').toContain(blank.placeholder)
              expect(blank.options).toContain(blank.answer)
            }
          }
          expect(section.explanation.length).toBeGreaterThan(20)
        }
        if (section.type === 'playground' && section.language === 'vue') {
          expect(section.js ?? '').not.toContain('createWebHashHistory')
          expect(section.js ?? '').not.toContain('createWebHistory')
        }
      }
    }
  })

  it('Vue-упражнения не используют History API в песочнице', () => {
    for (const exercise of EXERCISES.filter((item) => item.tech === 'vue' || item.tech === 'vue-tailwind')) {
      expect(exercise.starter.js, exercise.id).not.toContain('createWebHashHistory')
      expect(exercise.starter.js, exercise.id).not.toContain('createWebHistory')
    }
  })

  it('проекты имеют уникальные этапы и критерии', () => {
    const stageIds = new Set<string>()
    const criterionIds = new Set<string>()
    for (const project of PROJECTS) {
      expect(project.stages.length).toBeGreaterThanOrEqual(1)
      for (const stage of project.stages) {
        expect(stageIds.has(stage.id), `этап ${stage.id}`).toBe(false)
        stageIds.add(stage.id)
        expect(stage.requirements.length).toBeGreaterThan(2)
        for (const criterion of stage.criteria) {
          expect(criterionIds.has(criterion.id), `критерий ${criterion.id}`).toBe(false)
          criterionIds.add(criterion.id)
        }
      }
    }
  })
})
