<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useAcademy } from '@/composables/useAcademy'
import {
  LESSON_BY_ID,
  TERRITORIES,
  lessonsForModule,
  lessonsForTerritory,
  modulesForTerritory,
} from '@/data/curriculum'
import { useProgressStore } from '@/stores/progress'
import Icon from '@/components/ui/Icon.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import EmptyState from '@/components/ui/EmptyState.vue'

const route = useRoute()
const progress = useProgressStore()
const { nextLesson, moduleProgress, territoryProgress } = useAcademy()

const techFilter = ref<string>((route.query.tech as string) ?? 'all')
const query = ref('')
const statusFilter = ref<'all' | 'new' | 'in-progress' | 'completed'>('all')
const favoritesOnly = ref(false)
const expanded = ref<Record<string, boolean>>({})

watch(
  () => route.query.tech,
  (value) => {
    techFilter.value = (value as string) ?? 'all'
  },
)

const allLessonsCount = computed(() => TERRITORIES.reduce((sum, t) => sum + lessonsForTerritory(t.id).length, 0))

function matchesQuery(lessonId: string): boolean {
  const q = query.value.trim().toLowerCase()
  if (!q) return true
  const lesson = LESSON_BY_ID.get(lessonId)
  if (!lesson) return false
  return (
    lesson.title.toLowerCase().includes(q) ||
    lesson.summary.toLowerCase().includes(q) ||
    lesson.id.includes(q)
  )
}

const sections = computed(() =>
  TERRITORIES
    .filter((territory) => techFilter.value === 'all' || territory.id === techFilter.value)
    .map((territory) => {
      const modules = modulesForTerritory(territory.id)
        .map((module) => {
          const stats = moduleProgress(module.id)
          const lessons = lessonsForModule(module.id).filter((lesson) => {
            if (favoritesOnly.value && !progress.favorites.includes(lesson.id)) return false
            return matchesQuery(lesson.id)
          })
          return { module, stats, lessons }
        })
        .filter((entry) => {
          if (!entry.lessons.length) return false
          if (statusFilter.value === 'completed') return entry.stats.percent === 100
          if (statusFilter.value === 'in-progress') return entry.stats.percent > 0 && entry.stats.percent < 100
          if (statusFilter.value === 'new') return entry.stats.percent === 0
          return true
        })
      return { territory, modules, stats: territoryProgress(territory.id) }
    })
    .filter((section) => section.modules.length > 0),
)

const resultCount = computed(() => sections.value.reduce((sum, s) => sum + s.modules.reduce((m, mod) => m + mod.lessons.length, 0), 0))

function isOpen(moduleId: string): boolean {
  return expanded.value[moduleId] ?? true
}

function toggle(moduleId: string): void {
  expanded.value[moduleId] = !isOpen(moduleId)
}

function isDone(lessonId: string): boolean {
  return Boolean(progress.completedLessons[lessonId])
}
</script>

<template>
  <div class="space-y-6">
    <section class="panel relative overflow-hidden p-6 sm:p-8">
      <div class="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-accent/15 blur-3xl" />
      <div class="relative">
        <p class="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
          <Icon name="book" :size="14" />
          Библиотека знаний
        </p>
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div class="max-w-2xl">
            <h1 class="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">Академия</h1>
            <p class="mt-2 text-sm leading-relaxed text-ink-soft">
              Полная программа подготовки frontend-разработчика: от структуры документа до архитектуры приложений на Vue.
              Теория, живые примеры, квизы и практика.
            </p>
          </div>
          <RouterLink v-if="nextLesson" :to="`/lesson/${nextLesson.id}`" class="btn btn-primary">
            <Icon name="play" :size="15" />
            Продолжить обучение
          </RouterLink>
        </div>

        <div class="mt-5 flex flex-wrap items-center gap-2">
          <span class="chip chip-accent">{{ allLessonsCount }} уроков</span>
          <span class="chip">{{ progress.completedCount }} завершено</span>
          <span class="chip">{{ progress.favorites.length }} в избранном</span>
          <span class="chip">{{ Object.keys(progress.notes).length }} заметок</span>
        </div>

        <div class="mt-6 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
          <label class="relative block">
            <Icon name="search" :size="16" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-mute" />
            <input v-model="query" class="input !pl-9" placeholder="Поиск по урокам и темам…" aria-label="Поиск по академии" />
          </label>
          <select v-model="statusFilter" class="input sm:w-auto" aria-label="Статус">
            <option value="all">Все статусы</option>
            <option value="new">Не начатые</option>
            <option value="in-progress">В процессе</option>
            <option value="completed">Завершённые</option>
          </select>
          <button
            class="btn"
            :class="favoritesOnly ? 'btn-primary' : 'btn-ghost'"
            @click="favoritesOnly = !favoritesOnly"
          >
            <Icon name="bookmark" :size="15" />
            Избранное
          </button>
        </div>
      </div>
    </section>

    <div class="flex flex-wrap gap-2">
      <button
        class="rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
        :class="techFilter === 'all' ? 'border-accent/40 bg-accent/10 text-accent' : 'border-line bg-surface text-ink-soft hover:text-ink'"
        @click="techFilter = 'all'"
      >
        Все технологии
      </button>
      <button
        v-for="territory in TERRITORIES"
        :key="territory.id"
        class="flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
        :class="techFilter === territory.id ? '' : 'border-line bg-surface text-ink-soft hover:text-ink'"
        :style="techFilter === territory.id ? { borderColor: `color-mix(in srgb, ${territory.color} 45%, transparent)`, background: `color-mix(in srgb, ${territory.color} 12%, transparent)`, color: territory.accent } : undefined"
        @click="techFilter = territory.id"
      >
        <Icon :name="territory.icon" :size="12" />
        {{ territory.title }}
      </button>
    </div>

    <p class="text-xs text-ink-mute">Найдено материалов: {{ resultCount }}</p>

    <div v-if="sections.length" class="space-y-8">
      <section v-for="section in sections" :key="section.territory.id">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span
              class="flex h-9 w-9 items-center justify-center rounded-xl border"
              :style="{
                color: section.territory.accent,
                borderColor: `color-mix(in srgb, ${section.territory.color} 30%, transparent)`,
                background: `color-mix(in srgb, ${section.territory.color} 10%, transparent)`,
              }"
            >
              <Icon :name="section.territory.icon" :size="17" />
            </span>
            <div>
              <h2 class="font-display text-lg font-bold text-ink">{{ section.territory.title }}</h2>
              <p class="text-[11px] text-ink-mute">{{ section.territory.subtitle }}</p>
            </div>
          </div>
          <div class="flex min-w-[180px] items-center gap-3">
            <ProgressBar :value="section.stats.percent" :height="5" :color="section.territory.color" class="flex-1" />
            <span class="font-mono text-[10px] text-ink-mute">{{ section.stats.done }}/{{ section.stats.total }}</span>
          </div>
        </div>

        <div class="space-y-3">
          <article v-for="entry in section.modules" :key="entry.module.id" class="panel overflow-hidden">
            <button class="flex w-full flex-wrap items-center justify-between gap-3 p-4 text-left" @click="toggle(entry.module.id)">
              <div class="min-w-0">
                <div class="flex items-center gap-2">
                  <h3 class="font-display text-sm font-bold text-ink">{{ entry.module.title }}</h3>
                  <span class="chip">{{ entry.module.level === 'base' ? 'База' : entry.module.level === 'middle' ? 'Средний' : 'Продвинутый' }}</span>
                </div>
                <p class="mt-0.5 text-[11px] text-ink-mute">{{ entry.module.summary }}</p>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-24">
                  <ProgressBar :value="entry.stats.percent" :height="4" :color="section.territory.color" />
                </div>
                <span class="font-mono text-[10px] text-ink-mute">{{ entry.stats.done }}/{{ entry.stats.total }}</span>
                <Icon :name="isOpen(entry.module.id) ? 'chevron-up' : 'chevron-down'" :size="16" class="text-ink-mute" />
              </div>
            </button>

            <div v-if="isOpen(entry.module.id)" class="border-t border-line bg-surface-2/30">
              <RouterLink
                v-for="lesson in entry.lessons"
                :key="lesson.id"
                :to="`/lesson/${lesson.id}`"
                class="group flex items-center gap-3 border-b border-line/60 px-4 py-2.5 last:border-b-0 transition-colors hover:bg-surface-2"
              >
                <span
                  class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border"
                  :class="isDone(lesson.id)
                    ? 'border-ok/30 bg-ok/10 text-ok'
                    : nextLesson?.id === lesson.id
                      ? 'border-accent/30 bg-accent/10 text-accent'
                      : 'border-line bg-surface text-ink-mute'"
                >
                  <Icon :name="isDone(lesson.id) ? 'check' : nextLesson?.id === lesson.id ? 'play' : 'book'" :size="12" />
                </span>
                <div class="min-w-0 flex-1">
                  <p class="truncate text-xs font-semibold" :class="isDone(lesson.id) ? 'text-ink-soft' : 'text-ink'">{{ lesson.title }}</p>
                  <p class="truncate text-[10px] text-ink-mute">{{ lesson.summary }}</p>
                </div>
                <span class="hidden items-center gap-1 text-[10px] text-ink-mute sm:flex"><Icon name="clock" :size="10" /> {{ lesson.duration }} мин</span>
                <span class="shrink-0 text-[10px] font-semibold text-xp">+{{ lesson.xp }} XP</span>
                <button
                  class="-m-1 shrink-0 rounded-md p-2 transition-colors"
                  :class="progress.favorites.includes(lesson.id) ? 'text-warn' : 'text-ink-mute hover:text-warn'"
                  :aria-label="progress.favorites.includes(lesson.id) ? 'Убрать из избранного' : 'В избранное'"
                  @click.prevent.stop="progress.toggleFavorite(lesson.id)"
                >
                  <Icon name="bookmark" :size="13" />
                </button>
                <Icon name="chevron-right" :size="13" class="shrink-0 text-ink-mute transition-transform group-hover:translate-x-0.5" />
              </RouterLink>
            </div>
          </article>
        </div>
      </section>
    </div>

    <EmptyState
      v-else
      icon="search"
      title="Ничего не найдено"
      description="Попробуй изменить запрос, сбросить фильтры или выбрать другую технологию."
    >
      <button class="btn btn-ghost" @click="query = ''; statusFilter = 'all'; favoritesOnly = false; techFilter = 'all'">
        Сбросить фильтры
      </button>
    </EmptyState>
  </div>
</template>
