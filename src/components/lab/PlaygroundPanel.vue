<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { buildSandboxDocument, loadTailwindRuntime, loadVueRouterRuntime, loadVueRuntime, type SandboxLog, type SandboxMessage } from '@/lib/sandbox'
import type { TechId } from '@/types'
import Icon from '@/components/ui/Icon.vue'
import CodeEditor from './CodeEditor.vue'

const code = reactive({
  html: `<div class="card">
  <p class="eyebrow">Свободная песочница</p>
  <h1>Привет, разработчик!</h1>
  <p>Меняй код, переключай режимы и запускай.</p>
  <button id="action">Нажми меня</button>
  <p id="output"></p>
</div>`,
  css: `.card {
  max-width: 420px;
  padding: 24px;
  border-radius: 16px;
  background: linear-gradient(145deg, #f0f9ff, #eef2ff);
  border: 1px solid #c7d2fe;
  font-family: system-ui, sans-serif;
}
.eyebrow { text-transform: uppercase; letter-spacing: .14em; font-size: 10px; color: #6366f1; font-weight: 700; }
h1 { margin: 8px 0; font-size: 22px; color: #1e1b4b; }
button { padding: 8px 14px; border-radius: 8px; border: 0; background: #4f46e5; color: #fff; cursor: pointer; }
#output { color: #4338ca; font-weight: 600; }`,
  js: `const output = document.querySelector('#output')
let count = 0
document.querySelector('#action').addEventListener('click', () => {
  count += 1
  output.textContent = 'Нажатий: ' + count
})`,
})

const activeTab = ref<'html' | 'css' | 'js'>('html')
const useVue = ref(false)
const useTailwind = ref(false)
const iframe = ref<HTMLIFrameElement | null>(null)
const srcdoc = ref('')
const running = ref(false)
const logs = ref<SandboxLog[]>([])
let timer: number | undefined
let runToken = 0

const tech = computed<TechId>(() => {
  if (useVue.value && useTailwind.value) return 'vue-tailwind'
  if (useVue.value) return 'vue'
  if (useTailwind.value) return 'tailwind'
  return 'html'
})

const TABS: Array<{ id: 'html' | 'css' | 'js'; label: string }> = [
  { id: 'html', label: 'HTML' },
  { id: 'css', label: 'CSS' },
  { id: 'js', label: 'JS' },
]

async function run(): Promise<void> {
  if (running.value) return
  running.value = true
  logs.value = []
  const token = ++runToken
  const vueSource = useVue.value ? await loadVueRuntime() : undefined
  const routerSource = useVue.value ? await loadVueRouterRuntime() : undefined
  const tailwindSource = useTailwind.value ? await loadTailwindRuntime() : undefined
  if (token !== runToken) return
  srcdoc.value = buildSandboxDocument({
    html: code.html,
    css: code.css,
    js: code.js,
    tech: tech.value,
    vueSource,
    routerSource,
    tailwindSource: tailwindSource ?? undefined,
  })
  window.clearTimeout(timer)
  timer = window.setTimeout(() => {
    if (token !== runToken) return
    running.value = false
  }, 9000)
}

function onMessage(event: MessageEvent): void {
  if (!iframe.value || event.source !== iframe.value.contentWindow) return
  const data = event.data as SandboxMessage
  if (!data || data.type !== 'dra-sandbox-result') return
  window.clearTimeout(timer)
  running.value = false
  logs.value = data.logs
}

function loadSample(): void {
  if (useVue.value) {
    code.html = '<div id="app"></div>'
    code.css = ''
    code.js = `const { createApp, ref } = Vue

createApp({
  setup() {
    const count = ref(0)
    return { count }
  },
  template: \`
    <button @click="count++" class="rounded-xl bg-emerald-600 px-4 py-2 text-white">
      Кликов: {{ count }}
    </button>
  \`,
}).mount('#app')`
  } else if (useTailwind.value) {
    code.html = `<div class="max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
  <p class="text-xs font-bold uppercase tracking-widest text-teal-600">Tailwind</p>
  <h1 class="mt-2 text-2xl font-bold text-slate-900">Utility-first</h1>
  <p class="mt-1 text-sm text-slate-600">Классы прямо в разметке.</p>
  <button class="mt-4 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700">
    Попробовать
  </button>
</div>`
    code.css = ''
    code.js = ''
  } else {
    code.html = `<div class="card">
  <h1>Чистый HTML/CSS/JS</h1>
  <p>Без фреймворков и утилит.</p>
  <button id="action">Нажми меня</button>
  <p id="output"></p>
</div>`
    code.css = `.card { max-width: 380px; padding: 24px; border-radius: 16px; background: #f8fafc; border: 1px solid #e2e8f0; font-family: system-ui; }
h1 { margin: 0 0 8px; font-size: 20px; }
button { padding: 8px 14px; border-radius: 8px; border: 0; background: #0ea5e9; color: white; cursor: pointer; }
#output { font-weight: 600; color: #0369a1; }`
    code.js = `const output = document.querySelector('#output')
let count = 0
document.querySelector('#action').addEventListener('click', () => {
  output.textContent = 'Нажатий: ' + (++count)
})`
  }
  srcdoc.value = ''
}

function shortcut(event: KeyboardEvent): void {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    event.preventDefault()
    void run()
  }
}

onMounted(() => {
  window.addEventListener('message', onMessage)
  window.addEventListener('keydown', shortcut)
  void run()
})
onBeforeUnmount(() => {
  window.removeEventListener('message', onMessage)
  window.removeEventListener('keydown', shortcut)
  window.clearTimeout(timer)
})
</script>

<template>
  <div class="space-y-4">
    <div class="panel p-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="font-display text-base font-bold text-ink">Свободная песочница</h2>
          <p class="text-[11px] text-ink-mute">HTML, CSS, JavaScript, Tailwind и Vue в изолированной среде.</p>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          <button
            class="rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors"
            :class="useVue ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-500' : 'border-line text-ink-mute hover:text-ink'"
            @click="useVue = !useVue"
          >
            <Icon name="layers" :size="11" class="mr-1 inline" />
            Vue
          </button>
          <button
            class="rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors"
            :class="useTailwind ? 'border-teal-500/40 bg-teal-500/10 text-teal-500' : 'border-line text-ink-mute hover:text-ink'"
            @click="useTailwind = !useTailwind"
          >
            <Icon name="wind" :size="11" class="mr-1 inline" />
            Tailwind
          </button>
          <button class="btn btn-ghost !px-2.5 !py-1.5 text-[11px]" @click="loadSample">
            <Icon name="refresh" :size="11" />
            Пример
          </button>
          <button class="btn btn-primary !px-3 !py-1.5 text-[11px]" :disabled="running" @click="run">
            <Icon :name="running ? 'refresh' : 'play'" :size="11" :class="running ? 'animate-spin' : ''" />
            {{ running ? 'Выполняется…' : 'Запустить' }}
          </button>
        </div>
      </div>
    </div>

    <div class="grid gap-4 xl:grid-cols-2">
      <div class="panel p-3">
        <div class="mb-2 flex gap-1">
          <button
            v-for="tab in TABS"
            :key="tab.id"
            class="rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition-colors"
            :class="activeTab === tab.id ? 'bg-accent/15 text-accent' : 'text-ink-mute hover:bg-surface-2 hover:text-ink'"
            @click="activeTab = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
        <CodeEditor v-if="activeTab === 'html'" v-model="code.html" language="html" min-height="360px" />
        <CodeEditor v-else-if="activeTab === 'css'" v-model="code.css" language="css" min-height="360px" />
        <CodeEditor v-else v-model="code.js" language="javascript" min-height="360px" />
      </div>

      <div class="space-y-3">
        <div class="panel overflow-hidden">
          <div class="flex items-center justify-between border-b border-line px-3 py-2">
            <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Превью</p>
            <span class="chip">{{ useVue ? 'Vue' : '' }}{{ useVue && useTailwind ? ' + ' : '' }}{{ useTailwind ? 'Tailwind' : '' }}{{ !useVue && !useTailwind ? 'Vanilla' : '' }}</span>
          </div>
          <div class="bg-white">
            <iframe
              v-if="srcdoc"
              ref="iframe"
              :srcdoc="srcdoc"
              title="Превью песочницы"
              sandbox="allow-scripts"
              class="h-[420px] w-full border-0"
            />
            <div v-else class="flex h-[420px] flex-col items-center justify-center gap-2 bg-surface-2 text-center">
              <Icon name="terminal" :size="26" class="text-ink-mute" />
              <p class="text-xs text-ink-soft">Запусти код, чтобы увидеть результат.</p>
            </div>
          </div>
        </div>
        <div v-if="logs.length" class="panel p-3">
          <p class="mb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">Консоль</p>
          <div class="max-h-32 space-y-1 overflow-y-auto rounded-lg bg-[#0b1220] p-2 font-mono text-[11px]">
            <p v-for="(log, index) in logs" :key="index" :class="log.level === 'error' ? 'text-rose-400' : log.level === 'warn' ? 'text-amber-300' : 'text-slate-300'">
              {{ log.text }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
