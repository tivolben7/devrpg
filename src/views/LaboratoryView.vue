<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { EXERCISES, EXERCISE_BY_ID, TERRITORIES, TERRITORY_BY_ID } from '@/data/curriculum'
import { useProgressStore } from '@/stores/progress'
import Icon from '@/components/ui/Icon.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import ExerciseWorkspace from '@/components/lab/ExerciseWorkspace.vue'
import PlaygroundPanel from '@/components/lab/PlaygroundPanel.vue'

const route = useRoute()
const router = useRouter()
const progress = useProgressStore()

const tab = ref<'tasks' | 'playground'>(route.query.playground ? 'playground' : 'tasks')
const techFilter = ref<string>('all')
const difficulty = ref<string>('all')
const query = ref('')
const selectedId = ref<string>(
  String(route.query.task ?? '') || EXERCISES[0]?.id || '',
)

watch(
  () => route.query.task,
  (value) => {
    if (typeof value === 'string' && EXERCISE_BY_ID.has(value)) {
      selectedId.value = value
      tab.value = 'tasks'
    }
  },
)

const solvedIds = computed(
  () => new Set(progress.exerciseAttempts.filter((attempt) => attempt.passed).map((attempt) => attempt.exerciseId)),
)

const filtered = computed(() =>
  EXERCISES.filter((exercise) => {
    if (techFilter.value !== 'all' && exercise.tech !== techFilter.value) return false
    if (difficulty.value !== 'all' && exercise.difficulty !== Number(difficulty.value)) return false
    const q = query.value.trim().toLowerCase()
    if (!q) return true
    return (
      exercise.title.toLowerCase().includes(q) ||
      exercise.summary.toLowerCase().includes(q) ||
      exercise.requirements.some((requirement) => requirement.toLowerCase().includes(q))
    )
  }),
)

const selected = computed(() => EXERCISE_BY_ID.get(selectedId.value))

const stats = computed(() => ({
  total: EXERCISES.length,
  solved: solvedIds.value.size,
  attempts: progress.exerciseAttempts.length,
}))

function select(id: string): void {
  selectedId.value = id
  tab.value = 'tasks'
  void router.replace({ query: { ...route.query, task: id } })
}

function pickNextUnsolved(): void {
  const next = EXERCISES.find((exercise) => !solvedIds.value.has(exercise.id))
  if (next) select(next.id)
}

function isSolved(id: string): boolean {
  return solvedIds.value.has(id)
}

function techName(id: string): string {
  return TERRITORY_BY_ID.get(id as never)?.title ?? id
}
</script>

<template>
  <div class="space-y-6">
    <section class="panel relative overflow-hidden p-6 sm:p-8">
      <div class="pointer-events-none absolute -right-16 top-0 h-52 w-52 rounded-full bg-accent-3/15 blur-3xl" />
      <div class="relative flex flex-wrap items-end justify-between gap-5">
        <div class="max-w-2xl">
          <p class="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-accent-3">
            <Icon name="flask" :size="14" />
            Практическая лаборатория
          </p>
          <h1 class="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">Лаборатория</h1>
          <p class="mt-2 text-sm leading-relaxed text-ink-soft">
            Реальные задачи фронтенд-разработки: пиши код, запускай в изолированной песочнице и получай
            объективную проверку по тестам. Подсказки не раскрывают решение.
          </p>
          <div class="mt-4 flex flex-wrap gap-2">
            <span class="chip chip-accent">{{ stats.solved }} / {{ stats.total }} заданий решено</span>
            <span class="chip">{{ stats.attempts }} попыток</span>
            <span class="chip">{{ EXERCISES.length }} упражнений</span>
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <button class="btn btn-ghost" @click="pickNextUnsolved">
            <Icon name="target" :size="15" />
            Следующее нерешённое
          </button>
          <button
            class="btn"
            :class="tab === 'playground' ? 'btn-primary' : 'btn-ghost'"
            @click="tab = tab === 'playground' ? 'tasks' : 'playground'"
          >
            <Icon name="terminal" :size="15" />
            Песочница
          </button>
        </div>
      </div>
    </section>

    <div v-if="tab === 'tasks'" class="space-y-4">
      <div class="panel p-3">
        <div class="flex flex-wrap items-center gap-2">
          <label class="relative min-w-[180px] flex-1">
            <Icon name="search" :size="14" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-mute" />
            <input v-model="query" class="input !py-2 !pl-8 !text-xs" placeholder="Поиск задания…" aria-label="Поиск задания" />
          </label>
          <select v-model="difficulty" class="input !w-auto !py-2 !text-xs" aria-label="Сложность">
            <option value="all">Любая сложность</option>
            <option v-for="level in 5" :key="level" :value="String(level)">Сложность {{ level }}</option>
          </select>
          <div class="flex flex-wrap gap-1.5">
            <button
              class="rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition-colors"
              :class="techFilter === 'all' ? 'border-accent/40 bg-accent/10 text-accent' : 'border-line text-ink-mute hover:text-ink'"
              @click="techFilter = 'all'"
            >
              Все
            </button>
            <button
              v-for="territory in TERRITORIES"
              :key="territory.id"
              class="flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition-colors"
              :class="techFilter === territory.id ? '' : 'border-line text-ink-mute hover:text-ink'"
              :style="techFilter === territory.id ? { borderColor: `color-mix(in srgb, ${territory.color} 45%, transparent)`, background: `color-mix(in srgb, ${territory.color} 12%, transparent)`, color: territory.accent } : undefined"
              @click="techFilter = territory.id"
            >
              <Icon :name="territory.icon" :size="10" />
              {{ territory.title }}
            </button>
          </div>
        </div>
      </div>

      <div class="grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
        <div class="panel p-2.5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
          <p class="px-2 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">
            Задания · {{ filtered.length }}
          </p>
          <div class="space-y-1.5">
            <button
              v-for="exercise in filtered"
              :key="exercise.id"
              class="w-full rounded-xl border px-3 py-2.5 text-left transition-colors"
              :class="selectedId === exercise.id
                ? 'border-accent/40 bg-accent/10'
                : 'border-line bg-surface-2 hover:border-line-strong'"
              @click="select(exercise.id)"
            >
              <div class="flex items-start justify-between gap-2">
                <p class="text-xs font-semibold leading-snug text-ink">{{ exercise.title }}</p>
                <span
                  v-if="isSolved(exercise.id)"
                  class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-ok/15 text-ok"
                  title="Решено"
                >
                  <Icon name="check" :size="9" />
                </span>
              </div>
              <p class="mt-0.5 line-clamp-2 text-[10.5px] leading-relaxed text-ink-mute">{{ exercise.summary }}</p>
              <div class="mt-1.5 flex items-center gap-1.5">
                <span class="text-[9px] font-bold uppercase tracking-wider" :style="{ color: TERRITORY_BY_ID.get(exercise.tech)?.accent }">
                  {{ techName(exercise.tech) }}
                </span>
                <span class="flex items-center gap-0.5">
                  <span
                    v-for="dot in 5"
                    :key="dot"
                    class="h-1 w-1 rounded-full"
                    :style="{ background: dot <= exercise.difficulty ? 'var(--ink-mute)' : 'var(--surface-3)' }"
                  />
                </span>
                <span class="ml-auto text-[9px] font-semibold text-xp">+{{ exercise.xp }} XP</span>
              </div>
            </button>
            <p v-if="!filtered.length" class="px-2 py-6 text-center text-[11px] text-ink-mute">
              Нет заданий под эти фильтры.
            </p>
          </div>
        </div>

        <div class="min-w-0">
          <ExerciseWorkspace v-if="selected" :key="selected.id" :exercise="selected" />
          <EmptyState
            v-else
            icon="flask"
            title="Выбери задание"
            description="Слева собраны практические задачи по всем территориям. Начни с той, что ближе к текущему уроку."
          />
        </div>
      </div>
    </div>

    <PlaygroundPanel v-else />
  </div>
</template>
