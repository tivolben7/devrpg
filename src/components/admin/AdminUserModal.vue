<script setup lang="ts">
import { ref, watch } from 'vue'
import { api, ApiError } from '@/lib/api'
import type { AdminUserDetail } from '@/types/admin'
import { formatDate, formatDateTime } from '@/lib/date'
import BaseModal from '@/components/ui/BaseModal.vue'
import Icon from '@/components/ui/Icon.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'

const props = defineProps<{ open: boolean; userId: number | null }>()
const emit = defineEmits<{ close: [] }>()

const detail = ref<AdminUserDetail | null>(null)
const loading = ref(false)
const error = ref('')

watch(
  () => [props.open, props.userId] as const,
  async ([open, id]) => {
    detail.value = null
    error.value = ''
    if (!open || !id) return
    loading.value = true
    try {
      detail.value = await api<AdminUserDetail>(`/admin/users/${id}`)
    } catch (exception) {
      error.value = exception instanceof ApiError ? exception.firstError() : 'Не удалось загрузить профиль.'
    } finally {
      loading.value = false
    }
  },
  { immediate: true },
)

const TERRITORIES: Record<string, string> = {
  html: 'HTML',
  css: 'CSS',
  javascript: 'JavaScript',
  tailwind: 'Tailwind',
  vue: 'Vue 3',
  'vue-tailwind': 'Vue + Tailwind',
}

const MASTERY: Record<string, string> = {
  '0': 'Не изучен',
  '1': 'Изучается',
  '2': 'Освоен с помощью',
  '3': 'Подтверждён',
  '4': 'Уверенно',
}
</script>

<template>
  <BaseModal
    :open="open"
    :title="detail ? detail.user.name : 'Профиль ученика'"
    :subtitle="detail?.user.email"
    max-width="760px"
    @close="emit('close')"
  >
    <div v-if="loading" class="flex items-center justify-center gap-2 py-10 text-sm text-ink-soft">
      <Icon name="refresh" :size="16" class="animate-spin" />
      Загрузка…
    </div>
    <p v-else-if="error" class="rounded-xl border border-danger/25 bg-danger/5 p-3 text-xs text-danger">{{ error }}</p>

    <div v-else-if="detail" class="space-y-5">
      <div class="flex flex-wrap items-center gap-2">
        <span class="chip chip-accent">
          <Icon name="spark" :size="11" />
          Уровень {{ detail.user.level }} · {{ detail.user.xp }} XP
        </span>
        <span class="chip">
          <Icon name="network" :size="11" />
          {{ detail.skills.total }} навыков
        </span>
        <span class="chip">
          <Icon name="flame" :size="11" />
          Серия {{ detail.user.streak }} (рекорд {{ detail.user.streak_best }})
        </span>
        <span class="chip">
          <Icon name="clock" :size="11" />
          Был(а): {{ detail.user.last_seen_at ? formatDateTime(detail.user.last_seen_at) : 'ни разу' }}
        </span>
        <span class="chip">
          <Icon name="refresh" :size="11" />
          К повторению: {{ detail.reviews_due }}
        </span>
      </div>

      <div class="grid gap-3 sm:grid-cols-3">
        <div class="rounded-xl border border-line bg-surface-2 p-3">
          <p class="text-[10px] uppercase tracking-wider text-ink-mute">Практика</p>
          <p class="mt-1 text-sm font-semibold text-ink">{{ detail.exercise.passed }} решено</p>
          <p class="text-[10px] text-ink-mute">{{ detail.exercise.attempts }} попыток · {{ detail.exercise.hints_used }} подсказок</p>
        </div>
        <div class="rounded-xl border border-line bg-surface-2 p-3">
          <p class="text-[10px] uppercase tracking-wider text-ink-mute">Аккаунт создан</p>
          <p class="mt-1 text-sm font-semibold text-ink">{{ detail.user.created_at ? formatDate(detail.user.created_at) : '—' }}</p>
          <p class="text-[10px] text-ink-mute">Роль: {{ detail.user.role }}</p>
        </div>
        <div class="rounded-xl border border-line bg-surface-2 p-3">
          <p class="text-[10px] uppercase tracking-wider text-ink-mute">Цель</p>
          <p class="mt-1 truncate text-sm font-semibold text-ink">{{ detail.user.goal ?? detail.user.onboarding_goal ?? 'не указана' }}</p>
          <p class="text-[10px] text-ink-mute">{{ detail.user.display_name ?? detail.user.name }}</p>
        </div>
      </div>

      <div class="grid gap-3 md:grid-cols-2">
        <div class="rounded-xl border border-line p-3">
          <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-mute">Уроки по территориям</p>
          <div v-if="Object.keys(detail.lessons_by_territory).length" class="space-y-2">
            <div v-for="(count, tech) in detail.lessons_by_territory" :key="tech">
              <div class="mb-1 flex justify-between text-[11px] text-ink-soft">
                <span>{{ TERRITORIES[tech] ?? tech }}</span>
                <span class="font-mono">{{ count }}</span>
              </div>
              <ProgressBar :value="Math.min(100, count * 12)" :height="4" />
            </div>
          </div>
          <p v-else class="text-[11px] text-ink-mute">Уроков пока нет.</p>
        </div>

        <div class="rounded-xl border border-line p-3">
          <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-mute">Освоение навыков</p>
          <div class="space-y-1">
            <div v-for="(count, level) in detail.skills.by_level" :key="level" class="flex justify-between text-[11px] text-ink-soft">
              <span>{{ MASTERY[level] ?? 'Уровень ' + level }}</span>
              <span class="font-mono">{{ count }}</span>
            </div>
            <p v-if="!Object.keys(detail.skills.by_level).length" class="text-[11px] text-ink-mute">Навыков пока нет.</p>
          </div>
          <div class="mt-2 flex flex-wrap gap-1">
            <span v-for="(count, tech) in detail.skills.by_tech" :key="tech" class="chip">{{ TERRITORIES[tech] ?? tech }}: {{ count }}</span>
          </div>
        </div>
      </div>

      <div v-if="detail.quiz.length" class="rounded-xl border border-line p-3">
        <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-mute">Квизы</p>
        <div class="space-y-1">
          <div v-for="quiz in detail.quiz" :key="quiz.lesson + quiz.last_at" class="flex items-center justify-between gap-2 text-[11px] text-ink-soft">
            <span class="min-w-0 flex-1 truncate">{{ quiz.lesson }}</span>
            <span class="shrink-0 font-mono">{{ quiz.best }}/{{ quiz.total }}</span>
            <span class="shrink-0 text-[10px] text-ink-mute">{{ quiz.attempts }} поп.</span>
          </div>
        </div>
      </div>

      <div v-if="detail.projects.length" class="rounded-xl border border-line p-3">
        <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-mute">Проекты</p>
        <div class="flex flex-wrap gap-1.5">
          <span v-for="project in detail.projects" :key="project.project_id" class="chip">
            {{ project.project_id }}: {{ project.completed_stages }} этап(ов)
          </span>
        </div>
      </div>

      <div class="rounded-xl border border-line p-3">
        <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-mute">Последние события</p>
        <div v-if="detail.activity.length" class="space-y-1.5">
          <div v-for="(entry, index) in detail.activity" :key="index" class="flex items-start justify-between gap-2 text-[11px]">
            <span class="min-w-0 flex-1 truncate text-ink-soft">{{ entry.title }}</span>
            <span v-if="entry.xp" class="shrink-0 text-xp">+{{ entry.xp }}</span>
            <span class="shrink-0 text-[10px] text-ink-mute">{{ entry.at ? formatDateTime(entry.at) : '' }}</span>
          </div>
        </div>
        <p v-else class="text-[11px] text-ink-mute">Событий пока нет.</p>
      </div>
    </div>
  </BaseModal>
</template>
