<script setup lang="ts">
import { computed, ref } from 'vue'
import { MASTERY_LEVELS, masteryInfo } from '@/lib/levels'
import { formatDate } from '@/lib/date'
import {
  SKILLS,
  SKILL_BY_ID,
  TERRITORIES,
  TERRITORY_BY_ID,
  lessonsForSkill,
  skillsForTech,
} from '@/data/curriculum'
import { useProgressStore } from '@/stores/progress'
import Icon from '@/components/ui/Icon.vue'
import MasteryBadge from '@/components/ui/MasteryBadge.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'

const progress = useProgressStore()
const filter = ref<string>('all')
const selectedId = ref<string | null>(null)

const SOURCE_LABELS: Record<string, string> = {
  lesson: 'Урок',
  quiz: 'Квиз',
  exercise: 'Практика',
  project: 'Проект',
  diagnostic: 'Диагностика',
  review: 'Повторение',
}

function levelOf(skillId: string): number {
  return progress.skills[skillId]?.level ?? 0
}

const tierCache = new Map<string, number>()
function tierOf(skillId: string, seen = new Set<string>()): number {
  if (tierCache.has(skillId)) return tierCache.get(skillId)!
  if (seen.has(skillId)) return 0
  seen.add(skillId)
  const skill = SKILL_BY_ID.get(skillId)
  if (!skill || skill.dependsOn.length === 0) {
    tierCache.set(skillId, 0)
    return 0
  }
  const tier = 1 + Math.max(...skill.dependsOn.map((dep) => tierOf(dep, seen)))
  tierCache.set(skillId, tier)
  return tier
}

const sections = computed(() => {
  const territories = filter.value === 'all' ? TERRITORIES : TERRITORIES.filter((t) => t.id === filter.value)
  return territories
    .map((territory) => {
      const skills = [...skillsForTech(territory.id)].sort(
        (a, b) => tierOf(a.id) - tierOf(b.id) || a.name.localeCompare(b.name),
      )
      return { territory, skills }
    })
    .filter((section) => section.skills.length > 0)
})

const totals = computed(() => {
  const levels = SKILLS.map((skill) => levelOf(skill.id))
  return {
    total: SKILLS.length,
    learning: levels.filter((l) => l === 1).length,
    helped: levels.filter((l) => l === 2).length,
    independent: levels.filter((l) => l === 3).length,
    confident: levels.filter((l) => l === 4).length,
    untouched: levels.filter((l) => l === 0).length,
  }
})

const masteredPercent = computed(() =>
  totals.value.total ? Math.round(((totals.value.helped + totals.value.independent + totals.value.confident) / totals.value.total) * 100) : 0,
)

const selected = computed(() => (selectedId.value ? SKILL_BY_ID.get(selectedId.value) : undefined))
const selectedLevel = computed(() => (selectedId.value ? levelOf(selectedId.value) : 0))
const selectedTerritory = computed(() =>
  selected.value ? TERRITORY_BY_ID.get(selected.value.tech) : undefined,
)
const selectedRecord = computed(() => (selectedId.value ? progress.skills[selectedId.value] : undefined))
const selectedLessons = computed(() => (selectedId.value ? lessonsForSkill(selectedId.value) : []))
const selectedDeps = computed(() =>
  (selected.value?.dependsOn ?? []).map((id) => ({
    skill: SKILL_BY_ID.get(id),
    level: levelOf(id),
  })),
)

const recommendation = computed(() => {
  if (!selected.value) return ''
  switch (selectedLevel.value) {
    case 0:
      return 'Начни с первого связанного урока, затем закрепи навык практикой.'
    case 1:
      return 'Материал изучен. Реши упражнение или пройди квиз без ошибок, чтобы подтвердить понимание.'
    case 2:
      return 'Навык освоен с помощью. Попробуй применить его самостоятельно, без подсказок.'
    case 3:
      return 'Навык подтверждён самостоятельно. Повтори тему через несколько дней, чтобы закрепить.'
    default:
      return 'Уверенное применение. Поддерживай навык реальными проектами и повторением.'
  }
})

function dependencyNames(skillId: string): string[] {
  return (SKILL_BY_ID.get(skillId)?.dependsOn ?? [])
    .map((id) => SKILL_BY_ID.get(id)?.name)
    .filter((name): name is string => Boolean(name))
}

function isBlocked(skillId: string): boolean {
  const deps = SKILL_BY_ID.get(skillId)?.dependsOn ?? []
  return deps.some((id) => levelOf(id) < 2)
}

function openSkill(skillId: string): void {
  selectedId.value = skillId
}

function close(): void {
  selectedId.value = null
}
</script>

<template>
  <div class="space-y-6">
    <section class="panel relative overflow-hidden p-6 sm:p-8">
      <div class="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-accent/15 blur-3xl" />
      <div class="relative flex flex-wrap items-start justify-between gap-6">
        <div class="max-w-2xl">
          <p class="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
            <Icon name="network" :size="14" />
            Компетенции разработчика
          </p>
          <h1 class="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">Дерево навыков</h1>
          <p class="mt-2 text-sm leading-relaxed text-ink-soft">
            Навыки связаны зависимостями: сложные темы опираются на фундамент.
            Уровень подтверждается реальными результатами — квизами, практикой и повторениями.
          </p>
          <div class="mt-4 flex flex-wrap gap-2">
            <span class="chip chip-accent">{{ masteredPercent }}% подтверждено</span>
            <span class="chip">{{ totals.learning }} изучается</span>
            <span class="chip">{{ totals.helped + totals.independent + totals.confident }} освоено</span>
            <span class="chip">{{ totals.untouched }} впереди</span>
          </div>
        </div>
        <div class="w-full max-w-xs space-y-2 rounded-2xl border border-line bg-surface-2/60 p-4">
          <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Уровни освоения</p>
          <div v-for="level in MASTERY_LEVELS" :key="level.level" class="flex items-center justify-between gap-2 text-[11px]">
            <span class="flex items-center gap-1.5" :style="{ color: level.color }">
              <span class="h-1.5 w-1.5 rounded-full" :style="{ background: level.color }" />
              {{ level.title }}
            </span>
            <span class="font-mono text-[10px] text-ink-mute">
              {{ level.level === 0 ? totals.untouched : level.level === 1 ? totals.learning : level.level === 2 ? totals.helped : level.level === 3 ? totals.independent : totals.confident }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <div class="flex flex-wrap gap-2">
      <button
        class="rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
        :class="filter === 'all' ? 'border-accent/40 bg-accent/10 text-accent' : 'border-line bg-surface text-ink-soft hover:text-ink'"
        @click="filter = 'all'"
      >
        Все территории
      </button>
      <button
        v-for="territory in TERRITORIES"
        :key="territory.id"
        class="flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
        :class="filter === territory.id ? 'text-ink' : 'border-line bg-surface text-ink-soft hover:text-ink'"
        :style="filter === territory.id ? { borderColor: `color-mix(in srgb, ${territory.color} 45%, transparent)`, background: `color-mix(in srgb, ${territory.color} 12%, transparent)`, color: territory.accent } : undefined"
        @click="filter = territory.id"
      >
        <Icon :name="territory.icon" :size="12" />
        {{ territory.title }}
      </button>
    </div>

    <div class="space-y-6">
      <section v-for="section in sections" :key="section.territory.id">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <span
              class="flex h-8 w-8 items-center justify-center rounded-xl border"
              :style="{
                color: section.territory.accent,
                borderColor: `color-mix(in srgb, ${section.territory.color} 30%, transparent)`,
                background: `color-mix(in srgb, ${section.territory.color} 10%, transparent)`,
              }"
            >
              <Icon :name="section.territory.icon" :size="15" />
            </span>
            <div>
              <h2 class="font-display text-base font-bold text-ink">{{ section.territory.title }}</h2>
              <p class="text-[11px] text-ink-mute">{{ section.territory.subtitle }}</p>
            </div>
          </div>
          <span class="chip">{{ section.skills.filter((s) => levelOf(s.id) >= 2).length }} / {{ section.skills.length }} освоено</span>
        </div>

        <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <button
            v-for="skill in section.skills"
            :key="skill.id"
            class="panel panel-interactive group relative flex flex-col p-4 text-left"
            @click="openSkill(skill.id)"
          >
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2">
                <span
                  class="flex h-7 w-7 items-center justify-center rounded-lg"
                  :style="{
                    color: masteryInfo(levelOf(skill.id) as 0).color,
                    background: `color-mix(in srgb, ${masteryInfo(levelOf(skill.id) as 0).color} 12%, transparent)`,
                  }"
                >
                  <Icon :name="levelOf(skill.id) >= 2 ? 'check' : isBlocked(skill.id) ? 'lock' : 'spark'" :size="14" />
                </span>
                <div>
                  <p class="text-sm font-semibold leading-tight text-ink">{{ skill.name }}</p>
                  <p class="text-[10px] uppercase tracking-wider text-ink-mute">Уровень {{ tierOf(skill.id) + 1 }}</p>
                </div>
              </div>
              <MasteryBadge :level="(levelOf(skill.id) as 0)" compact />
            </div>
            <p class="mt-2.5 line-clamp-2 text-[11px] leading-relaxed text-ink-soft">{{ skill.description }}</p>
            <div class="mt-3 flex flex-wrap items-center gap-1.5">
              <span
                v-for="dep in dependencyNames(skill.id).slice(0, 2)"
                :key="dep"
                class="rounded-md border border-line bg-surface-2 px-1.5 py-0.5 text-[9px] text-ink-mute"
              >
                {{ dep }}
              </span>
              <span v-if="!skill.dependsOn.length" class="rounded-md border border-line bg-surface-2 px-1.5 py-0.5 text-[9px] text-ink-mute">База</span>
            </div>
            <div class="mt-3">
              <ProgressBar :value="(levelOf(skill.id) / 4) * 100" :height="4" :color="masteryInfo(levelOf(skill.id) as 0).color" />
            </div>
          </button>
        </div>
      </section>
    </div>

    <BaseModal :open="Boolean(selected)" :title="selected?.name" :subtitle="selected?.description" max-width="640px" @close="close">
      <div v-if="selected" class="space-y-5">
        <div class="flex flex-wrap items-center gap-2">
          <span
            v-if="selectedTerritory"
            class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold"
            :style="{
              color: selectedTerritory.accent,
              borderColor: `color-mix(in srgb, ${selectedTerritory.color} 35%, transparent)`,
              background: `color-mix(in srgb, ${selectedTerritory.color} 10%, transparent)`,
            }"
          >
            <Icon :name="selectedTerritory.icon" :size="12" />
            {{ selectedTerritory.title }}
          </span>
          <MasteryBadge :level="(selectedLevel as 0)" />
          <span v-if="selectedRecord" class="chip">Обновлено {{ formatDate(selectedRecord.updatedAt) }}</span>
        </div>

        <div class="rounded-2xl border border-line bg-surface-2 p-4">
          <div class="flex items-center justify-between gap-3">
            <p class="text-xs font-bold uppercase tracking-wider text-ink-mute">Освоение</p>
            <span class="text-xs font-semibold" :style="{ color: masteryInfo(selectedLevel as 0).color }">{{ masteryInfo(selectedLevel as 0).title }}</span>
          </div>
          <div class="mt-3 grid grid-cols-5 gap-1.5">
            <span
              v-for="level in MASTERY_LEVELS"
              :key="level.level"
              class="h-2 rounded-full"
              :style="{ background: level.level <= selectedLevel ? level.color : 'var(--surface-3)' }"
            />
          </div>
          <p class="mt-3 text-xs leading-relaxed text-ink-soft">{{ recommendation }}</p>
        </div>

        <div v-if="selectedDeps.length">
          <p class="mb-2 text-xs font-bold uppercase tracking-wider text-ink-mute">Зависимости</p>
          <div class="space-y-1.5">
            <div v-for="dep in selectedDeps" :key="dep.skill?.id" class="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface-2 px-3 py-2">
              <span class="text-xs font-medium text-ink">{{ dep.skill?.name }}</span>
              <span class="flex items-center gap-2">
                <MasteryBadge :level="(dep.level as 0)" compact />
                <Icon :name="dep.level >= 2 ? 'check' : 'lock'" :size="13" :class="dep.level >= 2 ? 'text-ok' : 'text-ink-mute'" />
              </span>
            </div>
          </div>
        </div>

        <div>
          <p class="mb-2 text-xs font-bold uppercase tracking-wider text-ink-mute">Связанные уроки</p>
          <div class="space-y-1.5">
            <RouterLink
              v-for="lesson in selectedLessons"
              :key="lesson.id"
              :to="`/lesson/${lesson.id}`"
              class="flex items-center gap-2.5 rounded-xl border border-line bg-surface-2 px-3 py-2 transition-colors hover:border-accent/40"
              @click="close"
            >
              <span
                class="flex h-6 w-6 items-center justify-center rounded-lg"
                :class="progress.completedLessons[lesson.id] ? 'bg-ok/10 text-ok' : 'bg-surface-3 text-ink-mute'"
              >
                <Icon :name="progress.completedLessons[lesson.id] ? 'check' : 'book'" :size="11" />
              </span>
              <span class="min-w-0 flex-1 truncate text-xs font-medium text-ink">{{ lesson.title }}</span>
              <Icon name="chevron-right" :size="12" class="text-ink-mute" />
            </RouterLink>
            <p v-if="!selectedLessons.length" class="text-xs text-ink-soft">Связанные уроки появятся позже.</p>
          </div>
        </div>

        <div v-if="selectedRecord">
          <p class="mb-2 text-xs font-bold uppercase tracking-wider text-ink-mute">История проверок</p>
          <div class="rounded-xl border border-line bg-surface-2 px-3 py-2 text-xs text-ink-soft">
            Последний источник: <strong class="text-ink">{{ SOURCE_LABELS[selectedRecord.source] ?? selectedRecord.source }}</strong>
            · {{ formatDate(selectedRecord.updatedAt) }}
          </div>
        </div>
      </div>
    </BaseModal>
  </div>
</template>
