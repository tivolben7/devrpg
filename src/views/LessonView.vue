<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import type { LessonSection } from '@/types'
import {
  LESSON_BY_ID,
  MODULE_BY_ID,
  SKILL_BY_ID,
  TERRITORY_BY_ID,
  adjacentLessons,
} from '@/data/curriculum'
import { useProgressStore } from '@/stores/progress'
import { useSettingsStore } from '@/stores/settings'
import { glossaryForTexts } from '@/lib/glossary'
import Icon from '@/components/ui/Icon.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import TerritoryBadge from '@/components/ui/TerritoryBadge.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import LessonBlock from '@/components/lesson/LessonBlock.vue'
import QuizPanel from '@/components/lesson/QuizPanel.vue'

const route = useRoute()
const progress = useProgressStore()
const settings = useSettingsStore()

const lesson = computed(() => LESSON_BY_ID.get(String(route.params.id)))
const territory = computed(() => (lesson.value ? TERRITORY_BY_ID.get(lesson.value.territoryId) : undefined))
const module = computed(() => (lesson.value ? MODULE_BY_ID.get(lesson.value.moduleId) : undefined))
const neighbors = computed(() => (lesson.value ? adjacentLessons(lesson.value.id) : {}))
const completed = computed(() => (lesson.value ? Boolean(progress.completedLessons[lesson.value.id]) : false))
const favorite = computed(() => (lesson.value ? progress.favorites.includes(lesson.value.id) : false))
const skills = computed(() =>
  (lesson.value?.skills ?? []).map((id) => SKILL_BY_ID.get(id)).filter((skill) => Boolean(skill)),
)
const savedPosition = computed(() => (lesson.value ? progress.lessonPositions[lesson.value.id]?.sectionIndex ?? 0 : 0))

const activeSection = ref(0)
const notes = ref('')
const justCompleted = ref(false)
const showSavedBanner = ref(false)
const sectionEls = ref<HTMLElement[]>([])
let observer: IntersectionObserver | null = null
let noteTimer: number | undefined

function sectionLabel(section: LessonSection): string {
  if (section.title) return section.title
  const labels: Record<LessonSection['type'], string> = {
    text: 'Материал',
    code: 'Пример кода',
    tip: 'Совет',
    warning: 'Важно',
    note: 'Заметка',
    mistake: 'Типичная ошибка',
    table: 'Таблица',
    demo: 'Демонстрация',
    compare: 'Сравнение',
    steps: 'Пошаговый разбор',
    exercise: 'Практика',
    walkthrough: 'Разбор кода',
    playground: 'Интерактивный пример',
    trace: 'Трассировка',
    task: 'Интерактивное задание',
  }
  return labels[section.type]
}

const readingPercent = computed(() =>
  lesson.value?.sections.length ? Math.round(((activeSection.value + 1) / lesson.value.sections.length) * 100) : 0,
)

const beginner = computed(() => settings.isBeginnerMode)

/** Все термины урока для бокового словаря. */
const lessonGlossary = computed(() => {
  const texts: string[] = []
  for (const section of lesson.value?.sections ?? []) {
    if ('body' in section && typeof section.body === 'string') texts.push(section.body)
    if (section.type === 'steps') texts.push(...section.items.map((item) => `${item.title} ${item.body}`))
    if (section.type === 'text' && section.beginnerBody) texts.push(section.beginnerBody)
  }
  return glossaryForTexts(texts)
})

function setupObserver(): void {
  observer?.disconnect()
  sectionEls.value = Array.from(document.querySelectorAll<HTMLElement>('[data-lesson-section]'))
  if (!('IntersectionObserver' in window)) return
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => Number((entry.target as HTMLElement).dataset.lessonSection))
        .filter((value) => Number.isFinite(value))
      if (visible.length) {
        activeSection.value = Math.min(...visible)
        if (lesson.value) progress.saveLessonPosition(lesson.value.id, activeSection.value)
      }
    },
    { rootMargin: '-90px 0px -60% 0px', threshold: [0, 0.2, 0.6] },
  )
  for (const el of sectionEls.value) observer.observe(el)
}

function scrollToSection(index: number): void {
  sectionEls.value[index]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  activeSection.value = index
  if (lesson.value) progress.saveLessonPosition(lesson.value.id, index)
}

function completeLesson(): void {
  if (!lesson.value) return
  const isNew = progress.completeLesson(lesson.value)
  justCompleted.value = isNew
}

function toggleFavorite(): void {
  if (lesson.value) progress.toggleFavorite(lesson.value.id)
}

function onNoteInput(): void {
  window.clearTimeout(noteTimer)
  noteTimer = window.setTimeout(() => {
    if (lesson.value) progress.saveNote(lesson.value.id, notes.value)
  }, 600)
}

function flushNote(): void {
  window.clearTimeout(noteTimer)
  if (lesson.value) progress.saveNote(lesson.value.id, notes.value)
}

watch(
  lesson,
  async (value) => {
    notes.value = value ? progress.notes[value.id] ?? '' : ''
    activeSection.value = savedPosition.value
    showSavedBanner.value = Boolean(value && savedPosition.value > 0 && !completed.value)
    justCompleted.value = false
    await nextTick()
    setupObserver()
  },
  { immediate: true },
)

onMounted(async () => {
  await nextTick()
  setupObserver()
})

onBeforeUnmount(() => {
  observer?.disconnect()
  flushNote()
})
</script>

<template>
  <div v-if="lesson" class="space-y-5">
    <nav class="flex flex-wrap items-center gap-1.5 text-[11px] text-ink-mute" aria-label="Хлебные крошки">
      <RouterLink to="/academy" class="hover:text-ink">Академия</RouterLink>
      <Icon name="chevron-right" :size="11" />
      <RouterLink v-if="territory" :to="`/academy?tech=${territory.id}`" class="hover:text-ink">{{ territory.title }}</RouterLink>
      <Icon name="chevron-right" :size="11" />
      <span v-if="module" class="truncate">{{ module.title }}</span>
    </nav>

    <header class="panel relative overflow-hidden p-5 sm:p-7">
      <div class="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
      <div class="relative">
        <div class="flex flex-wrap items-center gap-2">
          <TerritoryBadge v-if="territory" :territory-id="territory.id" />
          <span v-if="module" class="chip">{{ module.title }}</span>
          <span class="chip"><Icon name="clock" :size="11" /> {{ lesson.duration }} мин</span>
          <span class="chip"><Icon name="spark" :size="11" /> {{ lesson.xp }} XP</span>
          <span v-if="completed" class="chip" style="color: var(--ok); border-color: color-mix(in srgb, var(--ok) 35%, transparent); background: color-mix(in srgb, var(--ok) 10%, transparent)">
            <Icon name="check" :size="11" /> Завершён
          </span>
        </div>
        <div class="mt-3 flex flex-wrap items-start justify-between gap-3">
          <div class="min-w-0">
            <h1 class="font-display text-2xl font-black tracking-tight text-ink sm:text-3xl">{{ lesson.title }}</h1>
            <p class="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-soft">{{ lesson.summary }}</p>
          </div>
          <button
            class="btn btn-ghost !p-2"
            :aria-label="favorite ? 'Убрать из избранного' : 'Добавить в избранное'"
            :class="favorite ? '!text-warn' : ''"
            @click="toggleFavorite"
          >
            <Icon name="bookmark" :size="17" />
          </button>
        </div>

        <div class="mt-4 rounded-2xl border border-line bg-surface-2/60 p-4">
          <p class="mb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Цели обучения</p>
          <ul class="grid gap-1.5 sm:grid-cols-2">
            <li v-for="goal in lesson.goals" :key="goal" class="flex items-start gap-2 text-[12px] leading-relaxed text-ink-soft">
              <Icon name="check" :size="12" class="mt-0.5 shrink-0 text-ok" />
              {{ goal }}
            </li>
          </ul>
        </div>
      </div>
    </header>

    <div
      v-if="beginner"
      class="flex items-center gap-2 rounded-2xl border border-accent-3/25 bg-accent-3/5 px-4 py-2.5 text-xs text-ink-soft"
    >
      <Icon name="sparkles" :size="14" class="shrink-0 text-accent-3" />
      Режим «с нуля»: незнакомые термины объясняются под материалом, а словарь урока доступен справа.
    </div>

    <div v-if="showSavedBanner" class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-accent/25 bg-accent/5 px-4 py-2.5">
      <p class="text-xs text-ink-soft">Ты останавливался на разделе {{ savedPosition + 1 }}. Продолжить с этого места?</p>
      <button class="btn btn-ghost !py-1.5 text-[11px]" @click="scrollToSection(savedPosition); showSavedBanner = false">
        Перейти к разделу
      </button>
    </div>

    <div class="grid gap-5 lg:grid-cols-[minmax(0,1fr)_290px]">
      <div class="min-w-0 space-y-5">
        <details class="panel p-4 lg:hidden">
          <summary class="cursor-pointer text-xs font-semibold text-ink">Содержание урока</summary>
          <ol class="mt-2 space-y-1">
            <li v-for="(section, index) in lesson.sections" :key="index">
              <button class="w-full rounded-lg px-2 py-1 text-left text-[11px] text-ink-soft hover:bg-surface-2" @click="scrollToSection(index)">
                {{ index + 1 }}. {{ sectionLabel(section) }}
              </button>
            </li>
          </ol>
        </details>

        <article
          :class="settings.lessonFontSize === 'large' ? 'text-[16px]' : ''"
          class="panel space-y-7 p-5 sm:p-7"
        >
          <div
            v-for="(section, index) in lesson.sections"
            :key="index"
            :data-lesson-section="index"
            class="scroll-mt-24"
          >
            <LessonBlock :section="section" :beginner="beginner" />
          </div>

          <QuizPanel v-if="lesson.quiz.length" :lesson="lesson" :quiz="lesson.quiz" />

          <div class="rounded-2xl border p-5" :class="completed ? 'border-ok/30 bg-ok/5' : 'border-accent/25 bg-accent/5'">
            <div v-if="!completed">
              <h2 class="font-display text-base font-bold text-ink">Урок пройден?</h2>
              <p class="mt-1 text-xs leading-relaxed text-ink-soft">
                Заверши урок, когда разобрался с материалом и ответил на вопросы самопроверки.
                Навыки подтверждаются квизами и практикой, а не кнопкой.
              </p>
              <button class="btn btn-primary mt-3 max-w-full whitespace-normal text-center leading-snug" @click="completeLesson">
                <Icon name="check" :size="15" class="shrink-0" />
                Завершить урок и получить {{ lesson.xp }} XP
              </button>
            </div>
            <div v-else class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-2.5">
                <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-ok/15 text-ok">
                  <Icon name="check" :size="18" />
                </span>
                <div>
                  <p class="text-sm font-semibold text-ink">Урок завершён</p>
                  <p class="text-[11px] text-ink-soft">{{ justCompleted ? `Начислено ${lesson.xp} XP` : 'Прогресс сохранён' }}</p>
                </div>
              </div>
              <RouterLink v-if="neighbors.next" :to="`/lesson/${neighbors.next.id}`" class="btn btn-primary !py-2 text-xs">
                Следующий урок
                <Icon name="arrow-right" :size="13" />
              </RouterLink>
            </div>
          </div>
        </article>

        <div class="flex flex-wrap items-center justify-between gap-3">
          <RouterLink v-if="neighbors.prev" :to="`/lesson/${neighbors.prev.id}`" class="btn btn-ghost">
            <Icon name="arrow-left" :size="14" />
            <span class="max-w-[220px] truncate">{{ neighbors.prev.title }}</span>
          </RouterLink>
          <span v-else />
          <RouterLink v-if="neighbors.next" :to="`/lesson/${neighbors.next.id}`" class="btn btn-ghost">
            <span class="max-w-[220px] truncate">{{ neighbors.next.title }}</span>
            <Icon name="arrow-right" :size="14" />
          </RouterLink>
        </div>
      </div>

      <aside class="space-y-4 lg:sticky lg:top-20 lg:self-start">
        <div class="panel p-4">
          <div class="mb-2 flex items-center justify-between gap-2">
            <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Режим объяснения</p>
            <Icon name="eye" :size="12" class="text-ink-mute" />
          </div>
          <div class="grid grid-cols-2 gap-1.5">
            <button
              class="rounded-lg border px-2 py-2 text-[11px] font-medium"
              :class="!beginner ? 'border-accent/40 bg-accent/10 text-accent' : 'border-line text-ink-soft'"
              @click="settings.setExplanationMode('standard')"
            >
              Базовый
            </button>
            <button
              class="rounded-lg border px-2 py-2 text-[11px] font-medium"
              :class="beginner ? 'border-accent-3/40 bg-accent-3/10 text-accent-3' : 'border-line text-ink-soft'"
              @click="settings.setExplanationMode('beginner')"
            >
              С нуля
            </button>
          </div>
          <p class="mt-1.5 text-[10px] leading-relaxed text-ink-mute">
            «С нуля» добавляет пояснения терминов и развёрнутые объяснения.
          </p>
        </div>

        <details v-if="lessonGlossary.length" class="panel p-4">
          <summary class="cursor-pointer text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">
            Словарь урока · {{ lessonGlossary.length }}
          </summary>
          <dl class="mt-2.5 space-y-2">
            <div v-for="entry in lessonGlossary" :key="entry.term">
              <dt class="font-mono text-[10.5px] font-bold text-ink">{{ entry.term }}</dt>
              <dd class="mt-0.5 text-[10.5px] leading-relaxed text-ink-soft">{{ entry.explanation }}</dd>
            </div>
          </dl>
        </details>

        <div class="panel hidden p-4 lg:block">
          <div class="mb-2 flex items-center justify-between">
            <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Содержание</p>
            <span class="font-mono text-[10px] text-ink-mute">{{ readingPercent }}%</span>
          </div>
          <ProgressBar :value="readingPercent" :height="4" class="mb-2.5" />
          <ol class="max-h-[42vh] space-y-0.5 overflow-y-auto pr-1">
            <li v-for="(section, index) in lesson.sections" :key="index">
              <button
                class="w-full rounded-lg px-2 py-1.5 text-left text-[11px] leading-snug transition-colors"
                :class="activeSection === index ? 'bg-accent/10 font-semibold text-accent' : 'text-ink-soft hover:bg-surface-2 hover:text-ink'"
                @click="scrollToSection(index)"
              >
                {{ index + 1 }}. {{ sectionLabel(section) }}
              </button>
            </li>
          </ol>
        </div>

        <div v-if="skills.length" class="panel p-4">
          <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Навыки урока</p>
          <div class="space-y-1.5">
            <div v-for="skill in skills" :key="skill!.id" class="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface-2 px-2.5 py-1.5">
              <span class="truncate text-[11px] font-medium text-ink">{{ skill!.name }}</span>
              <span class="h-1.5 w-1.5 shrink-0 rounded-full" :style="{ background: (progress.skillLevels[skill!.id] ?? 0) >= 2 ? 'var(--ok)' : (progress.skillLevels[skill!.id] ?? 0) === 1 ? 'var(--accent)' : 'var(--ink-mute)' }" />
            </div>
          </div>
        </div>

        <div class="panel p-4">
          <div class="mb-2 flex items-center justify-between gap-2">
            <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Мои заметки</p>
            <Icon name="note" :size="13" class="text-ink-mute" />
          </div>
          <textarea
            v-model="notes"
            rows="6"
            class="input resize-y !text-[12px] leading-relaxed"
            placeholder="Ключевые мысли, вопросы, что осталось непонятным…"
            @input="onNoteInput"
            @blur="flushNote"
          />
          <p class="mt-1.5 text-[10px] text-ink-mute">Заметки сохраняются автоматически.</p>
        </div>

        <div class="panel p-4">
          <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Удобство чтения</p>
          <div class="grid grid-cols-2 gap-1.5">
            <button
              class="rounded-lg border px-2 py-1.5 text-[11px] font-medium"
              :class="settings.lessonFontSize === 'normal' ? 'border-accent/40 bg-accent/10 text-accent' : 'border-line text-ink-soft'"
              @click="settings.setLessonFontSize('normal')"
            >
              Обычный
            </button>
            <button
              class="rounded-lg border px-2 py-1.5 text-[11px] font-medium"
              :class="settings.lessonFontSize === 'large' ? 'border-accent/40 bg-accent/10 text-accent' : 'border-line text-ink-soft'"
              @click="settings.setLessonFontSize('large')"
            >
              Крупный
            </button>
          </div>
        </div>
      </aside>
    </div>
  </div>

  <EmptyState
    v-else
    icon="book"
    title="Урок не найден"
    description="Возможно, ссылка устарела. Вернись в академию и выбери материал из программы."
  >
    <RouterLink to="/academy" class="btn btn-primary">В академию</RouterLink>
  </EmptyState>
</template>
