import { describe, expect, it } from 'vitest'
import { MASTERY_LEVELS, levelForXp, levelProgress, masteryInfo, xpForLevel } from '@/lib/levels'

describe('levels', () => {
  it('начинает с первого уровня при нуле XP', () => {
    expect(levelForXp(0)).toBe(1)
    expect(xpForLevel(1)).toBe(0)
  })

  it('повышает уровень на пороге XP', () => {
    const threshold = xpForLevel(3)
    expect(levelForXp(threshold - 1)).toBe(2)
    expect(levelForXp(threshold)).toBe(3)
  })

  it('считает прогресс внутри уровня', () => {
    const info = levelProgress(xpForLevel(2) + 10)
    expect(info.level).toBe(2)
    expect(info.current).toBe(10)
    expect(info.needed).toBe(xpForLevel(3) - xpForLevel(2))
    expect(info.percent).toBeGreaterThan(0)
    expect(info.percent).toBeLessThan(100)
  })

  it('описывает каждый уровень освоения', () => {
    for (const info of MASTERY_LEVELS) {
      expect(masteryInfo(info.level).title).toBe(info.title)
    }
  })
})
