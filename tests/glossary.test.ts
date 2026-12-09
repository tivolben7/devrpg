import { describe, expect, it } from 'vitest'
import { findGlossaryTerms, glossaryForTexts } from '@/lib/glossary'

describe('словарь режима «с нуля»', () => {
  it('находит термин как отдельное слово', () => {
    const terms = findGlossaryTerms('Браузер строит DOM из тегов HTML').map((entry) => entry.term)
    expect(terms).toContain('DOM')
    expect(terms).toContain('тег')
  })

  it('не находит термин внутри другого слова', () => {
    const terms = findGlossaryTerms('I prefer tea', 10).map((entry) => entry.term.toLowerCase())
    expect(terms).not.toContain('ref')
  })

  it('учитывает русские формы через алиасы', () => {
    const terms = findGlossaryTerms('Функции и массивы', 10).map((entry) => entry.term)
    expect(terms).toContain('функция')
    expect(terms).toContain('массив')
  })

  it('не дублирует термины и соблюдает лимит', () => {
    const terms = findGlossaryTerms('массив массив массив функция объект строка', 2)
    expect(terms.length).toBeLessThanOrEqual(2)
    expect(new Set(terms.map((entry) => entry.term)).size).toBe(terms.length)
  })

  it('собирает словарь урока без повторов', () => {
    const terms = glossaryForTexts(['ref и reactive', 'reactive и computed', 'DOM'])
    const names = terms.map((entry) => entry.term)
    expect(names.filter((name) => name === 'reactive')).toHaveLength(1)
    expect(names).toContain('computed')
  })
})
