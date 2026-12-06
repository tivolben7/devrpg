<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import Icon from '@/components/ui/Icon.vue'
import SearchPalette from './SearchPalette.vue'
import { useSettingsStore } from '@/stores/settings'
import { useProgressStore } from '@/stores/progress'
import { useAuthStore } from '@/stores/auth'
import { useSyncStore } from '@/stores/sync'

const emit = defineEmits<{ 'toggle-mobile': [] }>()

const settings = useSettingsStore()
const progress = useProgressStore()
const auth = useAuthStore()
const sync = useSyncStore()
const route = useRoute()

const searchOpen = ref(false)

const section = computed(() => (route.meta.section as string | undefined) ?? 'Мир')
const title = computed(() => (route.meta.title as string | undefined) ?? 'Developer RPG Academy')

function onKeydown(event: KeyboardEvent): void {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    searchOpen.value = !searchOpen.value
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <header
    class="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-bg/75 px-4 backdrop-blur-xl sm:px-6"
  >
    <button class="btn btn-ghost !p-2 lg:hidden" aria-label="Открыть навигацию" @click="emit('toggle-mobile')">
      <Icon name="menu" :size="19" />
    </button>
    <button
      class="btn btn-ghost hidden !p-2 lg:inline-flex"
      :aria-label="settings.sidebarCollapsed ? 'Развернуть панель' : 'Свернуть панель'"
      @click="settings.toggleSidebar()"
    >
      <Icon :name="settings.sidebarCollapsed ? 'chevron-right' : 'chevron-left'" :size="18" />
    </button>

    <div class="hidden min-w-0 sm:block">
      <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">{{ section }}</p>
      <p class="truncate font-display text-sm font-semibold text-ink">{{ title }}</p>
    </div>

    <button
      class="ml-auto flex h-9 min-w-0 items-center gap-2 rounded-xl border border-line bg-surface-2 px-3 text-xs text-ink-mute transition-colors hover:border-line-strong hover:text-ink-soft sm:w-56"
      aria-label="Открыть поиск"
      @click="searchOpen = true"
    >
      <Icon name="search" :size="15" />
      <span class="hidden truncate sm:inline">Поиск по академии…</span>
      <span class="kbd ml-auto hidden sm:inline-flex">Ctrl K</span>
    </button>

    <div class="flex items-center gap-1.5">
      <span
        class="hidden items-center gap-1.5 rounded-xl border border-warn/20 bg-warn/10 px-2.5 py-1.5 text-xs font-semibold text-warn sm:flex"
        title="Серия дней обучения"
      >
        <Icon name="flame" :size="14" />
        {{ progress.activeStreak }}
      </span>
      <RouterLink
        to="/profile"
        class="flex items-center gap-1.5 rounded-xl border border-xp/25 bg-xp/10 px-2.5 py-1.5 text-xs font-semibold text-xp"
        title="Уровень и опыт"
      >
        <Icon name="spark" :size="14" />
        {{ progress.levelInfo.level }}
        <span class="hidden text-[10px] font-medium text-xp/70 md:inline">{{ progress.xp }} XP</span>
      </RouterLink>
      <span
        v-if="auth.isAuthenticated"
        class="hidden items-center gap-1.5 rounded-xl border border-line bg-surface-2 px-2.5 py-1.5 text-[10px] font-medium text-ink-mute sm:flex"
        :title="sync.statusLabel"
      >
        <Icon
          :name="sync.status === 'syncing' ? 'refresh' : sync.status === 'offline' ? 'warning' : 'check'"
          :size="11"
          :class="sync.status === 'syncing' ? 'animate-spin' : sync.status === 'offline' ? 'text-warn' : 'text-ok'"
        />
        <span class="hidden lg:inline">{{ sync.statusLabel }}</span>
      </span>
      <RouterLink
        v-if="auth.isGuest"
        to="/login"
        class="flex items-center gap-1.5 rounded-xl border border-accent/30 bg-accent/10 px-2.5 py-1.5 text-xs font-semibold text-accent"
        title="Войти и синхронизировать прогресс"
      >
        <Icon name="user" :size="14" />
        <span class="hidden sm:inline">Войти</span>
      </RouterLink>
      <button
        class="btn btn-ghost !p-2"
        :aria-label="settings.isDark ? 'Включить светлую тему' : 'Включить тёмную тему'"
        @click="settings.toggleTheme()"
      >
        <Icon :name="settings.isDark ? 'sun' : 'moon'" :size="17" />
      </button>
      <RouterLink
        :to="auth.isAuthenticated ? '/profile' : '/login'"
        class="ml-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent-2 to-accent text-[11px] font-black text-white"
        :aria-label="auth.isAuthenticated ? 'Профиль разработчика' : 'Войти в аккаунт'"
      >
        {{ auth.user ? auth.user.name.slice(0, 2).toUpperCase() : 'DR' }}
      </RouterLink>
    </div>
  </header>

  <SearchPalette :open="searchOpen" @close="searchOpen = false" />
</template>
