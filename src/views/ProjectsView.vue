<script setup lang="ts">
import { computed } from 'vue'
import { PROJECTS } from '@/data/projects'
import { useProgressStore } from '@/stores/progress'
import Icon from '@/components/ui/Icon.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import TerritoryBadge from '@/components/ui/TerritoryBadge.vue'

const progress = useProgressStore()

const rows = computed(() =>
  PROJECTS.map((project) => {
    const state = progress.projects[project.id]
    const done = state?.completedStages.length ?? 0
    return {
      project,
      done,
      percent: Math.round((done / project.stages.length) * 100),
      active: Boolean(state) && done < project.stages.length,
    }
  }),
)

const totalStages = computed(() => PROJECTS.reduce((sum, project) => sum + project.stages.length, 0))
const completedStages = computed(() =>
  Object.values(progress.projects).reduce((sum, state) => sum + state.completedStages.length, 0),
)
const activeProject = computed(() => rows.value.find((row) => row.active) ?? rows.value[0])
</script>

<template>
  <div class="space-y-6">
    <section class="panel relative overflow-hidden p-6 sm:p-8">
      <div class="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent-2/15 blur-3xl" />
      <div class="relative flex flex-wrap items-end justify-between gap-5">
        <div class="max-w-2xl">
          <p class="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-accent-2">
            <Icon name="folder" :size="14" />
            Учебные проекты
          </p>
          <h1 class="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">Проекты</h1>
          <p class="mt-2 text-sm leading-relaxed text-ink-soft">
            Пять проектов, которые растут вместе с тобой: от интерактивного каталога на чистом JS
            до полноценного приложения с авторизацией, API и тестированием.
          </p>
          <div class="mt-4 flex flex-wrap gap-2">
            <span class="chip chip-accent">{{ completedStages }} / {{ totalStages }} этапов завершено</span>
            <span class="chip">{{ PROJECTS.length }} проекта</span>
            <span class="chip">{{ rows.filter((row) => row.done > 0).length }} в работе</span>
          </div>
        </div>
        <RouterLink v-if="activeProject" :to="`/projects/${activeProject.project.id}`" class="btn btn-primary">
          <Icon name="play" :size="15" />
          Продолжить проект
        </RouterLink>
      </div>
    </section>

    <div class="grid gap-4 md:grid-cols-2">
      <RouterLink
        v-for="row in rows"
        :key="row.project.id"
        :to="`/projects/${row.project.id}`"
        class="panel panel-interactive group flex flex-col p-5"
      >
        <div class="flex flex-wrap items-center gap-1.5">
          <TerritoryBadge
            v-for="tech in row.project.tech.slice(0, 3)"
            :key="tech"
            :territory-id="tech"
            small
          />
          <span v-if="row.project.final" class="chip" style="color: var(--accent-2); border-color: color-mix(in srgb, var(--accent-2) 35%, transparent); background: color-mix(in srgb, var(--accent-2) 10%, transparent)">
            <Icon name="trophy" :size="10" />
            Финальный
          </span>
          <span class="ml-auto flex items-center gap-0.5" title="Сложность">
            <span
              v-for="dot in 5"
              :key="dot"
              class="h-1.5 w-1.5 rounded-full"
              :style="{ background: dot <= row.project.difficulty ? 'var(--accent-2)' : 'var(--surface-3)' }"
            />
          </span>
        </div>

        <h2 class="mt-3 font-display text-lg font-bold text-ink transition-colors group-hover:text-accent-2">
          {{ row.project.title }}
        </h2>
        <p class="mt-1 line-clamp-2 flex-1 text-[13px] leading-relaxed text-ink-soft">{{ row.project.summary }}</p>

        <div class="mt-4">
          <div class="mb-1.5 flex items-center justify-between text-[10px] text-ink-mute">
            <span>{{ row.done }} / {{ row.project.stages.length }} этапов</span>
            <span class="font-mono">{{ row.percent }}%</span>
          </div>
          <ProgressBar :value="row.percent" :height="5" color="var(--accent-2)" />
        </div>

        <div class="mt-3 flex items-center justify-between text-[11px] text-ink-mute">
          <span class="flex items-center gap-1"><Icon name="clock" :size="11" /> {{ row.project.stages.length }} этапов</span>
          <span class="font-semibold text-xp">+{{ row.project.xp }} XP</span>
          <span class="flex items-center gap-1 font-medium text-accent-2">
            Открыть
            <Icon name="arrow-right" :size="11" class="transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </RouterLink>
    </div>
  </div>
</template>
