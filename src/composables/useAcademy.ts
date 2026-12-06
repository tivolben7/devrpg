import { computed } from 'vue'
import { useProgressStore } from '@/stores/progress'
import {
  LESSONS,
  MODULE_BY_ID,
  TERRITORY_BY_ID,
  lessonsForModule,
  lessonsForTerritory,
} from '@/data/curriculum'
import type { Lesson } from '@/types'

export function useAcademy() {
  const progress = useProgressStore()

  function isLessonDone(lessonId: string): boolean {
    return Boolean(progress.completedLessons[lessonId])
  }

  function territoryProgress(territoryId: string): { done: number; total: number; percent: number } {
    const lessons = lessonsForTerritory(territoryId as never)
    const done = lessons.filter((lesson) => isLessonDone(lesson.id)).length
    return { done, total: lessons.length, percent: lessons.length ? Math.round((done / lessons.length) * 100) : 0 }
  }

  function moduleProgress(moduleId: string): { done: number; total: number; percent: number } {
    const lessons = lessonsForModule(moduleId)
    const done = lessons.filter((lesson) => isLessonDone(lesson.id)).length
    return { done, total: lessons.length, percent: lessons.length ? Math.round((done / lessons.length) * 100) : 0 }
  }

  const nextLesson = computed<Lesson | undefined>(() => LESSONS.find((lesson) => !isLessonDone(lesson.id)))

  const currentTerritory = computed(() => {
    if (nextLesson.value) return TERRITORY_BY_ID.get(nextLesson.value.territoryId)
    return TERRITORY_BY_ID.get('vue-tailwind')
  })

  const currentModule = computed(() =>
    nextLesson.value ? MODULE_BY_ID.get(nextLesson.value.moduleId) : undefined,
  )

  const lastQuiz = computed(() => {
    const entries = Object.values(progress.quizResults).sort(
      (a, b) => new Date(b.lastAt).getTime() - new Date(a.lastAt).getTime(),
    )
    const latest = entries[0]
    if (!latest) return undefined
    const lesson = LESSONS.find((l) => l.id === latest.lessonId)
    return { ...latest, lesson, ratio: latest.total ? latest.bestCorrect / latest.total : 0 }
  })

  interface Recommendation {
    id: string
    title: string
    body: string
    icon: string
    to: string
    tone: 'accent' | 'warn' | 'ok' | 'accent2'
  }

  const recommendations = computed<Recommendation[]>(() => {
    const out: Recommendation[] = []
    if (progress.dueReviews.length > 0) {
      out.push({
        id: 'reviews',
        title: 'Пора повторить',
        body: `${progress.dueReviews.length} тем ждут повторения. Короткая сессия укрепит знания надолго.`,
        icon: 'refresh',
        to: '/profile',
        tone: 'warn',
      })
    }
    if (lastQuiz.value && lastQuiz.value.ratio < 0.7 && lastQuiz.value.lesson) {
      out.push({
        id: 'quiz-weak',
        title: 'Стоит перечитать',
        body: `Квиз «${lastQuiz.value.lesson.title}» дал ${Math.round(lastQuiz.value.ratio * 100)}%. Разбери ошибки перед новой темой.`,
        icon: 'target',
        to: `/lesson/${lastQuiz.value.lesson.id}`,
        tone: 'warn',
      })
    }
    if (progress.exerciseAttempts.length === 0) {
      out.push({
        id: 'first-practice',
        title: 'Первая практика',
        body: 'Знание закрепляется кодом. Открой лабораторию и реши первое упражнение.',
        icon: 'flask',
        to: '/laboratory',
        tone: 'accent',
      })
    }
    if (nextLesson.value) {
      out.push({
        id: 'next',
        title: 'Следующий шаг',
        body: nextLesson.value.title,
        icon: 'arrow-right',
        to: `/lesson/${nextLesson.value.id}`,
        tone: 'accent2',
      })
    } else {
      out.push({
        id: 'projects',
        title: 'Программа пройдена',
        body: 'Все уроки завершены. Закрепи навыки в учебных проектах.',
        icon: 'folder',
        to: '/projects',
        tone: 'ok',
      })
    }
    return out.slice(0, 3)
  })

  const todayActivity = computed(() => {
    const today = new Date().toISOString().slice(0, 10)
    const entries = progress.history.filter((entry) => entry.at.slice(0, 10) === today)
    return {
      lessons: entries.filter((e) => e.type === 'lesson').length,
      exercises: entries.filter((e) => e.type === 'exercise').length,
      reviews: entries.filter((e) => e.type === 'review').length,
      xp: entries.reduce((sum, e) => sum + (e.xp ?? 0), 0),
    }
  })

  return {
    progress,
    isLessonDone,
    territoryProgress,
    moduleProgress,
    nextLesson,
    currentTerritory,
    currentModule,
    lastQuiz,
    recommendations,
    todayActivity,
  }
}
