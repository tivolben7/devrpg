import { GLOSSARY, type GlossaryEntry } from '@/data/glossary'

function normalize(value: string): string {
  return value.toLowerCase().replace(/ё/g, 'е')
}

function isWordChar(char: string): boolean {
  return /[a-zа-я0-9_]/i.test(char)
}

/** Ищет термин как отдельное слово, а не часть другого слова («ref» не внутри «prefer»). */
function containsWord(haystack: string, needle: string): boolean {
  let from = 0
  while (from <= haystack.length) {
    const index = haystack.indexOf(needle, from)
    if (index === -1) return false
    const before = haystack[index - 1] ?? ' '
    const after = haystack[index + needle.length] ?? ' '
    if (!isWordChar(before) && !isWordChar(after)) return true
    from = index + 1
  }
  return false
}

const ORDERED = [...GLOSSARY].sort((a, b) => {
  const longest = (entry: GlossaryEntry) =>
    Math.max(entry.term.length, ...(entry.aliases ?? []).map((alias) => alias.length))
  return longest(b) - longest(a)
})

/** Возвращает до `limit` терминов словаря, которые встречаются в тексте. */
export function findGlossaryTerms(text: string, limit = 5): GlossaryEntry[] {
  if (!text) return []
  const haystack = normalize(text)
  const found: GlossaryEntry[] = []

  for (const entry of ORDERED) {
    if (found.length >= limit) break
    const variants = [entry.term, ...(entry.aliases ?? [])]
    if (variants.some((variant) => normalize(variant).length > 1 && containsWord(haystack, normalize(variant)))) {
      found.push(entry)
    }
  }

  return found
}

/** Словарь конкретного урока: все встреченные термины без повторов. */
export function glossaryForTexts(texts: string[], limit = 24): GlossaryEntry[] {
  const found = new Map<string, GlossaryEntry>()
  for (const text of texts) {
    for (const entry of findGlossaryTerms(text, 12)) {
      found.set(entry.term, entry)
      if (found.size >= limit) return [...found.values()]
    }
  }
  return [...found.values()]
}
