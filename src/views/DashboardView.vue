<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAcademy } from '@/composables/useAcademy'
import { ACHIEVEMENTS } from '@/data/achievements'
import { PROJECTS } from '@/data/projects'
import { EXERCISE_BY_ID, MODULES, SKILLS, TERRITORIES } from '@/data/curriculum'
import { useProgressStore } from '@/stores/progress'
import { formatDateTime, relativeDay } from '@/lib/date'
import Icon from '@/components/ui/Icon.vue'
import ProgressRing from '@/components/ui/ProgressRing.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import StatCard from '@/components/ui/StatCard.vue'
import TerritoryBadge from '@/components/ui/TerritoryBadge.vue'
import ReviewQueue from '@/components/academy/ReviewQueue.vue'
import DiagnosticFlow from '@/components/academy/DiagnosticFlow.vue'
import { GOALS } from '@/data/diagnostics'

const progress = useProgressStore()
const diagnosticOpen = ref(false)
const diagnosticFlow = ref<InstanceType<typeof DiagnosticFlow> | null>(null)
const goalLabel = computed(() => GOALS.find((goal) => goal.id === progress.onboarding.goal)?.label)

function openDiagnostic(): void {
  diagnosticOpen.value = true
  diagnosticFlow.value?.open()
}
const {
  nextLesson,
  currentTerritory,
  currentModule,
  recommendations,
  todayActivity,
  territoryProgress,
} = useAcademy()

const overallPercent = computed(() => progress.overallPercent)
const territoryRows = computed(() =>
  TERRITORIES.map((territory) => ({ territory, ...territoryProgress(territory.id) })),
)
const masteredSkills = computed(() => Object.values(progress.skills).filter((s) => s.level >= 2).length)
const recentAchievements = computed(() =>
  [...progress.achievements]
    .reverse()
    .slice(0, 3)
    .map((id) => ACHIEVEMENTS.find((achievement) => achievement.id === id))
    .filter((achievement) => Boolean(achievement)),
)
const activeProjects = computed(() => {
  const started = PROJECTS.filter((project) => progress.projects[project.id])
  const pool = started.length ? started : PROJECTS.slice(0, 2)
  return pool
    .filter((project) => {
      const state = progress.projects[project.id]
      return !state || state.completedStages.length < project.stages.length
    })
    .slice(0, 2)
})
const recentPractice = computed(() =>
  [...progress.exerciseAttempts].reverse().slice(0, 3).map((attempt) => ({
    attempt,
    exercise: EXERCISE_BY_ID.get(attempt.exerciseId),
  })),
)
const recentHistory = computed(() => progress.history.slice(0, 6))
const dailyGoals = computed(() => [
  { label: 'Пройти урок', done: todayActivity.value.lessons > 0, icon: 'book' },
  { label: 'Решить упражнение', done: todayActivity.value.exercises > 0, icon: 'flask' },
  { label: 'Повторить тему', done: todayActivity.value.reviews > 0, icon: 'refresh' },
])
const totalModules = computed(() => MODULES.length)
</script>

<template>
  <div class="space-y-6">
    <section class="panel relative overflow-hidden p-6 sm:p-8">
      <div class="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
      <div class="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-accent-2/10 blur-3xl" />
      <div class="relative grid items-center gap-8 lg:grid-cols-[1.5fr_auto]">
        <div class="min-w-0">
          <div class="mb-3 flex flex-wrap items-center gap-2">
            <span class="chip chip-accent">
              <Icon name="compass" :size="12" />
              Текущая специализация
            </span>
            <span v-if="currentTerritory" class="chip">
              <Icon :name="currentTerritory.icon" :size="12" />
              {{ currentTerritory.title }}
            </span>
            <span v-if="goalLabel" class="chip">
              <Icon name="target" :size="12" />
              {{ goalLabel }}
            </span>
          </div>
          <h1 class="font-display text-3xl font-black leading-tight tracking-tight text-ink sm:text-4xl">
            Frontend Developer
            <span class="block text-lg font-semibold text-ink-soft sm:text-xl">
              HTML · CSS · JavaScript · Vue 3 · Tailwind CSS
            </span>
          </h1>
          <p class="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
            Ты строишь путь от фундамента веба до уверенной разработки приложений.
            <template v-if="currentModule"> Сейчас в фокусе: <strong class="text-ink">{{ currentModule.title }}</strong>.</template>
          </p>

          <div class="mt-5 flex flex-wrap gap-2">
            <span class="chip">
              <Icon name="layers" :size="12" />
              {{ territoryRows.filter((row) => row.done > 0).length }} / {{ TERRITORIES.length }} территорий
            </span>
            <span class="chip">
              <Icon name="book" :size="12" />
              {{ progress.completedCount }} / {{ progress.totalLessons }} уроков
            </span>
            <span class="chip">
              <Icon name="network" :size="12" />
              {{ masteredSkills }} / {{ SKILLS.length }} навыков
            </span>
            <span class="chip">
              <Icon name="folder" :size="12" />
              {{ totalModules }} модулей
            </span>
          </div>

          <div class="mt-6 flex flex-wrap gap-2.5">
            <RouterLink v-if="nextLesson" :to="`/lesson/${nextLesson.id}`" class="btn btn-primary max-w-full whitespace-normal text-left leading-snug">
              <Icon name="play" :size="15" class="shrink-0" />
              Продолжить: {{ nextLesson.title }}
            </RouterLink>
            <RouterLink v-else to="/projects" class="btn btn-primary">
              <Icon name="folder" :size="15" />
              Перейти к проектам
            </RouterLink>
            <RouterLink to="/map" class="btn btn-ghost">
              <Icon name="map" :size="15" />
              Карта мира
            </RouterLink>
          </div>
        </div>

        <div class="flex items-center justify-center gap-6">
          <ProgressRing :value="overallPercent" :size="148" :stroke="10" color="var(--accent)">
            <span class="font-display text-3xl font-black text-ink">{{ overallPercent }}%</span>
            <span class="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-mute">программа</span>
          </ProgressRing>
          <div class="hidden space-y-3 sm:block">
            <div class="rounded-xl border border-line bg-surface-2 px-3 py-2">
              <p class="text-[10px] uppercase tracking-wider text-ink-mute">Уровень</p>
              <p class="font-display text-xl font-bold text-ink">{{ progress.levelInfo.level }}</p>
            </div>
            <div class="rounded-xl border border-line bg-surface-2 px-3 py-2">
              <p class="text-[10px] uppercase tracking-wider text-ink-mute">XP</p>
              <p class="font-display text-xl font-bold text-xp">{{ progress.xp }}</p>
            </div>
            <div class="rounded-xl border border-line bg-surface-2 px-3 py-2">
              <p class="text-[10px] uppercase tracking-wider text-ink-mute">Серия</p>
              <p class="font-display text-xl font-bold text-warn">{{ progress.activeStreak }} дн.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="relative mt-6 rounded-2xl border border-line bg-surface-2/60 p-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <p class="text-xs font-semibold uppercase tracking-wider text-ink-mute">Цели на сегодня</p>
          <span class="text-[11px] text-ink-mute">+{{ todayActivity.xp }} XP сегодня</span>
        </div>
        <div class="mt-3 grid gap-2 sm:grid-cols-3">
          <div
            v-for="goal in dailyGoals"
            :key="goal.label"
            class="flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors"
            :class="goal.done ? 'border-ok/30 bg-ok/10 text-ok' : 'border-line bg-surface text-ink-soft'"
          >
            <Icon :name="goal.done ? 'check' : goal.icon" :size="14" />
            {{ goal.label }}
          </div>
        </div>
      </div>
    </section>

    <section
      v-if="!progress.onboarding.completed"
      class="panel flex flex-wrap items-center justify-between gap-4 border-accent/25 bg-accent/5 p-4 sm:p-5"
    >
      <div class="flex items-center gap-3">
        <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
          <Icon name="compass" :size="19" />
        </span>
        <div>
          <p class="text-sm font-semibold text-ink">Настрой программу под себя</p>
          <p class="text-xs text-ink-soft">Входная диагностика HTML, CSS и JavaScript сократит повторение уже знакомых тем.</p>
        </div>
      </div>
      <button class="btn btn-primary" @click="openDiagnostic">
        <Icon name="play" :size="14" />
        Пройти диагностику
      </button>
    </section>

    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatCard icon="spark" label="Уровень" :value="progress.levelInfo.level" :hint="`${progress.levelInfo.current} / ${progress.levelInfo.needed} XP до следующего`" accent="var(--xp)" />
      <StatCard icon="book" label="Уроки" :value="`${progress.completedCount} / ${progress.totalLessons}`" hint="Пройдено в программе" />
      <StatCard icon="flask" label="Практика" :value="progress.exerciseAttempts.filter((a) => a.passed).length" hint="Успешных решений" accent="var(--accent-3)" />
      <StatCard icon="trophy" label="Достижения" :value="progress.achievements.length" :hint="`${ACHIEVEMENTS.length} всего в академии`" accent="var(--warn)" />
    </div>

    <div class="grid gap-6 xl:grid-cols-[1.65fr_1fr]">
      <div class="min-w-0 space-y-6">
        <section class="panel p-5 sm:p-6">
          <div class="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 class="font-display text-base font-bold text-ink">Активный модуль</h2>
              <p class="text-xs text-ink-mute">Твой ближайший учебный шаг</p>
            </div>
            <RouterLink to="/academy" class="btn btn-ghost !px-3 !py-1.5 text-xs">Вся академия</RouterLink>
          </div>

          <div v-if="nextLesson && currentModule" class="rounded-2xl border border-line bg-surface-2 p-4 sm:p-5">
            <div class="flex flex-wrap items-center gap-2">
              <TerritoryBadge :territory-id="nextLesson.territoryId" />
              <span class="chip">{{ currentModule.level === 'base' ? 'База' : currentModule.level === 'middle' ? 'Средний' : 'Продвинутый' }}</span>
              <span class="chip"><Icon name="clock" :size="11" /> {{ nextLesson.duration }} мин</span>
              <span class="chip"><Icon name="spark" :size="11" /> {{ nextLesson.xp }} XP</span>
            </div>
            <h3 class="mt-3 font-display text-lg font-bold text-ink">{{ nextLesson.title }}</h3>
            <p class="mt-1 text-sm leading-relaxed text-ink-soft">{{ nextLesson.summary }}</p>
            <div class="mt-4 flex flex-wrap gap-2">
              <RouterLink :to="`/lesson/${nextLesson.id}`" class="btn btn-primary !py-2 text-xs">
                <Icon name="play" :size="13" />
                Начать урок
              </RouterLink>
              <RouterLink v-if="currentTerritory" to="/map" class="btn btn-ghost !py-2 text-xs">
                <Icon :name="currentTerritory.icon" :size="13" />
                {{ currentTerritory.title }} на карте
              </RouterLink>
            </div>
          </div>
          <div v-else class="rounded-2xl border border-dashed border-line p-6 text-center text-sm text-ink-soft">
            Все уроки завершены. Тебя ждут проекты и повторение.
          </div>
        </section>

        <section class="panel p-5 sm:p-6">
          <div class="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 class="font-display text-base font-bold text-ink">Путь по территориям</h2>
              <p class="text-xs text-ink-mute">Прогресс по направлениям</p>
            </div>
            <RouterLink to="/map" class="btn btn-ghost !px-3 !py-1.5 text-xs">
              <Icon name="map" :size="13" />
              Карта
            </RouterLink>
          </div>
          <div class="space-y-3.5">
            <div v-for="row in territoryRows" :key="row.territory.id" class="group">
              <div class="mb-1.5 flex items-center justify-between gap-2 text-xs">
                <span class="flex items-center gap-1.5 font-semibold text-ink-soft">
                  <span class="flex h-5 w-5 items-center justify-center rounded-md" :style="{ color: row.territory.accent, background: `color-mix(in srgb, ${row.territory.color} 12%, transparent)` }">
                    <Icon :name="row.territory.icon" :size="11" />
                  </span>
                  {{ row.territory.title }}
                </span>
                <span class="font-mono text-[10px] text-ink-mute">{{ row.done }}/{{ row.total }}</span>
              </div>
              <ProgressBar :value="row.percent" :height="5" :color="row.territory.color" />
            </div>
          </div>
        </section>

        <section class="panel p-5 sm:p-6">
          <div class="mb-4 flex items-center justify-between">
            <div>
              <h2 class="font-display text-base font-bold text-ink">Последняя практика</h2>
              <p class="text-xs text-ink-mute">Результаты решений в лаборатории</p>
            </div>
            <RouterLink to="/laboratory" class="btn btn-ghost !px-3 !py-1.5 text-xs">Лаборатория</RouterLink>
          </div>
          <div v-if="recentPractice.length" class="space-y-2">
            <div
              v-for="item in recentPractice"
              :key="item.attempt.id"
              class="flex items-center gap-3 rounded-xl border border-line bg-surface-2 px-3 py-2.5"
            >
              <span
                class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                :class="item.attempt.passed ? 'bg-ok/10 text-ok' : 'bg-danger/10 text-danger'"
              >
                <Icon :name="item.attempt.passed ? 'check' : 'x'" :size="14" />
              </span>
              <div class="min-w-0 flex-1">
                <p class="truncate text-xs font-semibold text-ink">{{ item.exercise?.title ?? item.attempt.exerciseId }}</p>
                <p class="text-[10px] text-ink-mute">
                  {{ item.attempt.passed ? 'Пройдено' : 'Не пройдено' }} · попытка {{ item.attempt.attempts }} · подсказок {{ item.attempt.hintsUsed }}
                </p>
              </div>
              <span class="text-[10px] text-ink-mute">{{ relativeDay(item.attempt.at) }}</span>
            </div>
          </div>
          <p v-else class="rounded-xl border border-dashed border-line p-4 text-center text-xs text-ink-soft">
            Здесь появятся результаты твоих решений.
          </p>
        </section>
      </div>

      <div class="min-w-0 space-y-6">
        <section class="panel p-5">
          <div class="mb-3 flex items-center gap-2.5">
            <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Icon name="compass" :size="16" />
            </span>
            <div>
              <h2 class="font-display text-sm font-bold text-ink">Рекомендации системы</h2>
              <p class="text-[11px] text-ink-mute">На основе твоих результатов</p>
            </div>
          </div>
          <div class="space-y-2">
            <RouterLink
              v-for="rec in recommendations"
              :key="rec.id"
              :to="rec.to"
              class="group flex items-start gap-3 rounded-xl border border-line bg-surface-2 p-3 transition-colors hover:border-accent/40"
            >
              <span
                class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                :class="{
                  'bg-accent/10 text-accent': rec.tone === 'accent',
                  'bg-warn/10 text-warn': rec.tone === 'warn',
                  'bg-ok/10 text-ok': rec.tone === 'ok',
                  'bg-accent-2/10 text-accent-2': rec.tone === 'accent2',
                }"
              >
                <Icon :name="rec.icon" :size="14" />
              </span>
              <span class="min-w-0">
                <span class="block text-xs font-semibold text-ink">{{ rec.title }}</span>
                <span class="mt-0.5 block text-[11px] leading-relaxed text-ink-soft">{{ rec.body }}</span>
              </span>
              <Icon name="chevron-right" :size="13" class="ml-auto mt-1 shrink-0 text-ink-mute transition-transform group-hover:translate-x-0.5" />
            </RouterLink>
          </div>
        </section>

        <ReviewQueue :limit="2" />

        <section class="panel p-5">
          <div class="mb-3 flex items-center justify-between">
            <h2 class="font-display text-sm font-bold text-ink">Достижения</h2>
            <RouterLink to="/profile" class="inline-flex min-h-7 min-w-7 items-center justify-center rounded-md p-1 text-[11px] font-semibold text-accent hover:bg-accent/10">Все</RouterLink>
          </div>
          <div v-if="recentAchievements.length" class="space-y-2">
            <div
              v-for="achievement in recentAchievements"
              :key="achievement!.id"
              class="flex items-center gap-3 rounded-xl border border-line bg-surface-2 px-3 py-2"
            >
              <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-warn/10 text-warn">
                <Icon :name="achievement!.icon" :size="15" />
              </span>
              <div class="min-w-0">
                <p class="truncate text-xs font-semibold text-ink">{{ achievement!.title }}</p>
                <p class="truncate text-[10px] text-ink-mute">{{ achievement!.description }}</p>
              </div>
            </div>
          </div>
          <p v-else class="rounded-xl border border-dashed border-line p-4 text-center text-xs text-ink-soft">
            Первое достижение ждёт тебя на первом уроке.
          </p>
        </section>

        <section class="panel p-5">
          <div class="mb-3 flex items-center justify-between">
            <h2 class="font-display text-sm font-bold text-ink">Активные проекты</h2>
            <RouterLink to="/projects" class="inline-flex min-h-7 min-w-7 items-center justify-center rounded-md p-1 text-[11px] font-semibold text-accent hover:bg-accent/10">Все</RouterLink>
          </div>
          <div class="space-y-2">
            <RouterLink
              v-for="project in activeProjects"
              :key="project.id"
              :to="`/projects/${project.id}`"
              class="block rounded-xl border border-line bg-surface-2 p-3 transition-colors hover:border-accent/40"
            >
              <div class="flex items-center justify-between gap-2">
                <p class="truncate text-xs font-semibold text-ink">{{ project.title }}</p>
                <span class="text-[10px] font-mono text-ink-mute">
                  {{ progress.projects[project.id]?.completedStages.length ?? 0 }}/{{ project.stages.length }}
                </span>
              </div>
              <div class="mt-2">
                <ProgressBar
                  :value="((progress.projects[project.id]?.completedStages.length ?? 0) / project.stages.length) * 100"
                  :height="4"
                  color="var(--accent-2)"
                />
              </div>
            </RouterLink>
          </div>
        </section>

        <section class="panel p-5">
          <h2 class="mb-3 font-display text-sm font-bold text-ink">История</h2>          <div v-if="recentHistory.length" class="space-y-3">
            <div v-for="entry in recentHistory" :key="entry.id" class="flex gap-2.5">
              <span class="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <div class="min-w-0 flex-1">
                <p class="truncate text-[11px] font-medium text-ink">{{ entry.title }}</p>
                <p class="text-[10px] text-ink-mute">
                  {{ entry.detail }} · {{ formatDateTime(entry.at) }}
                  <span v-if="entry.xp" class="text-xp">+{{ entry.xp }} XP</span>
                </p>
              </div>
            </div>
          </div>
          <p v-else class="text-xs text-ink-soft">История начнётся с первого урока.</p>
        </section>
      </div>
    </div>

    <DiagnosticFlow
      ref="diagnosticFlow"
      :open="diagnosticOpen"
      first-run
      @close="diagnosticOpen = false"
    />
  </div>
</template>
