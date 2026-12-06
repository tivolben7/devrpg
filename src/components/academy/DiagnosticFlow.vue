<script setup lang="ts">
import { computed, ref } from 'vue'
import { DIAGNOSTICS, GOALS } from '@/data/diagnostics'
import { useProgressStore } from '@/stores/progress'
import { TERRITORY_BY_ID } from '@/data/curriculum'
import type { DiagnosticResult } from '@/types'
import Icon from '@/components/ui/Icon.vue'
import BaseModal from '@/components/ui/BaseModal.vue'

const props = withDefaults(defineProps<{ open: boolean; firstRun?: boolean }>(), { firstRun: false })
const emit = defineEmits<{ close: [] }>()

const progress = useProgressStore()
const step = ref<'goal' | 'questions' | 'results'>('goal')
const goal = ref(progress.onboarding.goal || 'from-zero')
const answers = ref<Record<string, number | null>>({})
const results = ref<Partial<Record<string, DiagnosticResult>>>({})

const questions = computed(() =>
  DIAGNOSTICS.flatMap((set) => set.questions.map((question) => ({ ...question, tech: set.tech }))),
)
const answeredCount = computed(
  () => questions.value.filter((question) => answers.value[question.id] !== undefined && answers.value[question.id] !== null).length,
)
const allAnswered = computed(() => answeredCount.value === questions.value.length)

const selectedGoal = computed(() => GOALS.find((item) => item.id === goal.value))

function choose(questionId: string, option: number): void {
  answers.value[questionId] = option
}

function evaluate(): void {
  if (!allAnswered.value) return
  const next: Partial<Record<string, DiagnosticResult>> = {}
  for (const set of DIAGNOSTICS) {
    const correct = set.questions.filter((question) => answers.value[question.id] === question.correct).length
    const score = Math.round((correct / set.questions.length) * 100)
    next[set.tech] = progress.recordDiagnostic(set.tech, score)
  }
  results.value = next
  progress.completeOnboarding(goal.value)
  step.value = 'results'
}

function close(): void {
  emit('close')
}

function open(): void {
  step.value = 'goal'
  results.value = {}
  answers.value = {}
}

defineExpose({ open })

const summary = computed(() =>
  DIAGNOSTICS.map((set) => {
    const result = results.value[set.tech]
    const territory = TERRITORY_BY_ID.get(set.tech)
    return {
      set,
      result,
      territory,
      label: !result
        ? 'Не проверено'
        : result.level === 'confident'
          ? 'Уверенно владеешь'
          : result.level === 'basic'
            ? 'Есть база'
            : 'Начнём с основ',
    }
  }),
)
</script>

<template>
  <BaseModal
    :open="props.open"
    :title="step === 'goal' ? 'Входная диагностика' : step === 'questions' ? 'Проверка знаний' : 'Результаты диагностики'"
    :subtitle="step === 'goal'
      ? 'Выбери цель и отметь, что тебе уже знакомо. Программа адаптируется: уже освоенные темы не придётся проходить заново без подтверждения.'
      : step === 'questions'
        ? 'Ответь на вопросы. Не угадывай — диагностика нужна тебе, а не оценке.'
        : 'Программа учтёт результаты. Ниже — как это повлияло на стартовые навыки.'"
    max-width="720px"
    @close="close"
  >
    <div v-if="step === 'goal'" class="space-y-4">
      <div class="grid gap-2 sm:grid-cols-2">
        <button
          v-for="item in GOALS"
          :key="item.id"
          class="rounded-2xl border p-3.5 text-left transition-colors"
          :class="goal === item.id ? 'border-accent/50 bg-accent/10' : 'border-line bg-surface-2 hover:border-line-strong'"
          @click="goal = item.id"
        >
          <span class="flex items-center gap-2">
            <span
              class="flex h-6 w-6 items-center justify-center rounded-lg"
              :class="goal === item.id ? 'bg-accent/15 text-accent' : 'bg-surface-3 text-ink-mute'"
            >
              <Icon :name="goal === item.id ? 'check' : 'compass'" :size="13" />
            </span>
            <span class="text-sm font-semibold text-ink">{{ item.label }}</span>
          </span>
          <span class="mt-1 block text-[11px] leading-relaxed text-ink-soft">{{ item.description }}</span>
        </button>
      </div>
      <div class="rounded-xl border border-line bg-surface-2 p-3 text-[11px] leading-relaxed text-ink-soft">
        <strong class="text-ink">Как это работает.</strong>
        Диагностика включает по три вопроса для HTML, CSS и JavaScript. Уверенные ответы поднимут стартовый уровень
        связанных навыков, но не откроют сложные темы: фундамент всё равно подтверждается практикой.
      </div>
      <div class="flex justify-end gap-2">
        <button class="btn btn-ghost" @click="close">Позже</button>
        <button class="btn btn-primary" @click="step = 'questions'">
          Начать диагностику
          <Icon name="arrow-right" :size="14" />
        </button>
      </div>
    </div>

    <div v-else-if="step === 'questions'" class="space-y-5">
      <div class="flex items-center justify-between gap-3">
        <span class="chip chip-accent">{{ answeredCount }} / {{ questions.length }} отвечено</span>
        <span class="text-[11px] text-ink-mute">Цель: {{ selectedGoal?.label }}</span>
      </div>

      <div v-for="set in DIAGNOSTICS" :key="set.tech" class="rounded-2xl border border-line bg-surface-2/40 p-4">
        <div class="mb-3 flex items-center gap-2">
          <span
            class="flex h-7 w-7 items-center justify-center rounded-lg border"
            :style="{
              color: TERRITORY_BY_ID.get(set.tech)?.accent,
              borderColor: `color-mix(in srgb, ${TERRITORY_BY_ID.get(set.tech)?.color} 30%, transparent)`,
              background: `color-mix(in srgb, ${TERRITORY_BY_ID.get(set.tech)?.color} 10%, transparent)`,
            }"
          >
            <Icon :name="TERRITORY_BY_ID.get(set.tech)?.icon ?? 'code'" :size="14" />
          </span>
          <div>
            <p class="text-sm font-bold text-ink">{{ set.title }}</p>
            <p class="text-[10px] text-ink-mute">{{ set.description }}</p>
          </div>
        </div>

        <div class="space-y-3">
          <div v-for="(question, index) in set.questions" :key="question.id">
            <p class="mb-1.5 text-[12.5px] font-medium text-ink">{{ index + 1 }}. {{ question.question }}</p>
            <div class="grid gap-1 sm:grid-cols-2">
              <button
                v-for="(option, optionIndex) in question.options"
                :key="optionIndex"
                class="rounded-lg border px-2.5 py-1.5 text-left text-[11.5px] transition-colors"
                :class="answers[question.id] === optionIndex
                  ? 'border-accent/50 bg-accent/10 text-ink'
                  : 'border-line bg-surface text-ink-soft hover:border-line-strong hover:text-ink'"
                @click="choose(question.id, optionIndex)"
              >
                {{ option }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="flex justify-between gap-2">
        <button class="btn btn-ghost" @click="step = 'goal'">
          <Icon name="arrow-left" :size="14" />
          Назад
        </button>
        <button class="btn btn-primary" :disabled="!allAnswered" @click="evaluate">
          <Icon name="check" :size="14" />
          Показать результаты
        </button>
      </div>
      <p v-if="!allAnswered" class="text-right text-[10px] text-ink-mute">Ответь на все вопросы, чтобы завершить.</p>
    </div>

    <div v-else class="space-y-4">
      <div class="grid gap-2 sm:grid-cols-3">
        <div v-for="item in summary" :key="item.set.tech" class="rounded-2xl border border-line bg-surface-2 p-3 text-center">
          <span
            class="mx-auto flex h-9 w-9 items-center justify-center rounded-xl border"
            :style="{
              color: item.territory?.accent,
              borderColor: `color-mix(in srgb, ${item.territory?.color} 30%, transparent)`,
              background: `color-mix(in srgb, ${item.territory?.color} 10%, transparent)`,
            }"
          >
            <Icon :name="item.territory?.icon ?? 'code'" :size="16" />
          </span>
          <p class="mt-1.5 text-xs font-bold text-ink">{{ item.set.title }}</p>
          <p class="font-display text-lg font-black text-ink">{{ item.result ? `${item.result.score}%` : '—' }}</p>
          <p class="text-[10px] leading-tight text-ink-mute">{{ item.label }}</p>
        </div>
      </div>

      <div class="rounded-xl border border-line bg-surface-2 p-3 text-[11px] leading-relaxed text-ink-soft">
        <strong class="text-ink">Что дальше.</strong>
        Цель «{{ selectedGoal?.label }}» сохранена. Если ты показал уверенный результат по технологии,
        стартовый уровень её навыков уже учитывает это. Но подтверждение навыка всё равно приходит через квизы и практику:
        пропуск без проверки невозможен.
      </div>

      <div class="flex flex-wrap justify-end gap-2">
        <button class="btn btn-ghost" @click="step = 'questions'">
          <Icon name="refresh" :size="14" />
          Перепройти
        </button>
        <RouterLink to="/academy" class="btn btn-primary" @click="close">
          Перейти к обучению
          <Icon name="arrow-right" :size="14" />
        </RouterLink>
      </div>
    </div>
  </BaseModal>
</template>
