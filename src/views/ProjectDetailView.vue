<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { PROJECTS } from '@/data/projects'
import { SKILL_BY_ID, skillsForTech } from '@/data/curriculum'
import { useProgressStore } from '@/stores/progress'
import Icon from '@/components/ui/Icon.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import ProgressRing from '@/components/ui/ProgressRing.vue'
import TerritoryBadge from '@/components/ui/TerritoryBadge.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import type { Project, ProjectStage } from '@/types'

const route = useRoute()
const progress = useProgressStore()

const project = computed<Project | undefined>(() => PROJECTS.find((item) => item.id === String(route.params.id)))
const state = computed(() => (project.value ? progress.projects[project.value.id] : undefined))
const completedStages = computed(() => new Set(state.value?.completedStages ?? []))
const percent = computed(() =>
  project.value ? Math.round((completedStages.value.size / project.value.stages.length) * 100) : 0,
)
const expandedStage = ref<string | null>(null)
const confirmStage = ref<ProjectStage | null>(null)
const checks = ref<string[]>([])
const notes = ref('')
let noteTimer: number | undefined

watch(
  project,
  (value) => {
    if (!value) return
    notes.value = progress.projects[value.id]?.notes ?? ''
    expandedStage.value = value.stages.find((stage) => !completedStages.value.has(stage.id))?.id ?? null
  },
  { immediate: true },
)

const skills = computed(() => {
  if (!project.value) return []
  const fromProject = project.value.skills
    .map((id) => SKILL_BY_ID.get(id))
    .filter((skill) => Boolean(skill))
  if (fromProject.length) return fromProject
  const seen = new Set<string>()
  const result = []
  for (const tech of project.value.tech) {
    for (const skill of skillsForTech(tech)) {
      if (!seen.has(skill.id)) {
        seen.add(skill.id)
        result.push(skill)
      }
    }
  }
  return result.slice(0, 10)
})

const criteriaDone = computed(() =>
  confirmStage.value ? confirmStage.value.criteria.every((criterion) => checks.value.includes(criterion.id)) : false,
)

function toggleStage(stageId: string): void {
  expandedStage.value = expandedStage.value === stageId ? null : stageId
}

function openConfirm(stage: ProjectStage): void {
  confirmStage.value = stage
  checks.value = []
}

function toggleCriterion(id: string): void {
  checks.value = checks.value.includes(id)
    ? checks.value.filter((item) => item !== id)
    : [...checks.value, id]
}

function confirmCompletion(): void {
  if (!project.value || !confirmStage.value || !criteriaDone.value) return
  progress.completeProjectStage(project.value, confirmStage.value)
  confirmStage.value = null
  checks.value = []
}

function onNoteInput(): void {
  window.clearTimeout(noteTimer)
  noteTimer = window.setTimeout(() => {
    if (project.value) progress.saveProjectNote(project.value.id, notes.value)
  }, 600)
}

function stageStatus(stage: ProjectStage): 'done' | 'current' | 'ahead' {
  if (completedStages.value.has(stage.id)) return 'done'
  if (project.value?.stages.find((item) => !completedStages.value.has(item.id))?.id === stage.id) return 'current'
  return 'ahead'
}
</script>

<template>
  <div v-if="project" class="space-y-5">
    <nav class="flex items-center gap-1.5 text-[11px] text-ink-mute" aria-label="Хлебные крошки">
      <RouterLink to="/projects" class="hover:text-ink">Проекты</RouterLink>
      <Icon name="chevron-right" :size="11" />
      <span class="truncate">{{ project.title }}</span>
    </nav>

    <header class="panel relative overflow-hidden p-5 sm:p-7">
      <div class="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-accent-2/15 blur-3xl" />
      <div class="relative flex flex-wrap items-start justify-between gap-5">
        <div class="min-w-0 max-w-2xl">
          <div class="flex flex-wrap items-center gap-1.5">
            <TerritoryBadge v-for="tech in project.tech" :key="tech" :territory-id="tech" small />
            <span v-if="project.final" class="chip" style="color: var(--accent-2)">
              <Icon name="trophy" :size="10" /> Финальный проект
            </span>
            <span class="chip"><Icon name="spark" :size="10" /> {{ project.xp }} XP</span>
          </div>
          <h1 class="mt-2.5 font-display text-2xl font-black tracking-tight text-ink sm:text-3xl">{{ project.title }}</h1>
          <p class="mt-1.5 text-sm leading-relaxed text-ink-soft">{{ project.summary }}</p>
          <div class="mt-3 rounded-xl border border-line bg-surface-2 p-3">
            <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Образовательная цель</p>
            <p class="mt-1 text-[13px] leading-relaxed text-ink-soft">{{ project.goal }}</p>
          </div>
        </div>
        <ProgressRing :value="percent" :size="120" :stroke="9" color="var(--accent-2)">
          <span class="font-display text-2xl font-black text-ink">{{ percent }}%</span>
          <span class="text-[10px] uppercase tracking-wider text-ink-mute">проект</span>
        </ProgressRing>
      </div>
    </header>

    <div class="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div class="min-w-0 space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-base font-bold text-ink">Этапы проекта</h2>
          <span class="chip">{{ completedStages.size }} / {{ project.stages.length }}</span>
        </div>

        <article
          v-for="(stage, index) in project.stages"
          :key="stage.id"
          class="panel overflow-hidden"
        >
          <button class="flex w-full items-center gap-3 p-4 text-left" @click="toggleStage(stage.id)">
            <span
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border font-display text-sm font-bold"
              :class="stageStatus(stage) === 'done'
                ? 'border-ok/30 bg-ok/10 text-ok'
                : stageStatus(stage) === 'current'
                  ? 'border-accent-2/40 bg-accent-2/10 text-accent-2'
                  : 'border-line bg-surface-2 text-ink-mute'"
            >
              <Icon v-if="stageStatus(stage) === 'done'" name="check" :size="16" />
              <template v-else>{{ index + 1 }}</template>
            </span>
            <div class="min-w-0 flex-1">
              <p class="text-sm font-semibold text-ink">{{ stage.title }}</p>
              <p class="truncate text-[11px] text-ink-mute">{{ stage.description }}</p>
            </div>
            <span
              class="chip shrink-0"
              :class="stageStatus(stage) === 'done' ? '!text-ok !border-ok/30 !bg-ok/10' : stageStatus(stage) === 'current' ? '!text-accent-2' : ''"
            >
              {{ stageStatus(stage) === 'done' ? 'Завершён' : stageStatus(stage) === 'current' ? 'Текущий' : 'Впереди' }}
            </span>
            <Icon :name="expandedStage === stage.id ? 'chevron-up' : 'chevron-down'" :size="16" class="shrink-0 text-ink-mute" />
          </button>

          <div v-if="expandedStage === stage.id" class="border-t border-line bg-surface-2/30 p-4">
            <p class="text-[13px] leading-relaxed text-ink-soft">{{ stage.description }}</p>

            <div class="mt-3 grid gap-3 md:grid-cols-2">
              <div class="rounded-xl border border-line bg-surface p-3">
                <p class="mb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Требования</p>
                <ul class="space-y-1">
                  <li v-for="requirement in stage.requirements" :key="requirement" class="flex items-start gap-1.5 text-[11.5px] leading-relaxed text-ink-soft">
                    <Icon name="check" :size="10" class="mt-0.5 shrink-0 text-accent" />
                    {{ requirement }}
                  </li>
                </ul>
              </div>
              <div class="rounded-xl border border-line bg-surface p-3">
                <p class="mb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Критерии оценки</p>
                <ul class="space-y-1">
                  <li v-for="criterion in stage.criteria" :key="criterion.id" class="flex items-start gap-1.5 text-[11.5px] leading-relaxed text-ink-soft">
                    <Icon
                      :name="stageStatus(stage) === 'done' ? 'check' : 'target'"
                      :size="10"
                      class="mt-0.5 shrink-0"
                      :class="stageStatus(stage) === 'done' ? 'text-ok' : 'text-ink-mute'"
                    />
                    <span><strong class="text-ink">{{ criterion.title }}.</strong> {{ criterion.description }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <div class="mt-3 flex flex-wrap items-center gap-2">
              <button
                v-if="stageStatus(stage) !== 'done'"
                class="btn btn-primary !py-2 text-xs"
                @click="openConfirm(stage)"
              >
                <Icon name="check" :size="13" />
                Завершить этап
              </button>
              <span v-else class="flex items-center gap-1.5 text-[11px] font-semibold text-ok">
                <Icon name="check" :size="12" />
                Этап подтверждён
              </span>
              <span class="text-[10px] text-ink-mute">Завершение этапа — самопроверка по прозрачным критериям.</span>
            </div>
          </div>
        </article>
      </div>

      <aside class="min-w-0 space-y-4 lg:sticky lg:top-20 lg:self-start">
        <div class="panel p-4">
          <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Прогресс</p>
          <ProgressBar :value="percent" :height="6" color="var(--accent-2)" />
          <div class="mt-2 flex items-center justify-between text-[11px] text-ink-soft">
            <span>{{ completedStages.size }} из {{ project.stages.length }} этапов</span>
            <span class="font-mono">{{ percent }}%</span>
          </div>
          <p v-if="state?.lastAt" class="mt-2 text-[10px] text-ink-mute">Последнее обновление: {{ new Date(state.lastAt).toLocaleDateString('ru-RU') }}</p>
        </div>

        <div class="panel p-4">
          <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Необходимые навыки</p>
          <div class="flex flex-wrap gap-1.5">
            <span v-for="skill in skills" :key="skill!.id" class="chip">{{ skill!.name }}</span>
          </div>
        </div>

        <div class="panel p-4">
          <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Заметки по проекту</p>
          <textarea
            v-model="notes"
            rows="6"
            class="input resize-y !text-[12px] leading-relaxed"
            placeholder="Архитектурные решения, вопросы, что переделать…"
            @input="onNoteInput"
            @blur="project && progress.saveProjectNote(project.id, notes)"
          />
        </div>

        <div class="panel p-4">
          <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">История этапов</p>
          <div v-if="completedStages.size" class="space-y-1.5">
            <div
              v-for="stage in project.stages.filter((item) => completedStages.has(item.id))"
              :key="stage.id"
              class="flex items-center gap-2 text-[11px] text-ink-soft"
            >
              <Icon name="check" :size="11" class="text-ok" />
              <span class="truncate">{{ stage.title }}</span>
            </div>
          </div>
          <p v-else class="text-[11px] text-ink-mute">Этапы появятся здесь после подтверждения.</p>
        </div>
      </aside>
    </div>

    <BaseModal
      :open="Boolean(confirmStage)"
      :title="confirmStage ? `Завершить этап: ${confirmStage.title}` : ''"
      subtitle="Отметь критерии, которые действительно выполнены. Это честная самопроверка."
      max-width="600px"
      @close="confirmStage = null"
    >
      <div v-if="confirmStage" class="space-y-3">
        <div class="space-y-1.5">
          <button
            v-for="criterion in confirmStage.criteria"
            :key="criterion.id"
            class="flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors"
            :class="checks.includes(criterion.id) ? 'border-ok/35 bg-ok/10' : 'border-line bg-surface-2 hover:border-line-strong'"
            @click="toggleCriterion(criterion.id)"
          >
            <span
              class="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border"
              :class="checks.includes(criterion.id) ? 'border-ok bg-ok text-white' : 'border-line-strong text-transparent'"
            >
              <Icon name="check" :size="10" />
            </span>
            <span>
              <span class="block text-xs font-semibold text-ink">{{ criterion.title }}</span>
              <span class="mt-0.5 block text-[11px] leading-relaxed text-ink-soft">{{ criterion.description }}</span>
            </span>
          </button>
        </div>
        <div class="flex items-center justify-between gap-2 pt-1">
          <span class="text-[11px] text-ink-mute">{{ checks.length }} / {{ confirmStage.criteria.length }} отмечено</span>
          <button class="btn btn-primary" :disabled="!criteriaDone" @click="confirmCompletion">
            <Icon name="check" :size="14" />
            Подтвердить этап
          </button>
        </div>
      </div>
    </BaseModal>
  </div>

  <EmptyState
    v-else
    icon="folder"
    title="Проект не найден"
    description="Такого проекта нет в программе. Вернись к списку проектов и выбери другой."
  >
    <RouterLink to="/projects" class="btn btn-primary">К проектам</RouterLink>
  </EmptyState>
</template>
