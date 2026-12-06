import type { MasteryInfo, MasteryLevel } from '@/types'

export const MASTERY_LEVELS: MasteryInfo[] = [
  {
    level: 0,
    title: 'Не изучен',
    short: 'Не изучен',
    description: 'Тема ещё не открыта или не встречалась в обучении.',
    color: 'var(--ink-mute)',
  },
  {
    level: 1,
    title: 'Изучается',
    short: 'Изучается',
    description: 'Материал пройден, но навык ещё не подтверждён практикой.',
    color: 'var(--accent)',
  },
  {
    level: 2,
    title: 'Освоен с помощью',
    short: 'С помощью',
    description: 'Получилось применить знание с подсказками или разбором.',
    color: 'var(--accent-3)',
  },
  {
    level: 3,
    title: 'Подтверждён самостоятельно',
    short: 'Самостоятельно',
    description: 'Практическая задача решена без подсказок.',
    color: 'var(--ok)',
  },
  {
    level: 4,
    title: 'Уверенное применение',
    short: 'Уверенно',
    description: 'Навык подтверждён повторно спустя время и применяется свободно.',
    color: 'var(--xp)',
  },
]

export function masteryInfo(level: MasteryLevel): MasteryInfo {
  return MASTERY_LEVELS[level] ?? MASTERY_LEVELS[0]
}

/** Суммарный опыт, необходимый для достижения уровня. */
export function xpForLevel(level: number): number {
  if (level <= 1) return 0
  return Math.round(75 * (level - 1) * level)
}

export function levelForXp(xp: number): number {
  let level = 1
  while (xp >= xpForLevel(level + 1) && level < 99) level += 1
  return level
}

export function levelProgress(xp: number): { level: number; current: number; needed: number; percent: number } {
  const level = levelForXp(xp)
  const floor = xpForLevel(level)
  const ceiling = xpForLevel(level + 1)
  const current = xp - floor
  const needed = ceiling - floor
  return {
    level,
    current,
    needed,
    percent: needed > 0 ? Math.min(100, Math.round((current / needed) * 100)) : 100,
  }
}
