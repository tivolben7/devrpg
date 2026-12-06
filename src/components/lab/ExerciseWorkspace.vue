<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import type { Exercise } from '@/types'
import { buildSandboxDocument, loadTailwindRuntime, loadVueRouterRuntime, loadVueRuntime, type SandboxLog, type SandboxMessage, type SandboxTestResult } from '@/lib/sandbox'
import { readStorage, writeStorage } from '@/lib/storage'
import { formatDateTime } from '@/lib/date'
import { renderRichText } from '@/lib/markdown'
import { LESSON_BY_ID, EXERCISES } from '@/data/curriculum'
import { useProgressStore } from '@/stores/progress'
import Icon from '@/components/ui/Icon.vue'
import TerritoryBadge from '@/components/ui/TerritoryBadge.vue'
import CodeEditor from './CodeEditor.vue'

const props = defineProps<{ exercise: Exercise }>()

const progress = useProgressStore()
const draftKey = `dra.draft.${props.exercise.id}`
const savedDraft = readStorage<{ html: string; css: string; js: string } | null>(draftKey, null)

const code = reactive({
  html: savedDraft?.html ?? props.exercise.starter.html,
  css: savedDraft?.css ?? props.exercise.starter.css,
  js: savedDraft?.js ?? props.exercise.starter.js,
})

const activeTab = ref<'html' | 'css' | 'js'>('html')
const iframe = ref<HTMLIFrameElement | null>(null)
const srcdoc = ref('')
const running = ref(false)
const results = ref<SandboxTestResult[] | null>(null)
const logs = ref<SandboxLog[]>([])
const timedOut = ref(false)
const hintsRevealed = ref(0)
const lastGain = ref(0)
let timer: number | undefined
let runToken = 0

const passedCount = computed(() => results.value?.filter((result) => result.passed).length ?? 0)
const allPassed = computed(() => Boolean(results.value?.length) && passedCount.value === results.value?.length)
const attempts = computed(() =>
  progress.exerciseAttempts
    .filter((attempt) => attempt.exerciseId === props.exercise.id)
    .slice(-4)
    .reverse(),
)
const alreadyPassed = computed(() => attempts.value.some((attempt) => attempt.passed))
const failedResults = computed(() => (results.value ?? []).filter((result) => !result.passed))
const relatedLesson = computed(() =>
  props.exercise.relatedLessonId ? LESSON_BY_ID.get(props.exercise.relatedLessonId) : undefined,
)
const nextExercise = computed(() => {
  const index = EXERCISES.findIndex((exercise) => exercise.id === props.exercise.id)
  if (index < 0) return undefined
  return EXERCISES[index + 1] ?? EXERCISES[0]
})

const CHECK_ADVICE: Record<string, string> = {
  exists: 'Элемент не найден. Проверь селектор и разметку: тег, класс или id должны совпадать точно, а элемент — быть в нужном месте дерева.',
  count: 'Элементов меньше, чем нужно. Проверь, что повторяющиеся блоки вложены в правильный контейнер и не потеряны при редактировании.',
  text: 'Текст внутри элемента не совпадает. Проверь точную формулировку, регистр и вложенность.',
  attribute: 'Атрибут отсутствует или имеет другое значение. Сверь имя атрибута и его значение с требованием.',
  'css-property': 'Вычисленное CSS-свойство отличается. Убедись, что правило применяется к нужному селектору и не перекрыто более специфичным.',
  'js-call': 'Функция не определена глобально или возвращает не то значение. Проверь имя функции, входные данные и формат результата для всех случаев.',
  'no-console-errors': 'В консоли есть ошибка выполнения. Открой консоль ниже и исправь первую ошибку — остальные часто следствие.',
}

function adviceFor(testId: string): string {
  const test = props.exercise.tests.find((item) => item.id === testId)
  return test ? CHECK_ADVICE[test.check.type] ?? 'Перечитай требование и проверь соответствующую часть кода.' : ''
}

watch(
  code,
  () => writeStorage(draftKey, { html: code.html, css: code.css, js: code.js }),
  { deep: true },
)

const TABS: Array<{ id: 'html' | 'css' | 'js'; label: string; language: string }> = [
  { id: 'html', label: 'HTML', language: 'html' },
  { id: 'css', label: 'CSS', language: 'css' },
  { id: 'js', label: 'JS', language: 'javascript' },
]

async function run(): Promise<void> {
  if (running.value) return
  running.value = true
  results.value = null
  logs.value = []
  timedOut.value = false
  lastGain.value = 0
  const token = ++runToken
  const needsVue = props.exercise.tech === 'vue' || props.exercise.tech === 'vue-tailwind'
  const needsTailwind = props.exercise.tech === 'tailwind' || props.exercise.tech === 'vue-tailwind'
  const vueSource = needsVue ? await loadVueRuntime() : undefined
  const routerSource = needsVue ? await loadVueRouterRuntime() : undefined
  const tailwindSource = needsTailwind ? await loadTailwindRuntime() : undefined
  if (token !== runToken) return
  srcdoc.value = buildSandboxDocument({
    html: code.html,
    css: code.css,
    js: code.js,
    tech: props.exercise.tech,
    tests: props.exercise.tests,
    vueSource,
    routerSource,
    tailwindSource: tailwindSource ?? undefined,
  })
  window.clearTimeout(timer)
  timer = window.setTimeout(() => {
    if (token !== runToken) return
    running.value = false
    timedOut.value = true
    srcdoc.value = ''
  }, 9000)
}

function onMessage(event: MessageEvent): void {
  if (!iframe.value || event.source !== iframe.value.contentWindow) return
  const data = event.data as SandboxMessage
  if (!data || data.type !== 'dra-sandbox-result') return
  window.clearTimeout(timer)
  running.value = false
  results.value = data.results
  logs.value = data.logs
  const passed = data.results.length > 0 && data.results.every((result) => result.passed)
  if (passed) {
    lastGain.value = progress.recordExercise(props.exercise, true, hintsRevealed.value, { ...code }, [], data.results)
  } else {
    progress.recordExercise(
      props.exercise,
      false,
      hintsRevealed.value,
      { ...code },
      data.results.filter((result) => !result.passed).map((result) => result.id),
      data.results,
    )
  }
}

function reset(): void {
  code.html = props.exercise.starter.html
  code.css = props.exercise.starter.css
  code.js = props.exercise.starter.js
  srcdoc.value = ''
  results.value = null
  logs.value = []
  timedOut.value = false
  hintsRevealed.value = 0
  lastGain.value = 0
}

function revealHint(): void {
  if (hintsRevealed.value < props.exercise.hints.length) hintsRevealed.value += 1
}

function shortcut(event: KeyboardEvent): void {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    event.preventDefault()
    void run()
  }
}

onMounted(() => window.addEventListener('message', onMessage))
onMounted(() => window.addEventListener('keydown', shortcut))
onBeforeUnmount(() => {
  window.removeEventListener('message', onMessage)
  window.removeEventListener('keydown', shortcut)
  window.clearTimeout(timer)
})
</script>

<template>
  <div class="space-y-4">
    <div class="panel p-5">
      <div class="flex flex-wrap items-center gap-2">
        <TerritoryBadge :territory-id="exercise.tech" />
        <span class="chip">
          <Icon name="target" :size="11" />
          Сложность {{ exercise.difficulty }} / 5
        </span>
        <span class="chip"><Icon name="spark" :size="11" /> {{ exercise.xp }} XP</span>
        <span v-if="alreadyPassed" class="chip" style="color: var(--ok); border-color: color-mix(in srgb, var(--ok) 35%, transparent); background: color-mix(in srgb, var(--ok) 10%, transparent)">
          <Icon name="check" :size="11" /> Уже решено
        </span>
      </div>
      <h2 class="mt-2.5 font-display text-xl font-bold text-ink">{{ exercise.title }}</h2>
      <p class="mt-1 text-sm leading-relaxed text-ink-soft">{{ exercise.summary }}</p>
      <div class="prose-academy mt-2 !text-[13px]" v-html="renderRichText(exercise.brief)" />
      <div class="mt-3 rounded-xl border border-line bg-surface-2 p-3">
        <p class="mb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Требования</p>
        <ul class="grid gap-1 sm:grid-cols-2">
          <li v-for="requirement in exercise.requirements" :key="requirement" class="flex items-start gap-1.5 text-[11.5px] leading-relaxed text-ink-soft">
            <Icon name="check" :size="11" class="mt-0.5 shrink-0 text-accent" />
            <span v-html="renderRichText(requirement).replace(/^<p>|<\/p>$/g, '')" />
          </li>
        </ul>
      </div>
    </div>

    <div class="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div class="min-w-0 space-y-3">
        <div class="panel p-3">
          <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div class="flex gap-1">
              <button
                v-for="tab in TABS"
                :key="tab.id"
                class="rounded-lg px-2.5 py-2 text-[11px] font-bold transition-colors"
                :class="activeTab === tab.id ? 'bg-accent/15 text-accent' : 'text-ink-mute hover:bg-surface-2 hover:text-ink'"
                @click="activeTab = tab.id"
              >
                {{ tab.label }}
                <span v-if="code[tab.id].trim()" class="ml-1 inline-block h-1 w-1 rounded-full bg-current align-middle" />
              </button>
            </div>
            <div class="flex gap-1.5">
              <button class="btn btn-ghost !px-2.5 !py-1.5 text-[11px]" @click="reset">
                <Icon name="reset" :size="12" />
                Сброс
              </button>
              <button class="btn btn-primary !px-3 !py-1.5 text-[11px]" :disabled="running" @click="run">
                <Icon :name="running ? 'refresh' : 'play'" :size="12" :class="running ? 'animate-spin' : ''" />
                {{ running ? 'Выполняется…' : 'Запустить' }}
                <span class="kbd hidden sm:inline-flex !border-white/20 !bg-white/10 !text-white/70">Ctrl ↵</span>
              </button>
            </div>
          </div>
          <CodeEditor
            v-if="activeTab === 'html'"
            v-model="code.html"
            language="html"
            min-height="300px"
          />
          <CodeEditor
            v-else-if="activeTab === 'css'"
            v-model="code.css"
            language="css"
            min-height="300px"
          />
          <CodeEditor
            v-else
            v-model="code.js"
            language="javascript"
            min-height="300px"
          />
        </div>

        <div class="panel p-4">
          <div class="mb-2 flex items-center justify-between gap-2">
            <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Подсказки</p>
            <span class="font-mono text-[10px] text-ink-mute">{{ hintsRevealed }} / {{ exercise.hints.length }}</span>
          </div>
          <div class="space-y-1.5">
            <div
              v-for="(hint, index) in exercise.hints.slice(0, hintsRevealed)"
              :key="index"
              class="rounded-xl border border-warn/20 bg-warn/5 px-3 py-2 text-[12px] leading-relaxed text-ink-soft"
            >
              <span class="mr-1.5 font-bold text-warn">{{ index + 1 }}.</span>
              <span v-html="renderRichText(hint).replace(/^<p>|<\/p>$/g, '')" />
            </div>
          </div>
          <button
            v-if="hintsRevealed < exercise.hints.length"
            class="btn btn-ghost mt-2.5 !py-1.5 text-[11px]"
            @click="revealHint"
          >
            <Icon name="tip" :size="12" />
            {{ hintsRevealed === 0 ? 'Показать первую подсказку' : 'Следующая подсказка' }}
          </button>
          <p v-else class="mt-2 text-[11px] text-ink-mute">Все подсказки открыты. Решение всё равно за тобой.</p>
        </div>
      </div>

      <div class="min-w-0 space-y-3">
        <div class="panel overflow-hidden">
          <div class="flex items-center justify-between border-b border-line px-3 py-2">
            <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Результат</p>
            <span v-if="results" class="chip" :class="allPassed ? 'chip-accent' : ''">{{ passedCount }} / {{ results.length }} проверок</span>
            <span v-else class="text-[10px] text-ink-mute">ещё не запускалось</span>
          </div>
          <div class="bg-white">
            <iframe
              v-if="srcdoc"
              ref="iframe"
              :srcdoc="srcdoc"
              title="Результат выполнения кода"
              sandbox="allow-scripts"
              class="h-[300px] w-full border-0"
            />
            <div v-else class="flex h-[300px] flex-col items-center justify-center gap-2 bg-surface-2 text-center">
              <Icon name="terminal" :size="26" class="text-ink-mute" />
              <p class="text-xs text-ink-soft">Нажми «Запустить», чтобы увидеть результат.</p>
            </div>
          </div>
        </div>

        <div class="panel p-4">
          <div class="mb-2 flex items-center justify-between">
            <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Автопроверки</p>
            <span v-if="timedOut" class="text-[10px] font-semibold text-danger">Превышено время выполнения</span>
          </div>
          <div class="space-y-1.5">
            <div
              v-for="test in exercise.tests"
              :key="test.id"
              class="flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[11.5px]"
              :class="results
                ? results.find((r) => r.id === test.id)?.passed
                  ? 'border-ok/25 bg-ok/5 text-ink-soft'
                  : 'border-danger/25 bg-danger/5 text-ink-soft'
                : 'border-line bg-surface-2 text-ink-mute'"
            >
              <span
                class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                :class="results
                  ? results.find((r) => r.id === test.id)?.passed
                    ? 'bg-ok/15 text-ok'
                    : 'bg-danger/15 text-danger'
                  : 'bg-surface-3 text-ink-mute'"
              >
                <Icon
                  :name="results ? (results.find((r) => r.id === test.id)?.passed ? 'check' : 'x') : 'clock'"
                  :size="9"
                />
              </span>
              <span class="min-w-0 flex-1">{{ test.description }}</span>
            </div>
          </div>
          <div v-if="allPassed" class="mt-3 rounded-xl border border-ok/25 bg-ok/5 p-3">
            <p class="text-xs font-semibold text-ok">Все проверки пройдены!</p>
            <p class="mt-0.5 text-[11px] text-ink-soft">
              {{ lastGain > 0 ? `Начислено ${lastGain} XP.` : 'Задание уже было решено ранее.' }}
              Навыки обновлены в дереве навыков.
            </p>
            <div class="mt-2 flex flex-wrap gap-1.5">
              <RouterLink v-if="relatedLesson" :to="`/lesson/${relatedLesson.id}`" class="btn btn-ghost !px-2.5 !py-1.5 text-[11px]">
                <Icon name="book" :size="11" />
                К уроку
              </RouterLink>
              <RouterLink v-if="nextExercise" :to="`/laboratory?task=${nextExercise.id}`" class="btn btn-primary !px-2.5 !py-1 text-[11px]">
                Следующее задание
                <Icon name="arrow-right" :size="11" />
              </RouterLink>
            </div>
          </div>
        </div>

        <div v-if="results && !allPassed" class="panel border-warn/30 p-4">
          <div class="mb-2 flex items-center gap-2">
            <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-warn/10 text-warn">
              <Icon name="target" :size="14" />
            </span>
            <div>
              <p class="text-xs font-bold text-ink">Разбор неудачных проверок</p>
              <p class="text-[10px] text-ink-mute">{{ failedResults.length }} из {{ results.length }} пока не пройдены</p>
            </div>
          </div>
          <ul class="space-y-2">
            <li v-for="failed in failedResults" :key="failed.id" class="rounded-xl border border-line bg-surface-2 p-2.5">
              <p class="text-[11.5px] font-semibold text-ink">{{ failed.message ?? failed.id }}</p>
              <p class="mt-1 text-[11px] leading-relaxed text-ink-soft">{{ adviceFor(failed.id) }}</p>
            </li>
          </ul>
          <div class="mt-3 flex flex-wrap items-center gap-2">
            <RouterLink v-if="relatedLesson" :to="`/lesson/${relatedLesson.id}`" class="btn btn-ghost !px-2.5 !py-1.5 text-[11px]">
              <Icon name="book" :size="11" />
              Повторить: {{ relatedLesson.title }}
            </RouterLink>
            <button
              v-if="hintsRevealed < exercise.hints.length"
              class="btn btn-ghost !px-2.5 !py-1.5 text-[11px]"
              @click="revealHint"
            >
              <Icon name="tip" :size="11" />
              Следующая подсказка
            </button>
            <span class="text-[10px] text-ink-mute">Исправь код и запусти снова.</span>
          </div>
        </div>

        <div v-if="logs.length" class="panel p-4">
          <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Консоль</p>
          <div class="max-h-36 space-y-1 overflow-y-auto rounded-lg bg-[#0b1220] p-2.5 font-mono text-[11px]">
            <p
              v-for="(log, index) in logs"
              :key="index"
              :class="log.level === 'error' ? 'text-rose-400' : log.level === 'warn' ? 'text-amber-300' : 'text-slate-300'"
            >
              <span class="text-slate-600">{{ log.level }} ›</span> {{ log.text }}
            </p>
          </div>
        </div>

        <div v-if="attempts.length" class="panel p-4">
          <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">История попыток</p>
          <div class="space-y-1">
            <div v-for="attempt in attempts" :key="attempt.id" class="flex items-center gap-2 text-[11px] text-ink-soft">
              <Icon :name="attempt.passed ? 'check' : 'x'" :size="11" :class="attempt.passed ? 'text-ok' : 'text-danger'" />
              <span>{{ attempt.passed ? 'Успех' : 'Не пройдено' }}</span>
              <span class="text-ink-mute">· попытка {{ attempt.attempts }} · подсказок {{ attempt.hintsUsed }}</span>
              <span class="ml-auto text-[10px] text-ink-mute">{{ formatDateTime(attempt.at) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
