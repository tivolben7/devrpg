<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ACHIEVEMENTS } from '@/data/achievements'
import { PROJECTS } from '@/data/projects'
import {
  EXERCISE_BY_ID,
  LESSON_BY_ID,
  SKILLS,
  TERRITORIES,
  skillsForTech,
} from '@/data/curriculum'
import { MASTERY_LEVELS } from '@/lib/levels'
import { formatDateTime, relativeDay } from '@/lib/date'
import { useProgressStore } from '@/stores/progress'
import { useSettingsStore } from '@/stores/settings'
import { useAuthStore } from '@/stores/auth'
import { useSyncStore } from '@/stores/sync'
import Icon from '@/components/ui/Icon.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import ProgressRing from '@/components/ui/ProgressRing.vue'
import StatCard from '@/components/ui/StatCard.vue'
import MasteryBadge from '@/components/ui/MasteryBadge.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import ReviewQueue from '@/components/academy/ReviewQueue.vue'
import DiagnosticFlow from '@/components/academy/DiagnosticFlow.vue'

const progress = useProgressStore()
const settings = useSettingsStore()
const auth = useAuthStore()
const sync = useSyncStore()
const router = useRouter()
const resetOpen = ref(false)
const resetMessage = ref('')
const diagnosticOpen = ref(false)
const diagnosticFlow = ref<InstanceType<typeof DiagnosticFlow> | null>(null)

function openDiagnostic(): void {
  diagnosticOpen.value = true
  diagnosticFlow.value?.open()
}

const SHORT: Record<string, string> = {
  html: 'HTML',
  css: 'CSS',
  javascript: 'JS',
  tailwind: 'TW',
  vue: 'Vue',
  'vue-tailwind': 'V+TW',
}

const techStats = computed(() =>
  TERRITORIES.map((territory) => {
    const lessons = Object.keys(progress.completedLessons)
      .map((id) => LESSON_BY_ID.get(id))
      .filter((lesson) => lesson?.territoryId === territory.id)
    const quizzes = Object.values(progress.quizResults).filter(
      (quiz) => LESSON_BY_ID.get(quiz.lessonId)?.territoryId === territory.id && quiz.total > 0,
    )
    const quizRatio = quizzes.length
      ? quizzes.reduce((sum, quiz) => sum + quiz.bestCorrect / quiz.total, 0) / quizzes.length
      : null
    const attempts = progress.exerciseAttempts.filter(
      (attempt) => EXERCISE_BY_ID.get(attempt.exerciseId)?.tech === territory.id,
    )
    const passed = new Set(attempts.filter((attempt) => attempt.passed).map((attempt) => attempt.exerciseId)).size
    const skills = skillsForTech(territory.id).map((skill) => progress.skills[skill.id]?.level ?? 0)
    const mastered = skills.filter((level) => level >= 2).length
    const levelSum = skills.reduce<number>((sum, level) => sum + level, 0)
    return {
      territory,
      lessons: lessons.length,
      quizRatio,
      attempts: attempts.length,
      passed,
      mastered,
      totalSkills: skills.length,
      levelSum,
    }
  }),
)

const overallPercent = computed(() => progress.overallPercent)

const radar = computed(() => {
  const cx = 130
  const cy = 130
  const radius = 88
  const count = TERRITORIES.length
  const points = TERRITORIES.map((territory, index) => {
    const angle = ((-90 + index * (360 / count)) * Math.PI) / 180
    const percent = techStats.value.find((stat) => stat.territory.id === territory.id)?.mastered ?? 0
    const total = techStats.value.find((stat) => stat.territory.id === territory.id)?.totalSkills ?? 1
    const value = total ? percent / total : 0
    return {
      x: cx + Math.cos(angle) * radius * value,
      y: cy + Math.sin(angle) * radius * value,
      labelX: cx + Math.cos(angle) * (radius + 20),
      labelY: cy + Math.sin(angle) * (radius + 20),
      label: SHORT[territory.id] ?? territory.id,
      color: territory.accent,
      anchor: Math.cos(angle) > 0.3 ? 'start' : Math.cos(angle) < -0.3 ? 'end' : 'middle',
    }
  })
  const rings = [0.25, 0.5, 0.75, 1].map((scale) =>
    TERRITORIES.map((_, index) => {
      const angle = ((-90 + index * (360 / count)) * Math.PI) / 180
      return `${cx + Math.cos(angle) * radius * scale},${cy + Math.sin(angle) * radius * scale}`
    }).join(' '),
  )
  const axes = TERRITORIES.map((_, index) => {
    const angle = ((-90 + index * (360 / count)) * Math.PI) / 180
    return { x2: cx + Math.cos(angle) * radius, y2: cy + Math.sin(angle) * radius }
  })
  return { cx, cy, rings, axes, points, polygon: points.map((point) => `${point.x},${point.y}`).join(' ') }
})

const strengths = computed(() =>
  [...techStats.value]
    .filter((stat) => stat.mastered > 0 || stat.quizRatio !== null)
    .sort((a, b) => b.mastered - a.mastered || (b.quizRatio ?? 0) - (a.quizRatio ?? 0))
    .slice(0, 2),
)

const weaknesses = computed(() =>
  [...techStats.value]
    .filter((stat) => stat.quizRatio !== null || stat.attempts > 0)
    .sort((a, b) => (a.quizRatio ?? 1) - (b.quizRatio ?? 1) || a.mastered - b.mastered)
    .slice(0, 2),
)

const achievements = computed(() =>
  ACHIEVEMENTS.map((achievement) => ({
    ...achievement,
    unlocked: progress.unlockedAchievements.has(achievement.id),
  })),
)

const notesList = computed(() =>
  Object.entries(progress.notes)
    .filter(([, text]) => text.trim())
    .map(([lessonId, text]) => ({ lesson: LESSON_BY_ID.get(lessonId), text }))
    .filter((item) => item.lesson)
    .slice(0, 5),
)

const favoritesList = computed(() =>
  progress.favorites.map((id) => LESSON_BY_ID.get(id)).filter((lesson) => Boolean(lesson)),
)

const projectStats = computed(() => {
  const completed = Object.values(progress.projects).reduce((sum, state) => sum + state.completedStages.length, 0)
  const total = PROJECTS.reduce((sum, project) => sum + project.stages.length, 0)
  return { completed, total }
})

const masteredSkills = computed(() => Object.values(progress.skills).filter((skill) => skill.level >= 2).length)

async function resetProgress(): Promise<void> {
  const result = await sync.resetEverything()
  resetOpen.value = false
  resetMessage.value = result.message
}

async function onLogout(): Promise<void> {
  await auth.logout()
  sync.afterLogout()
  await router.push('/')
}

async function onSyncNow(): Promise<void> {
  await sync.flush()
}
</script>

<template>
  <div class="space-y-6">
    <section class="panel relative overflow-hidden p-6 sm:p-8">
      <div class="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent-2/15 blur-3xl" />
      <div class="relative flex flex-wrap items-center justify-between gap-6">
        <div class="flex min-w-0 items-center gap-4">
          <div class="relative">
            <div class="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-accent-2 to-accent font-display text-2xl font-black text-white shadow-xl">
              DR
            </div>
            <span class="absolute -bottom-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-xl border border-line bg-surface font-display text-xs font-bold text-xp">
              {{ progress.levelInfo.level }}
            </span>
          </div>
          <div class="min-w-0">
            <h1 class="font-display text-2xl font-black tracking-tight text-ink sm:text-3xl">Разработчик</h1>
            <p class="text-sm text-ink-soft">Frontend · Vue 3 + Tailwind CSS</p>
            <div class="mt-2 flex flex-wrap gap-1.5">
              <span class="chip chip-accent"><Icon name="spark" :size="11" /> {{ progress.xp }} XP</span>
              <span class="chip"><Icon name="flame" :size="11" /> серия {{ progress.activeStreak }} дн.</span>
              <span class="chip"><Icon name="trophy" :size="11" /> {{ progress.achievements.length }} достижений</span>
            </div>
          </div>
        </div>
        <ProgressRing :value="overallPercent" :size="120" :stroke="9" color="var(--accent)">
          <span class="font-display text-2xl font-black text-ink">{{ overallPercent }}%</span>
          <span class="text-[10px] uppercase tracking-wider text-ink-mute">программа</span>
        </ProgressRing>
      </div>
      <div class="relative mt-5">
        <ProgressBar :value="progress.levelInfo.percent" :height="6" color="var(--xp)" label="Опыт до следующего уровня" />
      </div>
    </section>

    <div class="grid grid-cols-2 gap-3 lg:grid-cols-5">
      <StatCard icon="spark" label="Уровень" :value="progress.levelInfo.level" accent="var(--xp)" />
      <StatCard icon="book" label="Уроки" :value="progress.completedCount" accent="var(--accent)" />
      <StatCard icon="network" label="Навыки" :value="`${masteredSkills} / ${SKILLS.length}`" accent="var(--accent-3)" />
      <StatCard icon="folder" label="Проекты" :value="`${projectStats.completed} / ${projectStats.total}`" accent="var(--accent-2)" />
      <StatCard icon="flask" label="Практика" :value="progress.exerciseAttempts.filter((a) => a.passed).length" accent="var(--warn)" />
    </div>

    <div class="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div class="min-w-0 space-y-6">
        <section class="panel p-5 sm:p-6">
          <div class="mb-3 flex items-center justify-between">
            <div>
              <h2 class="font-display text-base font-bold text-ink">Карта компетенций</h2>
              <p class="text-xs text-ink-mute">Освоенные навыки по территориям</p>
            </div>
            <RouterLink to="/skills" class="btn btn-ghost !px-3 !py-1.5 text-xs">Дерево навыков</RouterLink>
          </div>
          <div class="grid items-center gap-4 md:grid-cols-[260px_minmax(0,1fr)]">
            <svg viewBox="0 0 260 260" class="mx-auto w-full max-w-[280px]" role="img" aria-label="Радар компетенций">
              <polygon
                v-for="(ring, index) in radar.rings"
                :key="index"
                :points="ring"
                fill="none"
                stroke="var(--line)"
                stroke-width="1"
              />
              <line
                v-for="(axis, index) in radar.axes"
                :key="index"
                :x1="radar.cx"
                :y1="radar.cy"
                :x2="axis.x2"
                :y2="axis.y2"
                stroke="var(--line)"
                stroke-width="1"
              />
              <polygon :points="radar.polygon" fill="color-mix(in srgb, var(--accent) 18%, transparent)" stroke="var(--accent)" stroke-width="2" />
              <circle
                v-for="(point, index) in radar.points"
                :key="index"
                :cx="point.x"
                :cy="point.y"
                r="3"
                :fill="point.color"
              />
              <text
                v-for="(point, index) in radar.points"
                :key="`label-${index}`"
                :x="point.labelX"
                :y="point.labelY"
                :text-anchor="point.anchor"
                dominant-baseline="middle"
                fill="var(--ink-soft)"
                font-size="9"
                font-weight="600"
              >
                {{ point.label }}
              </text>
            </svg>
            <div class="space-y-2.5">
              <div v-for="stat in techStats" :key="stat.territory.id">
                <div class="mb-1 flex items-center justify-between gap-2 text-[11px]">
                  <span class="flex items-center gap-1.5 font-semibold text-ink-soft">
                    <Icon :name="stat.territory.icon" :size="11" :style="{ color: stat.territory.accent }" />
                    {{ stat.territory.title }}
                  </span>
                  <span class="font-mono text-[10px] text-ink-mute">{{ stat.mastered }}/{{ stat.totalSkills }}</span>
                </div>
                <ProgressBar :value="stat.totalSkills ? (stat.mastered / stat.totalSkills) * 100 : 0" :height="4" :color="stat.territory.color" />
              </div>
            </div>
          </div>
        </section>

        <div class="grid gap-4 sm:grid-cols-2">
          <section class="panel p-5">
            <h2 class="mb-3 flex items-center gap-2 font-display text-sm font-bold text-ink">
              <Icon name="shield" :size="15" class="text-ok" />
              Сильные стороны
            </h2>
            <div v-if="strengths.length" class="space-y-2">
              <div v-for="stat in strengths" :key="stat.territory.id" class="rounded-xl border border-ok/20 bg-ok/5 p-2.5">
                <p class="text-xs font-semibold text-ink">{{ stat.territory.title }}</p>
                <p class="mt-0.5 text-[10.5px] leading-relaxed text-ink-soft">
                  {{ stat.mastered }} навыков освоено<template v-if="stat.quizRatio !== null"> · квизы {{ Math.round(stat.quizRatio * 100) }}%</template>
                </p>
              </div>
            </div>
            <p v-else class="text-[11px] text-ink-mute">Пройди уроки и квизы, чтобы система увидела сильные стороны.</p>
          </section>
          <section class="panel p-5">
            <h2 class="mb-3 flex items-center gap-2 font-display text-sm font-bold text-ink">
              <Icon name="target" :size="15" class="text-warn" />
              Точки роста
            </h2>
            <div v-if="weaknesses.length" class="space-y-2">
              <div v-for="stat in weaknesses" :key="stat.territory.id" class="rounded-xl border border-warn/20 bg-warn/5 p-2.5">
                <p class="text-xs font-semibold text-ink">{{ stat.territory.title }}</p>
                <p class="mt-0.5 text-[10.5px] leading-relaxed text-ink-soft">
                  <template v-if="stat.quizRatio !== null">Квизы дают {{ Math.round(stat.quizRatio * 100) }}%.</template>
                  <template v-else>{{ stat.attempts }} попыток практики.</template>
                  Стоит повторить материал.
                </p>
              </div>
            </div>
            <p v-else class="text-[11px] text-ink-mute">Пока нет данных для анализа. Начни с первого квиза.</p>
          </section>
        </div>

        <section class="panel p-5 sm:p-6">
          <div class="mb-4 flex items-center justify-between">
            <div>
              <h2 class="font-display text-base font-bold text-ink">Достижения</h2>
              <p class="text-xs text-ink-mute">{{ progress.achievements.length }} из {{ ACHIEVEMENTS.length }} открыто</p>
            </div>
            <span class="chip chip-accent">{{ Math.round((progress.achievements.length / ACHIEVEMENTS.length) * 100) }}%</span>
          </div>
          <div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            <div
              v-for="achievement in achievements"
              :key="achievement.id"
              class="flex min-w-0 items-center gap-2.5 rounded-xl border p-2.5 transition-colors"
              :class="achievement.unlocked ? 'border-warn/25 bg-warn/5' : 'border-line bg-surface-2 opacity-60'"
            >
              <span
                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                :class="achievement.unlocked ? 'bg-warn/15 text-warn' : 'bg-surface-3 text-ink-mute'"
              >
                <Icon :name="achievement.unlocked ? achievement.icon : 'lock'" :size="15" />
              </span>
              <span class="min-w-0">
                <span class="block truncate text-[11px] font-semibold text-ink">{{ achievement.title }}</span>
                <span class="block truncate text-[10px] text-ink-mute">{{ achievement.description }}</span>
              </span>
            </div>
          </div>
        </section>

        <section class="panel p-5 sm:p-6">
          <h2 class="mb-3 font-display text-base font-bold text-ink">История обучения</h2>
          <div v-if="progress.history.length" class="space-y-2.5">
            <div v-for="entry in progress.history.slice(0, 15)" :key="entry.id" class="flex items-start gap-2.5">
              <span
                class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg"
                :class="entry.type === 'achievement' ? 'bg-warn/10 text-warn' : entry.type === 'exercise' ? 'bg-accent-3/10 text-accent-3' : entry.type === 'review' ? 'bg-xp/10 text-xp' : 'bg-accent/10 text-accent'"
              >
                <Icon
                  :name="entry.type === 'achievement' ? 'trophy' : entry.type === 'exercise' ? 'flask' : entry.type === 'review' ? 'refresh' : entry.type === 'project' ? 'folder' : entry.type === 'quiz' ? 'target' : 'book'"
                  :size="11"
                />
              </span>
              <div class="min-w-0 flex-1">
                <p class="truncate text-[11px] font-medium text-ink">{{ entry.title }}</p>
                <p class="text-[10px] text-ink-mute">
                  {{ entry.detail }} · {{ formatDateTime(entry.at) }}
                  <span v-if="entry.xp" class="text-xp">+{{ entry.xp }} XP</span>
                </p>
              </div>
            </div>
          </div>
          <p v-else class="text-xs text-ink-soft">История появится после первого урока.</p>
        </section>
      </div>

      <div class="min-w-0 space-y-5">
        <ReviewQueue :limit="3" />

        <section class="panel p-5">
          <h2 class="mb-3 font-display text-sm font-bold text-ink">Уровни освоения</h2>
          <div class="space-y-2">
            <div v-for="level in MASTERY_LEVELS" :key="level.level" class="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface-2 px-2.5 py-1.5">
              <MasteryBadge :level="level.level" />
              <span class="font-mono text-[10px] text-ink-mute">
                {{ Object.values(progress.skills).filter((skill) => skill.level === level.level).length }}
              </span>
            </div>
          </div>
        </section>

        <section v-if="favoritesList.length" class="panel p-5">
          <h2 class="mb-2.5 font-display text-sm font-bold text-ink">Избранные уроки</h2>
          <div class="space-y-1">
            <RouterLink
              v-for="lesson in favoritesList"
              :key="lesson!.id"
              :to="`/lesson/${lesson!.id}`"
              class="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink"
            >
              <Icon name="bookmark" :size="11" class="text-warn" />
              <span class="truncate">{{ lesson!.title }}</span>
            </RouterLink>
          </div>
        </section>

        <section v-if="notesList.length" class="panel p-5">
          <h2 class="mb-2.5 font-display text-sm font-bold text-ink">Последние заметки</h2>
          <div class="space-y-2">
            <RouterLink
              v-for="note in notesList"
              :key="note.lesson!.id"
              :to="`/lesson/${note.lesson!.id}`"
              class="block rounded-xl border border-line bg-surface-2 p-2.5 transition-colors hover:border-accent/40"
            >
              <p class="truncate text-[11px] font-semibold text-ink">{{ note.lesson!.title }}</p>
              <p class="mt-0.5 line-clamp-2 text-[10.5px] leading-relaxed text-ink-mute">{{ note.text }}</p>
            </RouterLink>
          </div>
        </section>

        <section class="panel p-5">
          <h2 class="mb-3 font-display text-sm font-bold text-ink">Оформление и данные</h2>
          <div class="space-y-3">
            <div>
              <p class="mb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Тема</p>
              <div class="grid grid-cols-2 gap-1.5">
                <button
                  class="flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-[11px] font-medium"
                  :class="settings.isDark ? 'border-accent/40 bg-accent/10 text-accent' : 'border-line text-ink-soft'"
                  @click="settings.theme = 'dark'"
                >
                  <Icon name="moon" :size="12" /> Тёмная
                </button>
                <button
                  class="flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-[11px] font-medium"
                  :class="!settings.isDark ? 'border-accent/40 bg-accent/10 text-accent' : 'border-line text-ink-soft'"
                  @click="settings.theme = 'light'"
                >
                  <Icon name="sun" :size="12" /> Светлая
                </button>
              </div>
            </div>
            <div>
              <p class="mb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Размер текста урока</p>
              <div class="grid grid-cols-2 gap-1.5">
                <button
                  class="rounded-lg border px-2 py-2 text-[11px] font-medium"
                  :class="settings.lessonFontSize === 'normal' ? 'border-accent/40 bg-accent/10 text-accent' : 'border-line text-ink-soft'"
                  @click="settings.setLessonFontSize('normal')"
                >
                  Обычный
                </button>
                <button
                  class="rounded-lg border px-2 py-2 text-[11px] font-medium"
                  :class="settings.lessonFontSize === 'large' ? 'border-accent/40 bg-accent/10 text-accent' : 'border-line text-ink-soft'"
                  @click="settings.setLessonFontSize('large')"
                >
                  Крупный
                </button>
              </div>
            </div>
            <div>
              <p class="mb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Режим объяснения</p>
              <div class="grid grid-cols-2 gap-1.5">
                <button
                  class="rounded-lg border px-2 py-2 text-[11px] font-medium"
                  :class="settings.explanationMode === 'standard' ? 'border-accent/40 bg-accent/10 text-accent' : 'border-line text-ink-soft'"
                  @click="settings.setExplanationMode('standard')"
                >
                  Базовый
                </button>
                <button
                  class="rounded-lg border px-2 py-2 text-[11px] font-medium"
                  :class="settings.explanationMode === 'beginner' ? 'border-accent-3/40 bg-accent-3/10 text-accent-3' : 'border-line text-ink-soft'"
                  @click="settings.setExplanationMode('beginner')"
                >
                  С нуля
                </button>
              </div>
              <p class="mt-1 text-[10px] leading-relaxed text-ink-mute">«С нуля» подробнее объясняет термины в уроках.</p>
            </div>
            <button class="btn btn-ghost w-full" @click="openDiagnostic">
              <Icon name="compass" :size="13" />
              Пройти диагностику заново
            </button>
            <button class="btn btn-ghost w-full !text-danger" @click="resetOpen = true">
              <Icon name="reset" :size="13" />
              Сбросить прогресс
            </button>
            <p v-if="resetMessage" class="rounded-lg border border-line bg-surface-2 px-2.5 py-2 text-[10px] leading-relaxed text-ink-soft">
              {{ resetMessage }}
            </p>
            <p class="text-[10px] leading-relaxed text-ink-mute">
              Прогресс хранится локально в браузере. Никакие данные не отправляются на сервер.
            </p>
          </div>
        </section>

        <section class="panel p-5">
          <h2 class="mb-3 font-display text-sm font-bold text-ink">Аккаунт</h2>
          <template v-if="auth.isAuthenticated">
            <div class="rounded-xl border border-line bg-surface-2 p-3">
              <p class="text-xs font-semibold text-ink">{{ auth.user?.name }}</p>
              <p class="text-[11px] text-ink-mute">{{ auth.user?.email }}</p>
              <div class="mt-2 flex items-center justify-between gap-2">
                <span class="flex items-center gap-1 text-[10px]" :class="sync.status === 'offline' ? 'text-warn' : 'text-ink-mute'">
                  <Icon :name="sync.status === 'syncing' ? 'refresh' : sync.status === 'offline' ? 'warning' : 'check'" :size="10" :class="sync.status === 'syncing' ? 'animate-spin' : ''" />
                  {{ sync.statusLabel }}
                </span>
                <button class="btn btn-ghost !px-2 !py-1 text-[10px]" :disabled="sync.status === 'syncing'" @click="onSyncNow">
                  Синхронизировать
                </button>
              </div>
            </div>
            <button class="btn btn-ghost mt-2 w-full !py-1.5 text-[11px]" @click="onLogout">
              <Icon name="logout" :size="12" />
              Выйти из аккаунта
            </button>
          </template>
          <template v-else>
            <p class="text-[11px] leading-relaxed text-ink-soft">
              Гость: прогресс хранится только в этом браузере. Войди, чтобы синхронизировать его между устройствами.
            </p>
            <RouterLink to="/login" class="btn btn-primary mt-2 w-full !py-1.5 text-[11px]">
              <Icon name="user" :size="12" />
              Войти
            </RouterLink>
          </template>
        </section>

        <section class="panel p-5">
          <h2 class="mb-2 font-display text-sm font-bold text-ink">Ближайшие повторения</h2>
          <div v-if="progress.upcomingReviews.length" class="space-y-1.5">
            <div v-for="review in progress.upcomingReviews.slice(0, 4)" :key="review.lessonId" class="flex items-center justify-between gap-2 text-[11px]">
              <span class="truncate text-ink-soft">{{ LESSON_BY_ID.get(review.lessonId)?.title ?? review.lessonId }}</span>
              <span class="shrink-0 text-[10px] text-ink-mute">{{ relativeDay(review.dueAt) }}</span>
            </div>
          </div>
          <p v-else class="text-[11px] text-ink-mute">Заверши урок, чтобы запланировать повторение.</p>
        </section>
      </div>
    </div>

    <BaseModal
      :open="resetOpen"
      title="Сбросить весь прогресс?"
      subtitle="Это удалит XP, навыки, историю, заметки и достижения на сервере и на всех устройствах. Действие необратимо."
      max-width="440px"
      @close="resetOpen = false"
    >
      <div class="flex justify-end gap-2">
        <button class="btn btn-ghost" @click="resetOpen = false">Отмена</button>
        <button class="btn btn-primary" @click="resetProgress">
          <Icon name="reset" :size="14" />
          Сбросить
        </button>
      </div>
    </BaseModal>

    <DiagnosticFlow ref="diagnosticFlow" :open="diagnosticOpen" @close="diagnosticOpen = false" />
  </div>
</template>
