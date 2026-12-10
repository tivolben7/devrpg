<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Icon from '@/components/ui/Icon.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import { useSettingsStore } from '@/stores/settings'
import { useProgressStore } from '@/stores/progress'
import { useAuthStore } from '@/stores/auth'

const props = defineProps<{ mobileOpen: boolean }>()
const emit = defineEmits<{ close: [] }>()

const settings = useSettingsStore()
const progress = useProgressStore()
const auth = useAuthStore()
const route = useRoute()

interface NavItem {
  to: string
  label: string
  icon: string
  badge?: number
}

interface NavGroup {
  title: string
  items: NavItem[]
}

const groups = computed<NavGroup[]>(() => [
  {
    title: 'Мир',
    items: [
      { to: '/', label: 'Дашборд', icon: 'home' },
      { to: '/map', label: 'Карта мира', icon: 'map' },
      { to: '/skills', label: 'Дерево навыков', icon: 'network' },
    ],
  },
  {
    title: 'Обучение',
    items: [
      { to: '/academy', label: 'Академия', icon: 'book' },
      { to: '/laboratory', label: 'Лаборатория', icon: 'flask' },
      { to: '/projects', label: 'Проекты', icon: 'folder' },
    ],
  },
  {
    title: 'Развитие',
    items: [
      {
        to: '/profile',
        label: 'Профиль',
        icon: 'user',
        badge: progress.dueReviews.length || undefined,
      },
      ...(auth.isAdmin ? [{ to: '/admin', label: 'Админ-панель', icon: 'shield' }] : []),
    ],
  },
])

const collapsed = computed(() => settings.sidebarCollapsed && !props.mobileOpen)

function isActive(to: string): boolean {
  if (to === '/') return route.path === '/'
  return route.path.startsWith(to)
}

function onNavigate(): void {
  if (props.mobileOpen) emit('close')
}
</script>

<template>
  <aside
    class="fixed inset-y-0 left-0 z-40 flex shrink-0 flex-col border-r border-line bg-surface transition-[width,transform] duration-300 lg:static lg:translate-x-0"
    :class="mobileOpen ? 'translate-x-0' : '-translate-x-full'"
    :style="{ width: collapsed ? '78px' : '264px' }"
  >
    <div class="flex h-16 items-center gap-3 px-4">
      <RouterLink to="/" class="flex min-w-0 items-center gap-3" @click="onNavigate">
        <span
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-2 font-display text-sm font-black text-[var(--accent-contrast)] shadow-lg"
        >
          ФД
        </span>
        <span v-if="!collapsed" class="min-w-0">
          <span class="block truncate font-display text-[13px] font-bold leading-tight text-ink">фронтенд</span>
          <span class="block text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">для долбоебов</span>
        </span>
      </RouterLink>
      <button
        v-if="mobileOpen"
        class="btn btn-ghost ml-auto !p-2 lg:hidden"
        aria-label="Закрыть навигацию"
        @click="emit('close')"
      >
        <Icon name="x" :size="18" />
      </button>
    </div>

    <nav class="flex-1 space-y-6 overflow-y-auto px-3 py-4 scrollbar-none">
      <div v-for="group in groups" :key="group.title">
        <p
          v-if="!collapsed"
          class="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-ink-mute"
        >
          {{ group.title }}
        </p>
        <div v-else class="mx-auto mb-2 h-px w-6 bg-line" />
        <ul class="space-y-1">
          <li v-for="item in group.items" :key="item.to">
            <RouterLink
              :to="item.to"
              :title="collapsed ? item.label : undefined"
              class="group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors"
              :class="[
                isActive(item.to)
                  ? 'bg-accent/10 text-ink'
                  : 'text-ink-soft hover:bg-surface-2 hover:text-ink',
                collapsed ? 'justify-center' : '',
              ]"
              @click="onNavigate"
            >
              <span
                v-if="isActive(item.to)"
                class="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r-full bg-accent"
              />
              <Icon
                :name="item.icon"
                :size="19"
                :class="isActive(item.to) ? 'text-accent' : 'text-ink-mute group-hover:text-ink-soft'"
              />
              <template v-if="!collapsed">
                <span class="truncate">{{ item.label }}</span>
                <span
                  v-if="item.badge"
                  class="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-danger/15 px-1.5 text-[10px] font-bold text-danger"
                >
                  {{ item.badge }}
                </span>
              </template>
              <span
                v-else-if="item.badge"
                class="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-danger"
              />
            </RouterLink>
          </li>
        </ul>
      </div>
    </nav>

    <div class="border-t border-line p-3">
      <RouterLink
        to="/profile"
        class="block rounded-2xl border border-line bg-surface-2 p-3 transition-colors hover:border-accent/40"
        @click="onNavigate"
      >
        <div v-if="!collapsed" class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-xp/15 text-xp">
              <Icon name="spark" :size="15" />
            </span>
            <div>
              <p class="text-[10px] font-semibold uppercase tracking-wider text-ink-mute">Уровень</p>
              <p class="font-display text-sm font-bold leading-none text-ink">{{ progress.levelInfo.level }}</p>
            </div>
          </div>
          <span class="flex items-center gap-1 text-[11px] font-semibold text-warn">
            <Icon name="flame" :size="13" />
            {{ progress.activeStreak }}
          </span>
        </div>
        <div v-else class="flex flex-col items-center gap-1">
          <span class="font-display text-sm font-bold text-ink">{{ progress.levelInfo.level }}</span>
          <Icon name="spark" :size="14" class="text-xp" />
        </div>
        <ProgressBar
          v-if="!collapsed"
          class="mt-2.5"
          :value="progress.levelInfo.percent"
          :height="5"
          color="var(--xp)"
        />
        <p v-if="!collapsed" class="mt-1.5 text-[10px] text-ink-mute">
          {{ progress.levelInfo.current }} / {{ progress.levelInfo.needed }} XP до следующего уровня
        </p>
      </RouterLink>
    </div>
  </aside>
</template>
