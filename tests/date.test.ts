import { describe, expect, it } from 'vitest'
import { nextReview, plural, relativeDay, todayKey } from '@/lib/date'

describe('date', () => {
  it('возвращает дату в формате ISO-дня', () => {
    expect(todayKey(new Date('2026-12-06T15:30:00Z'))).toBe('2026-12-06')
  })

  it('склоняет русские существительные', () => {
    expect(plural(1, 'день', 'дня', 'дней')).toBe('день')
    expect(plural(3, 'день', 'дня', 'дней')).toBe('дня')
    expect(plural(5, 'день', 'дня', 'дней')).toBe('дней')
    expect(plural(11, 'день', 'дня', 'дней')).toBe('дней')
    expect(plural(21, 'день', 'дня', 'дней')).toBe('день')
  })

  it('описывает относительный день', () => {
    const now = new Date()
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000)
    expect(relativeDay(now.toISOString())).toBe('сегодня')
    expect(relativeDay(tomorrow.toISOString())).toBe('завтра')
  })

  it('увеличивает интервал при уверенном ответе', () => {
    const base = { intervalDays: 4, ease: 2.3, reps: 2 }
    const good = nextReview(base, 'good')
    expect(good.intervalDays).toBeGreaterThan(base.intervalDays)
    expect(good.reps).toBe(3)

    const again = nextReview(base, 'again')
    expect(again.intervalDays).toBe(1)
    expect(again.reps).toBe(0)
    expect(again.ease).toBeLessThan(base.ease)
  })
})
