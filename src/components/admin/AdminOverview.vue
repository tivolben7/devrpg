<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { api, ApiError } from '@/lib/api'
import type { AdminOverview } from '@/types/admin'
import { formatDateTime } from '@/lib/date'
import Icon from '@/components/ui/Icon.vue'
import StatCard from '@/components/ui/StatCard.vue'

const data = ref<AdminOverview | null>(null)
const loading = ref(true)
const error = ref('')

async function load(): Promise<void> {
  loading.value = true
  error.value = ''
  try {
    data.value = await api<AdminOverview>('/admin/overview')
  } catch (exception) {
    error.value = exception instanceof ApiError ? exception.firstError() : 'Не удалось загрузить статистику.'
  } finally {
    loading.value = false
  }
}

onMounted(load)

function series(values: Record<string, number> | undefined): { day: string; total: number; height: number }[] {
  if (!values) return []
  const entries = Object.entries(values)
  const max = Math.max(1, ...entries.map(([, total]) => total))
  return entries.map(([day, total]) => ({
    day,
    total,
    height: Math.max(4, Math.round((total / max) * 100)),
  }))
}

const activitySeries = computed(() => series(data.value?.charts.activity))
const registrationSeries = computed(() => series(data.value?.charts.registrations))
</script>

<template>
  <div class="space-y-5">
    <div v-if="loading" class="panel flex items-center justify-center gap-2 p-10 text-sm text-ink-soft">
      <Icon name="refresh" :size="16" class="animate-spin" />
      Загружаем статистику…
    </div>

    <div v-else-if="error" class="panel flex flex-col items-center gap-3 p-10 text-center">
      <Icon name="warning" :size="22" class="text-warn" />
      <p class="text-sm text-ink-soft">{{ error }}</p>
      <button class="btn btn-ghost" @click="load">Попробовать снова</button>
    </div>

    <template v-else-if="data">
      <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard icon="user" label="Пользователи" :value="data.users.total" :hint="`${data.users.admins} админ(ов) · +${data.users.new_last_week} за неделю`" />
        <StatCard icon="flame" label="Активны сегодня" :value="data.users.active_today" :hint="`${data.users.active_last_week} за неделю · ${data.users.active_last_month} за месяц`" accent="var(--warn)" />
        <StatCard icon="book" label="Уроков пройдено" :value="data.learning.lessons_completed" :hint="`${data.learning.quiz_attempts} попыток квизов`" />
        <StatCard icon="flask" label="Задач решено" :value="data.learning.exercise_solutions" :hint="`${data.learning.exercise_attempts} попыток в лаборатории`" accent="var(--accent-3)" />
        <StatCard icon="spark" label="Всего XP" :value="data.learning.total_xp" :hint="`Средний уровень ${data.learning.average_level}`" accent="var(--xp)" />
        <StatCard icon="trophy" label="Достижения" :value="data.learning.achievements_unlocked" hint="Выданы ученикам" accent="var(--warn)" />
        <StatCard icon="folder" label="Этапы проектов" :value="data.learning.project_stages" hint="Завершено суммарно" accent="var(--accent-2)" />
        <StatCard icon="refresh" label="К повторению" :value="data.learning.reviews_due" hint="Просроченные повторения" />
      </div>

      <div class="grid gap-4 lg:grid-cols-2">
        <section class="panel p-5">
          <div class="mb-4 flex items-center justify-between">
            <h2 class="font-display text-sm font-bold text-ink">Активность за 14 дней</h2>
            <span class="chip">события обучения</span>
          </div>
          <div v-if="activitySeries.length" class="flex h-32 items-end gap-1.5">
            <div
              v-for="bar in activitySeries"
              :key="'a-' + bar.day"
              class="group flex flex-1 flex-col items-center justify-end gap-1"
              :title="`${bar.day}: ${bar.total}`"
            >
              <span class="text-[9px] font-mono text-ink-mute opacity-0 transition-opacity group-hover:opacity-100">{{ bar.total }}</span>
              <div class="w-full rounded-t bg-accent/60 transition-colors group-hover:bg-accent" :style="{ height: bar.height + '%' }" />
              <span class="text-[8px] text-ink-mute">{{ bar.day.slice(5) }}</span>
            </div>
          </div>
          <p v-else class="text-xs text-ink-mute">Пока нет данных.</p>
        </section>

        <section class="panel p-5">
          <div class="mb-4 flex items-center justify-between">
            <h2 class="font-display text-sm font-bold text-ink">Регистрации за 14 дней</h2>
            <span class="chip">новые аккаунты</span>
          </div>
          <div v-if="registrationSeries.length" class="flex h-32 items-end gap-1.5">
            <div
              v-for="bar in registrationSeries"
              :key="'r-' + bar.day"
              class="group flex flex-1 flex-col items-center justify-end gap-1"
              :title="`${bar.day}: ${bar.total}`"
            >
              <span class="text-[9px] font-mono text-ink-mute opacity-0 transition-opacity group-hover:opacity-100">{{ bar.total }}</span>
              <div class="w-full rounded-t bg-accent-2/60 transition-colors group-hover:bg-accent-2" :style="{ height: bar.height + '%' }" />
              <span class="text-[8px] text-ink-mute">{{ bar.day.slice(5) }}</span>
            </div>
          </div>
          <p v-else class="text-xs text-ink-mute">Пока нет данных.</p>
        </section>
      </div>

      <section class="panel p-5">
        <h2 class="mb-4 font-display text-sm font-bold text-ink">Последние события</h2>
        <div v-if="data.recent_activity.length" class="space-y-2.5">
          <div v-for="entry in data.recent_activity" :key="entry.id" class="flex items-start gap-2.5">
            <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-accent">
              <Icon :name="entry.type === 'achievement' ? 'trophy' : entry.type === 'exercise' ? 'flask' : entry.type === 'quiz' ? 'target' : entry.type === 'review' ? 'refresh' : entry.type === 'project' ? 'folder' : 'book'" :size="11" />
            </span>
            <div class="min-w-0 flex-1">
              <p class="truncate text-[11px] font-medium text-ink">
                <span class="text-accent">{{ entry.user ?? '—' }}</span> · {{ entry.title }}
              </p>
              <p class="text-[10px] text-ink-mute">
                {{ formatDateTime(entry.at ?? '') }}
                <span v-if="entry.xp" class="text-xp">+{{ entry.xp }} XP</span>
              </p>
            </div>
          </div>
        </div>
        <p v-else class="text-xs text-ink-mute">Событий пока нет.</p>
      </section>
    </template>
  </div>
</template>
