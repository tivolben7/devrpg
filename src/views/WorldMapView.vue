<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAcademy } from '@/composables/useAcademy'
import {
  TERRITORIES,
  exercisesForTech,
  lessonsForTerritory,
  modulesForTerritory,
  skillsForTech,
} from '@/data/curriculum'
import { useProgressStore } from '@/stores/progress'
import Icon from '@/components/ui/Icon.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import ProgressRing from '@/components/ui/ProgressRing.vue'

const progress = useProgressStore()
const { currentTerritory, territoryProgress } = useAcademy()

const expanded = ref<string | null>(currentTerritory.value?.id ?? 'html')

const rows = computed(() =>
  TERRITORIES.map((territory) => {
    const stats = territoryProgress(territory.id)
    const modules = modulesForTerritory(territory.id)
    const lessons = lessonsForTerritory(territory.id)
    return {
      territory,
      ...stats,
      modules,
      lessons,
      skills: skillsForTech(territory.id),
      exercises: exercisesForTech(territory.id),
      status: stats.percent === 100 ? 'complete' : stats.done > 0 ? 'active' : 'ahead',
      nextLesson: lessons.find((lesson) => !progress.completedLessons[lesson.id]),
    }
  }),
)

const totalPercent = computed(() => progress.overallPercent)

const activeCount = computed(() => rows.value.filter((row) => row.status === 'active').length)

function toggle(id: string): void {
  expanded.value = expanded.value === id ? null : id
}

function focusTerritory(id: string): void {
  expanded.value = id
  document.getElementById(`territory-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function isDone(lessonId: string): boolean {
  return Boolean(progress.completedLessons[lessonId])
}
</script>

<template>
  <div class="space-y-6">
    <section class="panel relative overflow-hidden p-6 sm:p-8">
      <div class="pointer-events-none absolute -right-20 top-0 h-56 w-56 rounded-full bg-accent-2/15 blur-3xl" />
      <div class="relative flex flex-wrap items-center justify-between gap-6">
        <div class="max-w-2xl">
          <p class="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
            <Icon name="map" :size="14" />
            Мир разработчика
          </p>
          <h1 class="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">Карта мира</h1>
          <p class="mt-2 text-sm leading-relaxed text-ink-soft">
            Шесть территорий, от фундамента разметки до профессиональной практики.
            Каждая территория открывает новую силу — двигайся по маршруту или вернись в уже изученное.
          </p>
          <div class="mt-4 flex flex-wrap gap-2">
            <span class="chip chip-accent"><Icon name="route" :size="12" /> {{ activeCount }} территорий в работе</span>
            <span class="chip"><Icon name="book" :size="12" /> {{ progress.completedCount }} уроков завершено</span>
            <span class="chip"><Icon name="layers" :size="12" /> {{ TERRITORIES.length }} территорий</span>
          </div>
        </div>
        <ProgressRing :value="totalPercent" :size="128" :stroke="9" color="var(--accent-2)">
          <span class="font-display text-2xl font-black text-ink">{{ totalPercent }}%</span>
          <span class="text-[10px] uppercase tracking-wider text-ink-mute">путь</span>
        </ProgressRing>
      </div>

      <div class="relative mt-7 flex gap-3 overflow-x-auto pb-1 scrollbar-none">
        <button
          v-for="row in rows"
          :key="row.territory.id"
          class="group flex min-w-[150px] flex-1 items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition-all"
          :class="expanded === row.territory.id ? 'border-line-strong bg-surface-2' : 'border-line bg-surface-2/40 hover:bg-surface-2'"
          @click="focusTerritory(row.territory.id)"
        >
          <span
            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-transform group-hover:scale-105"
            :style="{
              color: row.territory.accent,
              borderColor: `color-mix(in srgb, ${row.territory.color} 35%, transparent)`,
              background: `color-mix(in srgb, ${row.territory.color} 12%, transparent)`,
            }"
          >
            <Icon :name="row.territory.icon" :size="17" />
          </span>
          <span class="min-w-0">
            <span class="block truncate text-xs font-bold text-ink">{{ row.territory.title }}</span>
            <span class="block text-[10px] text-ink-mute">{{ row.done }}/{{ row.total }} уроков</span>
            <span class="mt-1 block h-1 overflow-hidden rounded-full bg-surface-3">
              <span class="block h-full rounded-full" :style="{ width: `${row.percent}%`, background: row.territory.color }" />
            </span>
          </span>
        </button>
      </div>
    </section>

    <div class="relative">
      <div class="absolute bottom-6 left-[22px] top-6 w-px bg-gradient-to-b from-accent/40 via-line to-transparent sm:left-[30px]" />

      <div class="space-y-5">
        <section
          v-for="(row, index) in rows"
          :id="`territory-${row.territory.id}`"
          :key="row.territory.id"
          class="relative scroll-mt-24 pl-12 sm:pl-20"
        >
          <div
            class="absolute left-0 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-2xl border-2 bg-bg shadow-lg sm:h-[60px] sm:w-[60px] sm:rounded-3xl"
            :style="{
              color: row.territory.accent,
              borderColor: `color-mix(in srgb, ${row.territory.color} 45%, transparent)`,
              background: `linear-gradient(145deg, color-mix(in srgb, ${row.territory.color} 18%, var(--surface-1)), var(--surface-1))`,
              boxShadow: row.status !== 'ahead' ? `0 0 30px -8px ${row.territory.color}55` : undefined,
            }"
          >
            <Icon :name="row.territory.icon" :size="index === 0 ? 20 : 22" />
          </div>

          <div class="panel overflow-hidden">
            <button class="w-full p-5 text-left sm:p-6" @click="toggle(row.territory.id)">
              <div class="flex flex-wrap items-start justify-between gap-3">
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="text-[10px] font-bold uppercase tracking-[0.18em]" :style="{ color: row.territory.accent }">
                      Территория {{ String(index + 1).padStart(2, '0') }}
                    </span>
                    <span
                      class="rounded-full border px-2 py-0.5 text-[10px] font-semibold"
                      :class="{
                        'border-ok/30 bg-ok/10 text-ok': row.status === 'complete',
                        'border-accent/30 bg-accent/10 text-accent': row.status === 'active',
                        'border-line bg-surface-2 text-ink-mute': row.status === 'ahead',
                      }"
                    >
                      {{ row.status === 'complete' ? 'Завершено' : row.status === 'active' ? 'Изучается' : 'Впереди' }}
                    </span>
                    <span v-if="currentTerritory?.id === row.territory.id" class="rounded-full border border-accent-2/30 bg-accent-2/10 px-2 py-0.5 text-[10px] font-semibold text-accent-2">
                      Текущая цель
                    </span>
                  </div>
                  <h2 class="mt-1.5 font-display text-xl font-bold text-ink sm:text-2xl">
                    {{ row.territory.title }}
                    <span class="text-sm font-medium text-ink-soft">· {{ row.territory.subtitle }}</span>
                  </h2>
                  <p class="mt-1 max-w-2xl text-sm leading-relaxed text-ink-soft">{{ row.territory.description }}</p>
                </div>
                <div class="flex items-center gap-3">
                  <div class="hidden items-center gap-1 sm:flex" title="Сложность">
                    <span
                      v-for="dot in 5"
                      :key="dot"
                      class="h-1.5 w-1.5 rounded-full"
                      :style="{ background: dot <= row.territory.difficulty ? row.territory.accent : 'var(--surface-3)' }"
                    />
                  </div>
                  <Icon :name="expanded === row.territory.id ? 'chevron-up' : 'chevron-down'" :size="18" class="shrink-0 text-ink-mute" />
                </div>
              </div>

              <div class="mt-4 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
                <ProgressBar :value="row.percent" :height="6" :color="row.territory.color" />
                <div class="flex flex-wrap gap-2 text-[11px] text-ink-mute">
                  <span class="chip">{{ row.modules.length }} модулей</span>
                  <span class="chip">{{ row.lessons.length }} уроков</span>
                  <span class="chip">{{ row.skills.length }} навыков</span>
                  <span class="chip">{{ row.exercises.length }} практик</span>
                </div>
              </div>
            </button>

            <Transition name="expand">
              <div v-if="expanded === row.territory.id" class="border-t border-line">
                <div class="bg-surface-2/40 px-5 py-4 sm:px-6">
                  <p class="mb-3 flex items-start gap-2 text-xs italic leading-relaxed text-ink-mute">
                    <Icon name="compass" :size="14" class="mt-0.5 shrink-0" :style="{ color: row.territory.accent }" />
                    {{ row.territory.lore }}
                  </p>

                  <div class="mb-4 flex flex-wrap gap-2">
                    <RouterLink v-if="row.nextLesson" :to="`/lesson/${row.nextLesson.id}`" class="btn btn-primary !py-2 text-xs">
                      <Icon name="play" :size="13" />
                      {{ row.done > 0 ? 'Продолжить территорию' : 'Начать территорию' }}
                    </RouterLink>
                    <RouterLink v-else to="/projects" class="btn btn-ghost !py-2 text-xs">
                      <Icon name="check" :size="13" />
                      Территория завершена
                    </RouterLink>
                    <RouterLink :to="`/academy?tech=${row.territory.id}`" class="btn btn-ghost !py-2 text-xs">
                      <Icon name="book" :size="13" />
                      Все материалы
                    </RouterLink>
                  </div>

                  <div class="space-y-4">
                    <div v-for="module in row.modules" :key="module.id" class="rounded-2xl border border-line bg-surface p-3.5">
                      <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 class="font-display text-sm font-bold text-ink">{{ module.title }}</h3>
                          <p class="text-[11px] text-ink-mute">{{ module.summary }}</p>
                        </div>
                        <span class="chip">{{ module.level === 'base' ? 'База' : module.level === 'middle' ? 'Средний' : 'Продвинутый' }}</span>
                      </div>
                      <div class="space-y-1">
                        <RouterLink
                          v-for="lesson in row.lessons.filter((l) => l.moduleId === module.id)"
                          :key="lesson.id"
                          :to="`/lesson/${lesson.id}`"
                          class="group flex items-center gap-2.5 rounded-xl px-2 py-1.5 transition-colors hover:bg-surface-2"
                        >
                          <span
                            class="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border"
                            :class="isDone(lesson.id)
                              ? 'border-ok/30 bg-ok/10 text-ok'
                              : row.nextLesson?.id === lesson.id
                                ? 'border-accent/30 bg-accent/10 text-accent'
                                : 'border-line bg-surface-2 text-ink-mute'"
                          >
                            <Icon :name="isDone(lesson.id) ? 'check' : row.nextLesson?.id === lesson.id ? 'play' : 'book'" :size="11" />
                          </span>
                          <span class="min-w-0 flex-1 truncate text-xs font-medium" :class="isDone(lesson.id) ? 'text-ink-soft' : 'text-ink'">
                            {{ lesson.title }}
                          </span>
                          <span class="hidden shrink-0 items-center gap-1 text-[10px] text-ink-mute sm:flex">
                            <Icon name="clock" :size="10" /> {{ lesson.duration }} мин
                          </span>
                          <span class="shrink-0 text-[10px] font-semibold text-xp">+{{ lesson.xp }} XP</span>
                        </RouterLink>
                      </div>
                    </div>
                  </div>

                  <div v-if="row.skills.length" class="mt-4">
                    <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Навыки территории</p>
                    <div class="flex flex-wrap gap-1.5">
                      <span v-for="skill in row.skills" :key="skill.id" class="chip">{{ skill.name }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Transition>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.expand-enter-active,
.expand-leave-active {
  transition: opacity 200ms ease, transform 200ms ease;
  transform-origin: top;
}
.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
