import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { api, ApiError } from '@/lib/api'
import { clearQueue, dropForeignOperations, enqueue, onEnqueue, readQueue, removeOperations, setSyncEnabled, setSyncUser } from '@/lib/sync-queue'
import { readStorage, writeStorage } from '@/lib/storage'
import { useAuthStore } from './auth'
import { useProgressStore, type ServerSnapshot } from './progress'
import { useSettingsStore } from './settings'

interface SyncPushResponse {
  applied: string[]
  results: Record<string, unknown>
  errors: { client_id: string; message: string }[]
  progress: ServerSnapshot
}

export type SyncStatus = 'idle' | 'offline' | 'syncing' | 'synced' | 'error'

const LAST_SYNC_KEY = 'dra.sync.last'
const BACKUP_KEY = 'dra.progress.backup.v1'

export const useSyncStore = defineStore('sync', () => {
  const auth = useAuthStore()
  const progress = useProgressStore()
  const settings = useSettingsStore()

  const status = ref<SyncStatus>('idle')
  const pending = ref(readQueue().length)
  const lastSyncAt = ref<string | null>(readStorage<string | null>(LAST_SYNC_KEY, null))
  const errorMessage = ref('')

  let flushing = false
  let timer: number | undefined

  const statusLabel = computed(() => {
    switch (status.value) {
      case 'syncing':
        return 'Синхронизация…'
      case 'synced':
        return 'Прогресс сохранён'
      case 'offline':
        return pending.value ? `Офлайн · ${pending.value} в очереди` : 'Офлайн'
      case 'error':
        return 'Ошибка синхронизации'
      default:
        return pending.value ? `${pending.value} операций ждут` : 'Готово'
    }
  })

  function refreshPending(): void {
    pending.value = readQueue().length
  }

  function schedule(delay = 900): void {
    window.clearTimeout(timer)
    timer = window.setTimeout(() => void flush(), delay)
  }

  onEnqueue(() => {
    refreshPending()
    schedule()
  })

  function applySnapshot(snapshot: ServerSnapshot): void {
    progress.hydrateFromServer(snapshot)
    if (snapshot.settings) settings.applyRemote(snapshot.settings)
  }

  /** Отправляет очередь на сервер. Повторный вызов безопасен: client_id идемпотентен. */
  async function flush(): Promise<void> {
    if (flushing || !auth.isAuthenticated) return
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      status.value = 'offline'
      return
    }
    const queue = readQueue()
    if (!queue.length) {
      status.value = 'synced'
      return
    }

    flushing = true
    status.value = 'syncing'
    try {
      const chunk = queue.slice(0, 50)
      const response = await api<SyncPushResponse>('/sync/push', {
        method: 'POST',
        body: {
          operations: chunk.map((op) => ({ client_id: op.clientId, type: op.type, payload: op.payload })),
        },
      })
      removeOperations(response.applied)
      // Невалидные операции снимаем с очереди, иначе она застрянет навсегда.
      removeOperations(response.errors.map((item) => item.client_id))
      applySnapshot(response.progress)
      lastSyncAt.value = new Date().toISOString()
      writeStorage(LAST_SYNC_KEY, lastSyncAt.value)
      errorMessage.value = ''
      refreshPending()
      if (readQueue().length) schedule(150)
      else status.value = 'synced'
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        status.value = 'error'
        errorMessage.value = 'Сессия истекла, войди снова.'
        await auth.bootstrap()
      } else {
        status.value = 'offline'
        errorMessage.value = error instanceof Error ? error.message : 'Не удалось синхронизировать.'
      }
    } finally {
      flushing = false
    }
  }

  /** Вызывается после входа: миграция локального прогресса и первичная синхронизация. */
  async function afterLogin(): Promise<void> {
    setSyncEnabled(true)
    if (auth.user) {
      setSyncUser(auth.user.id)
      dropForeignOperations(auth.user.id)
      refreshPending()
    }
    // Сначала применяем очередь (например, отложенный сброс), потом читаем сервер.
    if (readQueue().length) await flush()
    try {
      const server = await api<ServerSnapshot>('/progress')
      const serverEmpty =
        server.xp === 0 &&
        !Object.keys(server.completedLessons ?? {}).length &&
        !(server.history ?? []).length &&
        !(server.exerciseAttempts ?? []).length

      if (serverEmpty && progress.hasLocalActivity()) {
        const local = progress.exportPersisted()
        const response = await api<{ result: { imported: boolean }; progress: ServerSnapshot }>('/progress/import', {
          method: 'POST',
          body: { payload: local },
        })
        applySnapshot(response.progress)
      } else {
        // Ничего не теряем: локальная копия остаётся в резервном ключе.
        writeStorage(BACKUP_KEY, progress.exportPersisted())
        applySnapshot(server)
      }
      status.value = 'synced'
      refreshPending()
      await flush()
    } catch (error) {
      status.value = 'error'
      errorMessage.value = error instanceof Error ? error.message : 'Не удалось загрузить прогресс.'
    }
  }

  async function pull(): Promise<void> {
    if (!auth.isAuthenticated) return
    const snapshot = await api<ServerSnapshot>('/sync/pull')
    applySnapshot(snapshot)
    status.value = 'synced'
  }

  /**
   * Полный сброс: очищает очередь, локальный кеш и серверный прогресс.
   * Без серверной части прогресс возвращался бы после перезагрузки страницы.
   */
  async function resetEverything(): Promise<{ ok: boolean; message: string }> {
    window.clearTimeout(timer)
    clearQueue()
    refreshPending()
    progress.resetProgress()

    if (!auth.isAuthenticated) {
      return { ok: true, message: 'Локальный прогресс сброшен.' }
    }

    try {
      const snapshot = await api<ServerSnapshot>('/progress', { method: 'DELETE' })
      applySnapshot(snapshot)
      return { ok: true, message: 'Прогресс сброшен на сервере и на всех устройствах.' }
    } catch {
      enqueue('progress.reset', {})
      return { ok: false, message: 'Нет связи с сервером: сброс применится при следующей синхронизации.' }
    }
  }

  function afterLogout(): void {
    setSyncEnabled(false)
    setSyncUser(null)
    window.clearTimeout(timer)
    clearQueue()
    refreshPending()
    status.value = 'idle'
  }

  function onOnline(): void {
    status.value = 'idle'
    void flush()
  }

  function onOffline(): void {
    status.value = 'offline'
  }

  function restoreBackupIfServerLost(): boolean {
    const backup = readStorage<Record<string, unknown> | null>(BACKUP_KEY, null)
    if (!backup) return false
    if (!progress.hasLocalActivity()) {
      progress.hydrateFromServer(backup as unknown as ServerSnapshot)
      return true
    }
    return false
  }

  return {
    status,
    statusLabel,
    pending,
    lastSyncAt,
    errorMessage,
    flush,
    afterLogin,
    afterLogout,
    pull,
    resetEverything,
    schedule,
    refreshPending,
    onOnline,
    onOffline,
    restoreBackupIfServerLost,
  }
})
