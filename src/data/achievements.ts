import type { Achievement } from '@/types'

export type AchievementRule =
  | 'first-lesson'
  | 'lessons-5'
  | 'lessons-15'
  | 'perfect-quiz'
  | 'first-exercise'
  | 'exercises-5'
  | 'first-project-stage'
  | 'level-5'
  | 'streak-3'
  | 'skills-10'
  | 'reviews-5'
  | 'all-territories'
  | 'notes-5'

export interface AchievementDef extends Achievement {
  rule: AchievementRule
}

export interface AchievementStats {
  lessonsCompleted: number
  perfectQuizzes: number
  exercisesPassed: number
  projectStages: number
  level: number
  streak: number
  skillsAtLeast2: number
  reviews: number
  territoriesTouched: number
  notes: number
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach-first-lesson',
    title: 'Первый шаг',
    description: 'Заверши свой первый урок.',
    icon: 'book',
    xp: 20,
    rule: 'first-lesson',
  },
  {
    id: 'ach-lessons-5',
    title: 'Ученик академии',
    description: 'Заверши пять уроков.',
    icon: 'star',
    xp: 40,
    rule: 'lessons-5',
  },
  {
    id: 'ach-lessons-15',
    title: 'Опытный практик',
    description: 'Заверши пятнадцать уроков.',
    icon: 'trophy',
    xp: 80,
    rule: 'lessons-15',
  },
  {
    id: 'ach-perfect-quiz',
    title: 'Чистое понимание',
    description: 'Ответь без ошибок на все вопросы квиза.',
    icon: 'target',
    xp: 30,
    rule: 'perfect-quiz',
  },
  {
    id: 'ach-first-exercise',
    title: 'Первый код',
    description: 'Пройди первое упражнение в лаборатории.',
    icon: 'code',
    xp: 30,
    rule: 'first-exercise',
  },
  {
    id: 'ach-exercises-5',
    title: 'Рука разработчика',
    description: 'Пройди пять упражнений.',
    icon: 'bolt',
    xp: 70,
    rule: 'exercises-5',
  },
  {
    id: 'ach-project-stage',
    title: 'Строитель',
    description: 'Заверши первый этап учебного проекта.',
    icon: 'shield',
    xp: 40,
    rule: 'first-project-stage',
  },
  {
    id: 'ach-level-5',
    title: 'Пятый уровень',
    description: 'Достигни пятого уровня разработчика.',
    icon: 'spark',
    xp: 60,
    rule: 'level-5',
  },
  {
    id: 'ach-streak-3',
    title: 'Серия',
    description: 'Занимайся три дня подряд.',
    icon: 'flame',
    xp: 40,
    rule: 'streak-3',
  },
  {
    id: 'ach-skills-10',
    title: 'Широкий профиль',
    description: 'Освой десять навыков хотя бы до уровня «с помощью».',
    icon: 'network',
    xp: 60,
    rule: 'skills-10',
  },
  {
    id: 'ach-reviews-5',
    title: 'Память',
    description: 'Пройди пять повторений.',
    icon: 'refresh',
    xp: 50,
    rule: 'reviews-5',
  },
  {
    id: 'ach-all-territories',
    title: 'Путешественник',
    description: 'Заверши урок в каждой из шести территорий.',
    icon: 'map',
    xp: 100,
    rule: 'all-territories',
  },
  {
    id: 'ach-notes-5',
    title: 'Конспект',
    description: 'Сохрани заметки к пяти урокам.',
    icon: 'note',
    xp: 30,
    rule: 'notes-5',
  },
]

export function ruleSatisfied(rule: AchievementRule, stats: AchievementStats): boolean {
  switch (rule) {
    case 'first-lesson':
      return stats.lessonsCompleted >= 1
    case 'lessons-5':
      return stats.lessonsCompleted >= 5
    case 'lessons-15':
      return stats.lessonsCompleted >= 15
    case 'perfect-quiz':
      return stats.perfectQuizzes >= 1
    case 'first-exercise':
      return stats.exercisesPassed >= 1
    case 'exercises-5':
      return stats.exercisesPassed >= 5
    case 'first-project-stage':
      return stats.projectStages >= 1
    case 'level-5':
      return stats.level >= 5
    case 'streak-3':
      return stats.streak >= 3
    case 'skills-10':
      return stats.skillsAtLeast2 >= 10
    case 'reviews-5':
      return stats.reviews >= 5
    case 'all-territories':
      return stats.territoriesTouched >= 6
    case 'notes-5':
      return stats.notes >= 5
    default:
      return false
  }
}
