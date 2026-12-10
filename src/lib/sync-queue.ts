import { readStorage, uid, writeStorage } from './storage'

export type SyncOperationType =
  | 'lesson.complete'
  | 'quiz.submit'
  | 'exercise.hint'
  | 'exercise.submit'
  | 'project.stage'
  | 'project.notes'
  | 'review.answer'
  | 'note.save'
  | 'favorite.toggle'
  | 'lesson.position'
  | 'onboarding.diagnostic'
  | 'onboarding.complete'
  | 'settings.update'
  | 'profile.update'
  | 'progress.reset'

export interface QueuedOperation {
  clientId: string
  type: SyncOperationType
  payload: Record<string, unknown>
  userId?: number
  createdAt: string
}

const KEY = 'dra.sync.queue.v1'
let enabled = false
let currentUserId: number | null = null
const listeners = new Set<() => void>()

/** Очередь принадлежит конкретному пользователю: чужие операции не отправляются. */
export function setSyncUser(userId: number | null): void {
  currentUserId = userId
}

export function onEnqueue(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function notify(): void {
  for (const listener of listeners) listener()
}

/** Синхронизация включается только после входа: гость работает локально. */
export function setSyncEnabled(value: boolean): void {
  enabled = value
}

export function isSyncEnabled(): boolean {
  return enabled
}

export function readQueue(): QueuedOperation[] {
  return readStorage<QueuedOperation[]>(KEY, [])
}

function writeQueue(queue: QueuedOperation[]): void {
  writeStorage(KEY, queue)
}

export function enqueue(type: SyncOperationType, payload: Record<string, unknown>): void {
  if (!enabled) return
  const queue = readQueue()
  queue.push({
    clientId: uid('op'),
    type,
    payload,
    userId: currentUserId ?? undefined,
    createdAt: new Date().toISOString(),
  })
  writeQueue(queue)
  notify()
}

/**
 * Для часто меняющегося состояния (позиция чтения): заменяем прошлую операцию
 * того же типа и ключа, чтобы очередь не росла на каждом скролле.
 */
export function enqueueLatest(
  type: SyncOperationType,
  payload: Record<string, unknown>,
  dedupeKey: string,
): void {
  if (!enabled) return
  const queue = readQueue()
  const index = queue.findIndex((op) => op.type === type && op.payload[dedupeKey] === payload[dedupeKey])
  if (index >= 0) {
    queue[index] = { ...queue[index], payload, createdAt: new Date().toISOString() }
  } else {
    queue.push({ clientId: uid('op'), type, payload, userId: currentUserId ?? undefined, createdAt: new Date().toISOString() })
  }
  writeQueue(queue)
  notify()
}

/** Убирает операции, оставшиеся от другой сессии/пользователя. */
export function dropForeignOperations(userId: number): void {
  writeQueue(readQueue().filter((op) => op.userId === undefined || op.userId === userId))
}

export function removeOperations(clientIds: string[]): void {
  if (!clientIds.length) return
  const remove = new Set(clientIds)
  writeQueue(readQueue().filter((op) => !remove.has(op.clientId)))
}

export function clearQueue(): void {
  writeQueue([])
}
