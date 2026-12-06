export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function writeStorage(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Хранилище может быть недоступно (приватный режим, квота). Приложение продолжает работать.
  }
}

export function removeStorage(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch {
    // ignore
  }
}

export function uid(prefix = ''): string {
  const random = Math.random().toString(36).slice(2, 9)
  return `${prefix}${prefix ? '-' : ''}${Date.now().toString(36)}-${random}`
}
