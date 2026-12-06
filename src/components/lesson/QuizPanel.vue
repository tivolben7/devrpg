<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Lesson, QuizQuestion } from '@/types'
import { useProgressStore } from '@/stores/progress'
import Icon from '@/components/ui/Icon.vue'

const props = defineProps<{
  lesson: Lesson
  quiz: QuizQuestion[]
}>()

const progress = useProgressStore()
const answers = ref<Record<string, number | null>>({})
const submitted = ref(false)
const score = ref(0)
const gained = ref(0)

const allAnswered = computed(() => props.quiz.every((question) => answers.value[question.id] !== undefined && answers.value[question.id] !== null))

function choose(questionId: string, optionIndex: number): void {
  if (submitted.value) return
  answers.value[questionId] = optionIndex
}

function submit(): void {
  if (!allAnswered.value || submitted.value) return
  const correct = props.quiz.filter((question) => answers.value[question.id] === question.correct).length
  score.value = correct
  gained.value = progress.recordQuiz(props.lesson, correct, props.quiz.length, answers.value)
  submitted.value = true
}

function retry(): void {
  answers.value = {}
  submitted.value = false
  score.value = 0
  gained.value = 0
}

function isCorrect(question: QuizQuestion): boolean {
  return answers.value[question.id] === question.correct
}
</script>

<template>
  <section class="panel p-5 sm:p-6">
    <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2.5">
        <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-2/10 text-accent-2">
          <Icon name="target" :size="16" />
        </span>
        <div>
          <h2 class="font-display text-base font-bold text-ink">Самопроверка</h2>
          <p class="text-[11px] text-ink-mute">{{ quiz.length }} вопросов · без ограничения времени</p>
        </div>
      </div>
      <span v-if="submitted" class="chip chip-accent">{{ score }} / {{ quiz.length }} верно<span v-if="gained"> · +{{ gained }} XP</span></span>
    </div>

    <div class="space-y-5">
      <div v-for="(question, qIndex) in quiz" :key="question.id">
        <p class="mb-2.5 text-sm font-semibold text-ink">
          <span class="mr-1.5 font-mono text-[11px] text-ink-mute">{{ qIndex + 1 }}.</span>
          {{ question.question }}
        </p>
        <div class="grid gap-1.5">
          <button
            v-for="(option, oIndex) in question.options"
            :key="oIndex"
            class="flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-[13px] transition-colors"
            :class="[
              submitted
                ? oIndex === question.correct
                  ? 'border-ok/40 bg-ok/10 text-ink'
                  : answers[question.id] === oIndex
                    ? 'border-danger/40 bg-danger/10 text-ink'
                    : 'border-line bg-surface-2 text-ink-soft'
                : answers[question.id] === oIndex
                  ? 'border-accent/50 bg-accent/10 text-ink'
                  : 'border-line bg-surface-2 text-ink-soft hover:border-line-strong hover:text-ink',
            ]"
            @click="choose(question.id, oIndex)"
          >
            <span
              class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold"
              :class="answers[question.id] === oIndex ? 'border-current' : 'border-line-strong'"
            >
              {{ String.fromCharCode(65 + oIndex) }}
            </span>
            <span class="min-w-0 flex-1">{{ option }}</span>
            <Icon v-if="submitted && oIndex === question.correct" name="check" :size="14" class="shrink-0 text-ok" />
            <Icon v-else-if="submitted && answers[question.id] === oIndex" name="x" :size="14" class="shrink-0 text-danger" />
          </button>
        </div>
        <p
          v-if="submitted"
          class="mt-2 rounded-xl border px-3 py-2 text-[12px] leading-relaxed"
          :class="isCorrect(question) ? 'border-ok/25 bg-ok/5 text-ink-soft' : 'border-warn/25 bg-warn/5 text-ink-soft'"
        >
          <strong :class="isCorrect(question) ? 'text-ok' : 'text-warn'">{{ isCorrect(question) ? 'Верно.' : 'Разберём.' }}</strong>
          {{ question.explanation }}
        </p>
      </div>
    </div>

    <div class="mt-5 flex flex-wrap items-center gap-2">
      <button v-if="!submitted" class="btn btn-primary" :disabled="!allAnswered" @click="submit">
        <Icon name="check" :size="15" />
        Проверить ответы
      </button>
      <button v-else class="btn btn-ghost" @click="retry">
        <Icon name="refresh" :size="15" />
        Попробовать снова
      </button>
      <span v-if="!submitted && !allAnswered" class="text-[11px] text-ink-mute">Ответь на все вопросы, чтобы проверить.</span>
    </div>
  </section>
</template>
