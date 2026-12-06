<script setup lang="ts">
import { computed, ref } from 'vue'
import { highlightInline, highlightLines } from '@/lib/highlight'
import Icon from '@/components/ui/Icon.vue'

interface Blank {
  placeholder: string
  answer: string
  options: string[]
}

const props = defineProps<{
  variant: 'predict' | 'find-bug' | 'order' | 'match' | 'fill'
  prompt: string
  code?: string
  language?: string
  options?: string[]
  correct?: number
  buggyLine?: number
  items?: string[]
  pairs?: { left: string; right: string }[]
  blanks?: Blank[]
  explanation: string
}>()

const META = {
  predict: { label: 'Предскажи результат', icon: 'target' },
  'find-bug': { label: 'Найди ошибку', icon: 'warning' },
  order: { label: 'Расставь порядок', icon: 'sort' },
  match: { label: 'Сопоставь понятия', icon: 'network' },
  fill: { label: 'Заполни пропуски', icon: 'keyboard' },
} as const

const checked = ref(false)
const isCorrect = ref(false)

// predict
const selectedOption = ref<number | null>(null)

// find-bug
const selectedLine = ref<number | null>(null)
const codeLines = computed(() => (props.code ? highlightLines(props.code, props.language ?? 'javascript') : []))

// order
function shuffle<T>(input: T[]): T[] {
  const copy = [...input]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
const orderState = ref<string[]>(shuffle(props.items ?? []))
const dragIndex = ref<number | null>(null)

function onDragStart(index: number): void {
  dragIndex.value = index
}

function onDrop(index: number): void {
  if (dragIndex.value === null || dragIndex.value === index) return
  const copy = [...orderState.value]
  const [moved] = copy.splice(dragIndex.value, 1)
  copy.splice(index, 0, moved)
  orderState.value = copy
  dragIndex.value = null
  checked.value = false
}

// match
const rightOptions = computed(() => shuffle((props.pairs ?? []).map((pair) => pair.right)))
const matchAnswers = ref<Record<number, string>>({})

// fill
const fillAnswers = ref<string[]>(Array.from({ length: props.blanks?.length ?? 0 }, () => ''))
const fillSegments = computed(() => {
  if (!props.code) return []
  const blanks = props.blanks ?? []
  const pattern = blanks.length
    ? new RegExp(`(${blanks.map((blank) => blank.placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`)
    : null
  if (!pattern) return [{ kind: 'text' as const, html: highlightInline(props.code, props.language ?? 'javascript') }]
  const parts = props.code.split(pattern)
  return parts.map((part) => {
    const index = blanks.findIndex((blank) => blank.placeholder === part)
    if (index >= 0) return { kind: 'blank' as const, index }
    return { kind: 'text' as const, html: highlightInline(part, props.language ?? 'javascript') }
  })
})

const answered = computed(() => {
  switch (props.variant) {
    case 'predict':
      return selectedOption.value !== null
    case 'find-bug':
      return selectedLine.value !== null
    case 'order':
      return true
    case 'match':
      return (props.pairs ?? []).every((_, index) => matchAnswers.value[index])
    case 'fill':
      return fillAnswers.value.every((answer) => answer)
    default:
      return false
  }
})

function move(index: number, delta: number): void {
  const next = index + delta
  if (next < 0 || next >= orderState.value.length) return
  const copy = [...orderState.value]
  ;[copy[index], copy[next]] = [copy[next], copy[index]]
  orderState.value = copy
  checked.value = false
}

function check(): void {
  if (!answered.value) return
  let passed = false
  switch (props.variant) {
    case 'predict':
      passed = selectedOption.value === props.correct
      break
    case 'find-bug':
      passed = selectedLine.value === props.buggyLine
      break
    case 'order':
      passed = orderState.value.every((item, index) => item === props.items?.[index])
      break
    case 'match':
      passed = (props.pairs ?? []).every((pair, index) => matchAnswers.value[index] === pair.right)
      break
    case 'fill':
      passed = (props.blanks ?? []).every((blank, index) => fillAnswers.value[index] === blank.answer)
      break
  }
  isCorrect.value = passed
  checked.value = true
}

function reset(): void {
  checked.value = false
  isCorrect.value = false
  if (props.variant === 'predict') selectedOption.value = null
  if (props.variant === 'find-bug') selectedLine.value = null
  if (props.variant === 'order') orderState.value = shuffle(props.items ?? [])
  if (props.variant === 'match') matchAnswers.value = {}
  if (props.variant === 'fill') fillAnswers.value = Array.from({ length: props.blanks?.length ?? 0 }, () => '')
}
</script>

<template>
  <div class="overflow-hidden rounded-2xl border border-line bg-surface-2">
    <div class="flex items-center gap-2 border-b border-line px-4 py-2">
      <span class="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-accent-2">
        <Icon :name="META[variant].icon" :size="12" />
        {{ META[variant].label }}
      </span>
      <span class="ml-auto text-[9px] uppercase tracking-wider text-ink-mute">интерактив</span>
    </div>

    <div class="space-y-3 p-4">
      <p class="text-[13px] font-medium leading-relaxed text-ink">{{ prompt }}</p>

      <!-- Предсказать результат -->
      <template v-if="variant === 'predict'">
        <pre v-if="code" class="overflow-x-auto rounded-xl border border-line bg-surface p-3 font-mono text-[11.5px] leading-relaxed text-ink-soft"><code v-html="highlightInline(code, language ?? 'javascript')" /></pre>
        <div class="grid gap-1.5">
          <button
            v-for="(option, index) in options"
            :key="index"
            class="flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-[11.5px] transition-colors"
            :class="[
              checked
                ? index === props.correct
                  ? 'border-ok/40 bg-ok/10 text-ink'
                  : selectedOption === index
                    ? 'border-danger/40 bg-danger/10 text-ink'
                    : 'border-line bg-surface text-ink-soft'
                : selectedOption === index
                  ? 'border-accent-2/50 bg-accent-2/10 text-ink'
                  : 'border-line bg-surface text-ink-soft hover:border-line-strong hover:text-ink',
            ]"
            @click="!checked && (selectedOption = index)"
          >
            <span class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-current text-[9px] font-bold">
              {{ String.fromCharCode(65 + index) }}
            </span>
            <code class="font-mono">{{ option }}</code>
          </button>
        </div>
      </template>

      <!-- Найти ошибку -->
      <template v-else-if="variant === 'find-bug'">
        <div class="overflow-x-auto rounded-xl border border-line bg-surface py-1.5">
          <button
            v-for="line in codeLines"
            :key="line.number"
            class="flex w-full items-start text-left transition-colors"
            :class="[
              checked && line.number === buggyLine
                ? 'bg-ok/10'
                : selectedLine === line.number
                  ? 'bg-accent-2/15'
                  : 'hover:bg-surface-2',
            ]"
            @click="!checked && (selectedLine = line.number)"
          >
            <span class="w-8 shrink-0 pr-2 text-right font-mono text-[10px] leading-[1.8] text-ink-mute">{{ line.number }}</span>
            <code class="whitespace-pre pr-3 font-mono text-[11.5px] leading-[1.8] text-ink-soft" v-html="line.html" />
            <Icon v-if="checked && line.number === buggyLine" name="check" :size="11" class="ml-auto mr-2 mt-1 shrink-0 text-ok" />
          </button>
        </div>
        <p class="text-[10.5px] text-ink-mute">Нажми на строку, в которой, по-твоему, ошибка.</p>
      </template>

      <!-- Порядок -->
      <template v-else-if="variant === 'order'">
        <ol class="space-y-1.5">
          <li
            v-for="(item, index) in orderState"
            :key="item"
            class="flex cursor-grab items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[11.5px] active:cursor-grabbing"
            :class="[
              checked
                ? item === items?.[index]
                  ? 'border-ok/30 bg-ok/5 text-ink'
                  : 'border-danger/30 bg-danger/5 text-ink'
                : 'border-line bg-surface text-ink-soft',
              dragIndex === index ? 'opacity-50' : '',
            ]"
            draggable="true"
            @dragstart="onDragStart(index)"
            @dragover.prevent
            @drop="onDrop(index)"
          >
            <Icon name="menu" :size="11" class="shrink-0 text-ink-mute" />
            <span class="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-surface-3 font-mono text-[9px] text-ink-mute">{{ index + 1 }}</span>
            <span class="min-w-0 flex-1">{{ item }}</span>
            <button class="p-0.5 text-ink-mute hover:text-ink disabled:opacity-30" :disabled="index === 0 || checked" aria-label="Выше" @click="move(index, -1)">
              <Icon name="chevron-up" :size="11" />
            </button>
            <button class="p-0.5 text-ink-mute hover:text-ink disabled:opacity-30" :disabled="index === orderState.length - 1 || checked" aria-label="Ниже" @click="move(index, 1)">
              <Icon name="chevron-down" :size="11" />
            </button>
          </li>
        </ol>
        <p class="text-[10.5px] text-ink-mute">Перетаскивай элементы мышью или используй стрелки — порядок должен быть логичным.</p>
      </template>

      <!-- Сопоставление -->
      <template v-else-if="variant === 'match'">
        <div class="space-y-1.5">
          <div v-for="(pair, index) in pairs" :key="pair.left" class="grid items-center gap-1.5 sm:grid-cols-2">
            <span class="rounded-lg border border-line bg-surface px-2.5 py-1.5 text-[11.5px] font-medium text-ink">{{ pair.left }}</span>
            <select v-model="matchAnswers[index]" class="input !py-1.5 !text-[11px]" :disabled="checked">
              <option value="" disabled>Выбери соответствие…</option>
              <option v-for="option in rightOptions" :key="option" :value="option">{{ option }}</option>
            </select>
          </div>
        </div>
      </template>

      <!-- Пропуски -->
      <template v-else-if="variant === 'fill'">
        <div class="overflow-x-auto rounded-xl border border-line bg-surface p-3 font-mono text-[11.5px] leading-[2] text-ink-soft">
          <template v-for="(segment, index) in fillSegments" :key="index">
            <template v-if="segment.kind === 'text'">
              <span v-html="segment.html" />
            </template>
            <template v-else>
              <select
                v-model="fillAnswers[segment.index]"
                class="mx-1 inline-block rounded-md border border-accent-2/40 bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-accent-2"
                :disabled="checked"
              >
                <option value="" disabled>___</option>
                <option v-for="option in blanks?.[segment.index]?.options" :key="option" :value="option">{{ option }}</option>
              </select>
            </template>
          </template>
        </div>
      </template>

      <div class="flex flex-wrap items-center gap-2">
        <button v-if="!checked" class="btn btn-primary !px-3 !py-1.5 text-[11px]" :disabled="!answered" @click="check">
          <Icon name="check" :size="12" />
          Проверить
        </button>
        <button v-else class="btn btn-ghost !px-3 !py-1.5 text-[11px]" @click="reset">
          <Icon name="refresh" :size="12" />
          Попробовать снова
        </button>
        <span v-if="!checked && !answered" class="text-[10px] text-ink-mute">Заполни все поля.</span>
      </div>

      <div
        v-if="checked"
        class="rounded-xl border px-3 py-2.5 text-[12px] leading-relaxed"
        :class="isCorrect ? 'border-ok/25 bg-ok/5 text-ink-soft' : 'border-warn/25 bg-warn/5 text-ink-soft'"
      >
        <p class="font-semibold" :class="isCorrect ? 'text-ok' : 'text-warn'">
          {{ isCorrect ? 'Верно. Разбор:' : 'Не совсем. Разбор:' }}
        </p>
        <p class="mt-1">{{ explanation }}</p>
      </div>
    </div>
  </div>
</template>
