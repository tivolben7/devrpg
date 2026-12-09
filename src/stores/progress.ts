import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import type {
  ActivityEntry,
  DiagnosticResult,
  Exercise,
  ExerciseAttempt,
  Lesson,
  MasteryLevel,
  OnboardingState,
  Project,
  ProjectProgress,
  ProjectStage,
  QuizResult,
  ReviewRecord,
  SkillRecord,
  TechId,
} from '@/types'
import { levelForXp, levelProgress } from '@/lib/levels'
import { nextReview, todayKey } from '@/lib/date'
import { readStorage, removeStorage, uid, writeStorage } from '@/lib/storage'
import { enqueue, enqueueLatest } from '@/lib/sync-queue'
import { ACHIEVEMENTS, ruleSatisfied, type AchievementStats } from '@/data/achievements'
import { LESSON_BY_ID, LESSONS, SKILLS } from '@/data/curriculum'

const KEY = 'dra.progress.v1'

interface StreakState {
  count: number
  best: number
  lastDay: string
}

interface LessonPosition {
  sectionIndex: number
  updatedAt: string
}

interface PersistedProgress {
  xp: number
  completedLessons: Record<string, string>
  quizResults: Record<string, QuizResult>
  skills: Record<string, SkillRecord>
  exerciseAttempts: ExerciseAttempt[]
  projects: Record<string, ProjectProgress>
  achievements: string[]
  notes: Record<string, string>
  favorites: string[]
  history: ActivityEntry[]
  reviews: Record<string, ReviewRecord>
  streak: StreakState
  onboarding: OnboardingState
  lessonPositions: Record<string, LessonPosition>
}

function defaults(): PersistedProgress {
  return {
    xp: 0,
    completedLessons: {},
    quizResults: {},
    skills: {},
    exerciseAttempts: [],
    projects: {},
    achievements: [],
    notes: {},
    favorites: [],
    history: [],
    reviews: {},
    streak: { count: 0, best: 0, lastDay: '' },
    onboarding: { completed: false, goal: '', diagnostics: {} },
    lessonPositions: {},
  }
}

export interface ServerSnapshot extends PersistedProgress {
  level?: number
  settings?: {
    theme: 'dark' | 'light'
    sidebarCollapsed: boolean
    lessonFontSize: 'normal' | 'large'
    motion: 'full' | 'reduced'
    explanationMode?: 'standard' | 'beginner'
  }
  profile?: { displayName: string | null; goal: string | null; bio: string | null; avatarColor: string }
  user?: { id: number; name: string; email: string; role: string }
  serverTime?: string
}

export const useProgressStore = defineStore('progress', () => {
  const initial: PersistedProgress = { ...defaults(), ...readStorage<Partial<PersistedProgress>>(KEY, {}) }

  const xp = ref(initial.xp)
  const completedLessons = ref<Record<string, string>>(initial.completedLessons ?? {})
  const quizResults = ref<Record<string, QuizResult>>(initial.quizResults ?? {})
  const skills = ref<Record<string, SkillRecord>>(initial.skills ?? {})
  const exerciseAttempts = ref<ExerciseAttempt[]>(initial.exerciseAttempts ?? [])
  const projects = ref<Record<string, ProjectProgress>>(initial.projects ?? {})
  const achievements = ref<string[]>(initial.achievements ?? [])
  const notes = ref<Record<string, string>>(initial.notes ?? {})
  const favorites = ref<string[]>(initial.favorites ?? [])
  const history = ref<ActivityEntry[]>(initial.history ?? [])
  const reviews = ref<Record<string, ReviewRecord>>(initial.reviews ?? {})
  const streak = ref<StreakState>(initial.streak ?? { count: 0, best: 0, lastDay: '' })
  const onboarding = ref<OnboardingState>(initial.onboarding ?? { completed: false, goal: '', diagnostics: {} })
  const lessonPositions = ref<Record<string, LessonPosition>>(initial.lessonPositions ?? {})

  const level = computed(() => levelForXp(xp.value))
  const levelInfo = computed(() => levelProgress(xp.value))
  const completedCount = computed(() => Object.keys(completedLessons.value).length)
  const totalLessons = computed(() => LESSONS.length)
  const overallPercent = computed(() =>
    totalLessons.value === 0 ? 0 : Math.round((completedCount.value / totalLessons.value) * 100),
  )
  const unlockedAchievements = computed(() => new Set(achievements.value))
  const favoriteSet = computed(() => new Set(favorites.value))

  const activeStreak = computed(() => {
    if (!streak.value.lastDay) return 0
    const today = todayKey()
    const yesterday = todayKey(new Date(Date.now() - 24 * 60 * 60 * 1000))
    return streak.value.lastDay === today || streak.value.lastDay === yesterday ? streak.value.count : 0
  })

  const dueReviews = computed(() =>
    Object.values(reviews.value)
      .filter((r) => new Date(r.dueAt).getTime() <= Date.now())
      .sort((a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime()),
  )

  const upcomingReviews = computed(() =>
    Object.values(reviews.value)
      .filter((r) => new Date(r.dueAt).getTime() > Date.now())
      .sort((a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime()),
  )

  const skillLevels = computed<Record<string, MasteryLevel>>(() => {
    const out: Record<string, MasteryLevel> = {}
    for (const [id, record] of Object.entries(skills.value)) out[id] = record.level
    return out
  })

  const stats = computed<AchievementStats>(() => {
    const perfectQuizzes = Object.values(quizResults.value).filter(
      (q) => q.total > 0 && q.bestCorrect === q.total,
    ).length
    const exercisesPassed = new Set(
      exerciseAttempts.value.filter((a) => a.passed).map((a) => a.exerciseId),
    ).size
    const projectStages = Object.values(projects.value).reduce(
      (sum, p) => sum + p.completedStages.length,
      0,
    )
    const skillsAtLeast2 = Object.values(skills.value).filter((s) => s.level >= 2).length
    const reviewsCount = Object.values(reviews.value).reduce((sum, r) => sum + r.reps, 0)
    const territories = new Set(
      Object.keys(completedLessons.value)
        .map((id) => LESSON_BY_ID.get(id)?.territoryId)
        .filter((t): t is TechId => Boolean(t)),
    ).size
    const notesCount = Object.values(notes.value).filter((n) => n.trim().length > 0).length
    return {
      lessonsCompleted: completedCount.value,
      perfectQuizzes,
      exercisesPassed,
      projectStages,
      level: level.value,
      streak: activeStreak.value,
      skillsAtLeast2,
      reviews: reviewsCount,
      territoriesTouched: territories,
      notes: notesCount,
    }
  })

  function persistedState(): PersistedProgress {
    return {
      xp: xp.value,
      completedLessons: completedLessons.value,
      quizResults: quizResults.value,
      skills: skills.value,
      exerciseAttempts: exerciseAttempts.value,
      projects: projects.value,
      achievements: achievements.value,
      notes: notes.value,
      favorites: favorites.value,
      history: history.value,
      reviews: reviews.value,
      streak: streak.value,
      onboarding: onboarding.value,
      lessonPositions: lessonPositions.value,
    }
  }

  /** Сервер — источник правды: после входа и sync заменяем локальный кеш. */
  function hydrateFromServer(snapshot: ServerSnapshot): void {
    xp.value = snapshot.xp ?? 0
    completedLessons.value = snapshot.completedLessons ?? {}
    quizResults.value = snapshot.quizResults ?? {}
    skills.value = snapshot.skills ?? {}
    exerciseAttempts.value = snapshot.exerciseAttempts ?? []
    projects.value = snapshot.projects ?? {}
    achievements.value = snapshot.achievements ?? []
    notes.value = snapshot.notes ?? {}
    favorites.value = snapshot.favorites ?? []
    history.value = snapshot.history ?? []
    reviews.value = snapshot.reviews ?? {}
    streak.value = snapshot.streak ?? { count: 0, best: 0, lastDay: '' }
    onboarding.value = snapshot.onboarding ?? { completed: false, goal: '', diagnostics: {} }
    lessonPositions.value = snapshot.lessonPositions ?? {}
  }

  function hasLocalActivity(): boolean {
    return (
      xp.value > 0 ||
      Object.keys(completedLessons.value).length > 0 ||
      exerciseAttempts.value.length > 0 ||
      history.value.length > 0
    )
  }

  function exportPersisted(): PersistedProgress {
    return persistedState()
  }

  function touchStreak(): void {
    const today = todayKey()
    if (streak.value.lastDay === today) return
    const yesterday = todayKey(new Date(Date.now() - 24 * 60 * 60 * 1000))
    streak.value.count = streak.value.lastDay === yesterday ? streak.value.count + 1 : 1
    streak.value.lastDay = today
    streak.value.best = Math.max(streak.value.best, streak.value.count)
  }

  function pushHistory(entry: Omit<ActivityEntry, 'id' | 'at'>): void {
    history.value.unshift({ ...entry, id: uid('act'), at: new Date().toISOString() })
    if (history.value.length > 250) history.value.length = 250
  }

  function setSkill(skillId: string, target: MasteryLevel, source: string): void {
    const current = skills.value[skillId]
    if (current && current.level >= target) return
    skills.value[skillId] = { level: target, updatedAt: new Date().toISOString(), source }
  }

  function evaluateAchievements(): void {
    const currentStats = stats.value
    for (const achievement of ACHIEVEMENTS) {
      if (achievements.value.includes(achievement.id)) continue
      if (!ruleSatisfied(achievement.rule, currentStats)) continue
      achievements.value.push(achievement.id)
      xp.value += achievement.xp
      pushHistory({
        type: 'achievement',
        title: achievement.title,
        detail: achievement.description,
        xp: achievement.xp,
      })
    }
  }

  function scheduleReview(lessonId: string, result: 'again' | 'hard' | 'good'): void {
    const existing = reviews.value[lessonId]
    const base = existing
      ? { intervalDays: existing.intervalDays, ease: existing.ease, reps: existing.reps }
      : { intervalDays: 1, ease: 2.3, reps: 0 }
    const next = nextReview(base, result)
    reviews.value[lessonId] = {
      lessonId,
      dueAt: next.dueAt,
      intervalDays: next.intervalDays,
      ease: next.ease,
      reps: next.reps,
      lastResult: result,
    }
  }

  function completeLesson(lesson: Lesson): boolean {
    if (completedLessons.value[lesson.id]) return false
    completedLessons.value[lesson.id] = new Date().toISOString()
    xp.value += lesson.xp
    for (const skillId of lesson.skills) setSkill(skillId, 1, 'lesson')
    scheduleReview(lesson.id, 'good')
    touchStreak()
    pushHistory({
      type: 'lesson',
      title: lesson.title,
      detail: 'Урок пройден',
      xp: lesson.xp,
      tech: lesson.territoryId,
    })
    enqueue('lesson.complete', { lessonId: lesson.id })
    evaluateAchievements()
    return true
  }

  function recordQuiz(lesson: Lesson, correct: number, total: number, answers: Record<string, number | null> = {}): number {
    const previous = quizResults.value[lesson.id]
    const bestCorrect = Math.max(previous?.bestCorrect ?? 0, correct)
    const gained = Math.max(0, bestCorrect - (previous?.bestCorrect ?? 0)) * 6
    quizResults.value[lesson.id] = {
      lessonId: lesson.id,
      attempts: (previous?.attempts ?? 0) + 1,
      bestCorrect,
      total,
      lastAt: new Date().toISOString(),
    }
    if (gained > 0) xp.value += gained
    const ratio = total === 0 ? 0 : correct / total
    if (ratio === 1) {
      for (const skillId of lesson.skills) setSkill(skillId, 2, 'quiz')
    }
    scheduleReview(lesson.id, ratio >= 0.8 ? 'good' : ratio >= 0.5 ? 'hard' : 'again')
    touchStreak()
    pushHistory({
      type: 'quiz',
      title: `Квиз: ${lesson.title}`,
      detail: `${correct} из ${total} верно`,
      xp: gained,
      tech: lesson.territoryId,
    })
    enqueue('quiz.submit', { lessonId: lesson.id, answers })
    evaluateAchievements()
    return gained
  }

  function recordExercise(
    exercise: Exercise,
    passed: boolean,
    hintsUsed: number,
    code: { html: string; css: string; js: string },
    failedTests: string[] = [],
    results: { id: string; passed: boolean; message?: string }[] = [],
  ): number {
    const previouslyPassed = exerciseAttempts.value.some((a) => a.exerciseId === exercise.id && a.passed)
    const attemptsForExercise = exerciseAttempts.value.filter((a) => a.exerciseId === exercise.id).length
    exerciseAttempts.value.push({
      id: uid('attempt'),
      exerciseId: exercise.id,
      at: new Date().toISOString(),
      passed,
      attempts: attemptsForExercise + 1,
      hintsUsed,
      code,
      failedTests,
    })
    if (exerciseAttempts.value.length > 200) exerciseAttempts.value.splice(0, exerciseAttempts.value.length - 200)

    let gained = 0
    if (passed) {      const penalty = hintsUsed >= 3 ? 0.5 : hintsUsed === 2 ? 0.7 : hintsUsed === 1 ? 0.85 : 1
      gained = previouslyPassed ? 0 : Math.round(exercise.xp * penalty)
      if (gained > 0) xp.value += gained
      for (const skillId of exercise.skills) {
        setSkill(skillId, hintsUsed === 0 ? 3 : 2, 'exercise')
      }
      if (exercise.relatedLessonId) scheduleReview(exercise.relatedLessonId, 'good')
      touchStreak()
      pushHistory({
        type: 'exercise',
        title: exercise.title,
        detail: hintsUsed === 0 ? 'Решено самостоятельно' : `Решено с подсказками: ${hintsUsed}`,
        xp: gained,
        tech: exercise.tech,
      })
      evaluateAchievements()
    }
    if (results.length) {
      enqueue('exercise.submit', { exerciseId: exercise.id, code, results })
    }
    return gained
  }

  function completeProjectStage(project: Project, stage: ProjectStage): boolean {
    const current = projects.value[project.id] ?? {
      completedStages: [],
      lastAt: new Date().toISOString(),
      notes: '',
    }
    if (current.completedStages.includes(stage.id)) return false
    current.completedStages.push(stage.id)
    current.lastAt = new Date().toISOString()
    projects.value[project.id] = current
    const gained = Math.round(project.xp / Math.max(1, project.stages.length))
    xp.value += gained
    for (const skillId of stage.skills) setSkill(skillId, 2, 'project')
    touchStreak()
    pushHistory({
      type: 'project',
      title: `${project.title}: ${stage.title}`,
      detail: 'Этап проекта завершён',
      xp: gained,
      tech: project.tech[0],
    })
    enqueue('project.stage', { projectId: project.id, stageId: stage.id })
    evaluateAchievements()
    return true
  }

  function saveProjectNote(projectId: string, text: string): void {
    const current = projects.value[projectId] ?? {
      completedStages: [],
      lastAt: new Date().toISOString(),
      notes: '',
    }
    current.notes = text
    current.lastAt = new Date().toISOString()
    projects.value[projectId] = current
    enqueue('project.notes', { projectId, notes: text })
  }

  function answerReview(lessonId: string, result: 'again' | 'hard' | 'good'): number {
    const existing = reviews.value[lessonId]
    if (!existing) return 0
    const next = nextReview(
      { intervalDays: existing.intervalDays, ease: existing.ease, reps: existing.reps },
      result,
    )
    reviews.value[lessonId] = {
      lessonId,
      dueAt: next.dueAt,
      intervalDays: next.intervalDays,
      ease: next.ease,
      reps: next.reps,
      lastResult: result,
    }
    const lesson = LESSON_BY_ID.get(lessonId)
    if (result === 'good' && lesson) {
      for (const skillId of lesson.skills) {
        const record = skills.value[skillId]
        if (record && record.level === 3 && next.reps >= 3) setSkill(skillId, 4, 'review')
      }
    }
    const gained = result === 'good' ? 15 : result === 'hard' ? 10 : 5
    xp.value += gained
    touchStreak()
    pushHistory({
      type: 'review',
      title: lesson ? `Повторение: ${lesson.title}` : 'Повторение материала',
      detail: result === 'good' ? 'Уверенно' : result === 'hard' ? 'С трудом' : 'Нужно повторить',
      xp: gained,
      tech: lesson?.territoryId,
    })
    enqueue('review.answer', { lessonId, result })
    evaluateAchievements()
    return gained
  }

  function saveNote(lessonId: string, text: string): void {
    if (text.trim()) notes.value[lessonId] = text
    else delete notes.value[lessonId]
    enqueue('note.save', { lessonId, text })
    evaluateAchievements()
  }

  function toggleFavorite(lessonId: string): void {
    const index = favorites.value.indexOf(lessonId)
    if (index >= 0) favorites.value.splice(index, 1)
    else favorites.value.push(lessonId)
    enqueue('favorite.toggle', { lessonId })
  }

  function saveLessonPosition(lessonId: string, sectionIndex: number): void {
    lessonPositions.value[lessonId] = { sectionIndex, updatedAt: new Date().toISOString() }
    enqueueLatest('lesson.position', { lessonId, sectionIndex }, 'lessonId')
  }

  function recordDiagnostic(tech: TechId, score: number): DiagnosticResult {
    const level: DiagnosticResult['level'] = score >= 75 ? 'confident' : score >= 40 ? 'basic' : 'none'
    const result: DiagnosticResult = { tech, score, level, at: new Date().toISOString() }
    onboarding.value.diagnostics[tech] = result
    const techSkills = SKILLS.filter((s) => s.tech === tech)
    for (const skill of techSkills) {
      if (level === 'confident') setSkill(skill.id, 2, 'diagnostic')
      else if (level === 'basic') setSkill(skill.id, 1, 'diagnostic')
    }
    pushHistory({
      type: 'diagnostic',
      title: 'Входная диагностика',
      detail: `${tech.toUpperCase()}: ${score}%`,
      tech,
    })
    enqueue('onboarding.diagnostic', { tech, score })
    return result
  }

  function completeOnboarding(goal: string): void {
    onboarding.value.completed = true
    onboarding.value.goal = goal
    enqueue('onboarding.complete', { goal })
  }

  function resetProgress(): void {
    removeStorage(KEY)
    const fresh = defaults()
    xp.value = fresh.xp
    completedLessons.value = fresh.completedLessons
    quizResults.value = fresh.quizResults
    skills.value = fresh.skills
    exerciseAttempts.value = fresh.exerciseAttempts
    projects.value = fresh.projects
    achievements.value = fresh.achievements
    notes.value = fresh.notes
    favorites.value = fresh.favorites
    history.value = fresh.history
    reviews.value = fresh.reviews
    streak.value = fresh.streak
    onboarding.value = fresh.onboarding
    lessonPositions.value = fresh.lessonPositions
  }

  watch(
    () => persistedState(),
    (value) => writeStorage(KEY, value),
    { deep: true },
  )

  return {
    xp,
    completedLessons,
    quizResults,
    skills,
    exerciseAttempts,
    projects,
    achievements,
    notes,
    favorites,
    history,
    reviews,
    streak,
    onboarding,
    lessonPositions,
    level,
    levelInfo,
    completedCount,
    totalLessons,
    overallPercent,
    unlockedAchievements,
    favoriteSet,
    activeStreak,
    dueReviews,
    upcomingReviews,
    skillLevels,
    stats,
    completeLesson,
    recordQuiz,
    recordExercise,
    completeProjectStage,
    saveProjectNote,
    answerReview,
    saveNote,
    toggleFavorite,
    saveLessonPosition,
    recordDiagnostic,
    completeOnboarding,
    hydrateFromServer,
    hasLocalActivity,
    exportPersisted,
    resetProgress,
  }
})
