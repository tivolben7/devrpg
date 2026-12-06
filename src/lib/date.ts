const DAY = 24 * 60 * 60 * 1000

export function todayKey(date = new Date()): string {
  return date.toISOString().slice(0, 10)
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * DAY)
}

export function formatDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' }).format(date)
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export function relativeDay(iso: string): string {
  const target = new Date(iso)
  if (Number.isNaN(target.getTime())) return iso
  const now = new Date()
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const startOfTarget = new Date(target.getFullYear(), target.getMonth(), target.getDate())
  const diff = Math.round((startOfTarget.getTime() - startOfToday.getTime()) / DAY)
  if (diff === 0) return 'сегодня'
  if (diff === 1) return 'завтра'
  if (diff === -1) return 'вчера'
  if (diff > 0) return `через ${diff} дн.`
  return `${Math.abs(diff)} дн. назад`
}

export function isDue(iso: string | undefined): boolean {
  if (!iso) return false
  return new Date(iso).getTime() <= Date.now()
}

export function plural(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n) % 100
  const last = abs % 10
  if (abs > 10 && abs < 20) return many
  if (last === 1) return one
  if (last >= 2 && last <= 4) return few
  return many
}

/** Интервальное повторение: следующая дата по простой SM-2-подобной схеме. */
export function nextReview(
  current: { intervalDays: number; ease: number; reps: number },
  result: 'again' | 'hard' | 'good',
): { intervalDays: number; ease: number; reps: number; dueAt: string } {
  const now = new Date()
  let { intervalDays, ease, reps } = current
  if (result === 'again') {
    intervalDays = 1
    ease = Math.max(1.3, ease - 0.2)
    reps = 0
  } else if (result === 'hard') {
    intervalDays = Math.max(1, Math.round(intervalDays * 1.4))
    ease = Math.max(1.3, ease - 0.05)
    reps += 1
  } else {
    intervalDays = Math.max(2, Math.round((intervalDays || 1) * ease))
    ease = Math.min(3, ease + 0.05)
    reps += 1
  }
  return {
    intervalDays,
    ease,
    reps,
    dueAt: addDays(now, intervalDays).toISOString(),
  }
}
