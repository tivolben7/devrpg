export type TechId = 'html' | 'css' | 'javascript' | 'tailwind' | 'vue' | 'vue-tailwind'

export type Difficulty = 1 | 2 | 3 | 4 | 5

export type MasteryLevel = 0 | 1 | 2 | 3 | 4

export interface MasteryInfo {
  level: MasteryLevel
  title: string
  short: string
  description: string
  color: string
}

export interface Skill {
  id: string
  name: string
  tech: TechId
  description: string
  dependsOn: string[]
  relatedLessons: string[]
}

export interface LessonSectionBase {
  title?: string
}

export type LessonSection =
  | (LessonSectionBase & { type: 'text'; body: string; beginnerBody?: string })
  | (LessonSectionBase & { type: 'code'; language: string; code: string; caption?: string; highlight?: number[] })
  | (LessonSectionBase & { type: 'tip' | 'warning' | 'note' | 'mistake'; body: string })
  | (LessonSectionBase & { type: 'table'; head: string[]; rows: string[][] })
  | (LessonSectionBase & { type: 'demo'; description?: string; html: string; css?: string; js?: string })
  | (LessonSectionBase & {
      type: 'compare'
      language?: string
      left: { title: string; body: string; code?: string }
      right: { title: string; body: string; code?: string }
    })
  | (LessonSectionBase & { type: 'steps'; items: { title: string; body: string }[] })
  | (LessonSectionBase & { type: 'exercise'; taskId: string })
  | (LessonSectionBase & {
      type: 'walkthrough'
      language: string
      code: string
      steps: { title?: string; lines: number[]; body: string }[]
    })
  | (LessonSectionBase & {
      type: 'playground'
      language: string
      html?: string
      css?: string
      js?: string
      note?: string
    })
  | (LessonSectionBase & {
      type: 'trace'
      code: string
      language?: string
      steps: {
        title?: string
        lines: number[]
        variables?: Record<string, string | number | boolean | null>
        output?: string
        note: string
      }[]
    })
  | (LessonSectionBase & {
      type: 'task'
      variant: 'predict' | 'find-bug' | 'order' | 'match' | 'fill'
      prompt: string
      code?: string
      language?: string
      options?: string[]
      correct?: number
      buggyLine?: number
      items?: string[]
      pairs?: { left: string; right: string }[]
      blanks?: { placeholder: string; answer: string; options: string[] }[]
      explanation: string
    })

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

export interface Lesson {
  id: string
  moduleId: string
  territoryId: TechId
  title: string
  summary: string
  duration: number
  goals: string[]
  sections: LessonSection[]
  quiz: QuizQuestion[]
  skills: string[]
  prerequisites: string[]
  xp: number
}

export interface Module {
  id: string
  territoryId: TechId
  title: string
  summary: string
  level: 'base' | 'middle' | 'advanced'
  skills: string[]
}

export interface Territory {
  id: TechId
  order: number
  title: string
  subtitle: string
  description: string
  lore: string
  difficulty: Difficulty
  color: string
  accent: string
  icon: string
  finalProjectId?: string
}

export interface TerritoryBundle {
  territory: Territory
  modules: Module[]
  lessons: Lesson[]
  skills: Skill[]
  exercises: Exercise[]
}

export type ExerciseCheck =
  | { type: 'exists'; selector: string; description: string }
  | { type: 'count'; selector: string; min: number; description: string }
  | { type: 'text'; selector: string; contains: string; description: string }
  | { type: 'attribute'; selector: string; name: string; value?: string; description: string }
  | { type: 'no-console-errors'; description: string }
  | { type: 'js-call'; functionName: string; args: unknown[]; expected: unknown; description: string }
  | { type: 'css-property'; selector: string; property: string; value: string; description: string }
  | { type: 'click'; selector: string; description: string }
  | { type: 'hash'; contains: string; description: string }

export interface ExerciseTest {
  id: string
  description: string
  check: ExerciseCheck
}

export interface Exercise {
  id: string
  title: string
  tech: TechId
  difficulty: Difficulty
  summary: string
  brief: string
  requirements: string[]
  skills: string[]
  hints: string[]
  starter: {
    html: string
    css: string
    js: string
  }
  tests: ExerciseTest[]
  solutionChecks?: string[]
  xp: number
  relatedLessonId?: string
}

export interface ProjectStage {
  id: string
  title: string
  description: string
  requirements: string[]
  criteria: { id: string; title: string; description: string }[]
  skills: string[]
}

export interface Project {
  id: string
  title: string
  summary: string
  goal: string
  tech: TechId[]
  difficulty: Difficulty
  skills: string[]
  stages: ProjectStage[]
  xp: number
  final?: boolean
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  xp: number
  hidden?: boolean
}

export interface ReviewItem {
  dueAt: string
  interval: number
  ease: number
  reps: number
  lessonId: string
  skillId?: string
}

export type ActivityType =
  | 'lesson'
  | 'quiz'
  | 'exercise'
  | 'project'
  | 'review'
  | 'achievement'
  | 'diagnostic'

export interface ActivityEntry {
  id: string
  at: string
  type: ActivityType
  title: string
  detail?: string
  xp?: number
  tech?: TechId
}

export interface ExerciseAttempt {
  id: string
  exerciseId: string
  at: string
  passed: boolean
  attempts: number
  hintsUsed: number
  code: { html: string; css: string; js: string }
  failedTests: string[]
}

export interface QuizResult {
  lessonId: string
  attempts: number
  bestCorrect: number
  total: number
  lastAt: string
}

export interface SkillRecord {
  level: MasteryLevel
  updatedAt: string
  source: string
}

export interface ProjectProgress {
  completedStages: string[]
  lastAt: string
  notes: string
}

export interface DiagnosticResult {
  tech: TechId
  score: number
  level: 'none' | 'basic' | 'confident'
  at: string
}

export interface OnboardingState {
  completed: boolean
  goal: string
  diagnostics: Partial<Record<TechId, DiagnosticResult>>
}

export interface ReviewRecord {
  lessonId: string
  dueAt: string
  intervalDays: number
  ease: number
  reps: number
  lastResult: 'good' | 'hard' | 'again'
}
