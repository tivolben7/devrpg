import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { readStorage, writeStorage } from '@/lib/storage'
import { enqueue } from '@/lib/sync-queue'

type Theme = 'dark' | 'light'

interface SettingsState {
  theme: Theme
  sidebarCollapsed: boolean
  lessonFontSize: 'normal' | 'large'
  motion: 'full' | 'reduced'
}

const KEY = 'dra.settings.v1'

function defaults(): SettingsState {
  const prefersLight =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: light)').matches
  return {
    theme: prefersLight ? 'light' : 'dark',
    sidebarCollapsed: false,
    lessonFontSize: 'normal',
    motion: 'full',
  }
}

export const useSettingsStore = defineStore('settings', () => {
  const stored = readStorage<Partial<SettingsState>>(KEY, {})
  const initial = { ...defaults(), ...stored }

  const theme = ref<Theme>(initial.theme)
  const sidebarCollapsed = ref(initial.sidebarCollapsed)
  const lessonFontSize = ref(initial.lessonFontSize)
  const motion = ref(initial.motion)

  const isDark = computed(() => theme.value === 'dark')

  function applyTheme(): void {
    if (typeof document === 'undefined') return
    document.documentElement.dataset.theme = theme.value
  }

  function toggleTheme(): void {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  function toggleSidebar(): void {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  function setLessonFontSize(size: 'normal' | 'large'): void {
    lessonFontSize.value = size
  }

  let lastRemote: string | null = null

  /** Применяет настройки с сервера, не отправляя их обратно в очередь синхронизации. */
  function applyRemote(remote: SettingsState): void {
    theme.value = remote.theme
    sidebarCollapsed.value = remote.sidebarCollapsed
    lessonFontSize.value = remote.lessonFontSize
    motion.value = remote.motion
    lastRemote = JSON.stringify({
      theme: theme.value,
      sidebarCollapsed: sidebarCollapsed.value,
      lessonFontSize: lessonFontSize.value,
      motion: motion.value,
    })
  }

  applyTheme()

  watch(
    [theme, sidebarCollapsed, lessonFontSize, motion],
    () => {
      applyTheme()
      writeStorage(KEY, {
        theme: theme.value,
        sidebarCollapsed: sidebarCollapsed.value,
        lessonFontSize: lessonFontSize.value,
        motion: motion.value,
      } satisfies SettingsState)

      const current = JSON.stringify({
        theme: theme.value,
        sidebarCollapsed: sidebarCollapsed.value,
        lessonFontSize: lessonFontSize.value,
        motion: motion.value,
      })
      if (lastRemote === current) {
        lastRemote = null
        return
      }
      enqueue('settings.update', {
        theme: theme.value,
        sidebarCollapsed: sidebarCollapsed.value,
        lessonFontSize: lessonFontSize.value,
        motion: motion.value,
      })
    },
    { immediate: true },
  )

  return {
    theme,
    sidebarCollapsed,
    lessonFontSize,
    motion,
    isDark,
    toggleTheme,
    toggleSidebar,
    setLessonFontSize,
    applyRemote,
  }
})
