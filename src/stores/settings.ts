import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { readStorage, writeStorage } from '@/lib/storage'
import { enqueue } from '@/lib/sync-queue'

type Theme = 'dark' | 'light'
export type ExplanationMode = 'standard' | 'beginner'

interface SettingsState {
  theme: Theme
  sidebarCollapsed: boolean
  lessonFontSize: 'normal' | 'large'
  motion: 'full' | 'reduced'
  explanationMode: ExplanationMode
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
    explanationMode: 'standard',
  }
}

export const useSettingsStore = defineStore('settings', () => {
  const stored = readStorage<Partial<SettingsState>>(KEY, {})
  const initial = { ...defaults(), ...stored }

  const theme = ref<Theme>(initial.theme)
  const sidebarCollapsed = ref(initial.sidebarCollapsed)
  const lessonFontSize = ref(initial.lessonFontSize)
  const motion = ref(initial.motion)
  const explanationMode = ref<ExplanationMode>(initial.explanationMode)

  const isDark = computed(() => theme.value === 'dark')
  const isBeginnerMode = computed(() => explanationMode.value === 'beginner')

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

  function setExplanationMode(mode: ExplanationMode): void {
    explanationMode.value = mode
  }

  function toggleExplanationMode(): void {
    explanationMode.value = explanationMode.value === 'standard' ? 'beginner' : 'standard'
  }

  function payload(): SettingsState {
    return {
      theme: theme.value,
      sidebarCollapsed: sidebarCollapsed.value,
      lessonFontSize: lessonFontSize.value,
      motion: motion.value,
      explanationMode: explanationMode.value,
    }
  }

  let lastRemote: string | null = null

  /** Применяет настройки с сервера, не отправляя их обратно в очередь синхронизации. */
  function applyRemote(remote: Partial<SettingsState>): void {
    if (remote.theme) theme.value = remote.theme
    if (typeof remote.sidebarCollapsed === 'boolean') sidebarCollapsed.value = remote.sidebarCollapsed
    if (remote.lessonFontSize) lessonFontSize.value = remote.lessonFontSize
    if (remote.motion) motion.value = remote.motion
    if (remote.explanationMode) explanationMode.value = remote.explanationMode
    lastRemote = JSON.stringify(payload())
  }

  applyTheme()

  watch(
    [theme, sidebarCollapsed, lessonFontSize, motion, explanationMode],
    () => {
      applyTheme()
      const current = payload()
      writeStorage(KEY, current)

      const serialized = JSON.stringify(current)
      if (lastRemote === serialized) {
        lastRemote = null
        return
      }
      enqueue('settings.update', { ...current })
    },
    { immediate: true },
  )

  return {
    theme,
    sidebarCollapsed,
    lessonFontSize,
    motion,
    explanationMode,
    isDark,
    isBeginnerMode,
    toggleTheme,
    toggleSidebar,
    setLessonFontSize,
    setExplanationMode,
    toggleExplanationMode,
    applyRemote,
  }
})
