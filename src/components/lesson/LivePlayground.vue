<script setup lang="ts">
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { buildSandboxDocument, loadTailwindRuntime, loadVueRouterRuntime, loadVueRuntime } from '@/lib/sandbox'
import type { TechId } from '@/types'
import Icon from '@/components/ui/Icon.vue'
import CodeEditor from '@/components/lab/CodeEditor.vue'

const props = defineProps<{
  language: string
  html?: string
  css?: string
  js?: string
  note?: string
}>()

const initial = {
  html: props.html ?? '',
  css: props.css ?? '',
  js: props.js ?? '',
}
const code = reactive({ ...initial })

const TABS = [
  { id: 'html' as const, label: 'HTML' },
  { id: 'css' as const, label: 'CSS' },
  { id: 'js' as const, label: 'JS' },
]
const activeTab = ref<'html' | 'css' | 'js'>(
  props.language === 'js' || props.language === 'javascript' || props.language === 'vue'
    ? 'js'
    : props.language === 'css'
      ? 'css'
      : 'html',
)

const srcdoc = ref('')
const building = ref(false)
let timer: number | undefined
let token = 0

const tech = computed<TechId>(() => {
  if (props.language === 'vue') return 'vue'
  if (props.language === 'tailwind') return 'tailwind'
  return 'html'
})

const runtimeLabel = computed(() =>
  tech.value === 'vue' ? 'Vue' : tech.value === 'tailwind' ? 'Tailwind' : 'HTML / CSS / JS',
)

async function run(): Promise<void> {
  const current = ++token
  building.value = true
  const vueSource = tech.value === 'vue' ? await loadVueRuntime() : undefined
  const routerSource = tech.value === 'vue' ? await loadVueRouterRuntime() : undefined
  const tailwindSource = tech.value === 'tailwind' ? await loadTailwindRuntime() : undefined
  if (current !== token) return
  srcdoc.value = buildSandboxDocument({
    html: code.html || '<div id="app"></div>',
    css: code.css,
    js: code.js,
    tech: tech.value,
    vueSource,
    routerSource,
    tailwindSource: tailwindSource ?? undefined,
  })
  building.value = false
}

watch(
  code,
  () => {
    window.clearTimeout(timer)
    timer = window.setTimeout(() => void run(), 650)
  },
  { deep: true },
)

function reset(): void {
  code.html = initial.html
  code.css = initial.css
  code.js = initial.js
}

void run()

onBeforeUnmount(() => window.clearTimeout(timer))
</script>

<template>
  <div class="overflow-hidden rounded-2xl border border-line bg-surface-2">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2">
      <span class="flex items-center gap-2 text-[11px] font-medium text-ink-soft">
        <span class="relative flex h-2 w-2">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
          <span class="relative inline-flex h-2 w-2 rounded-full bg-ok" />
        </span>
        Интерактивный пример · {{ runtimeLabel }}
      </span>
      <div class="flex items-center gap-1.5">
        <button class="btn btn-ghost !px-2 !py-1 text-[10px]" @click="reset">
          <Icon name="reset" :size="11" />
          Сбросить
        </button>
      </div>
    </div>

    <div class="grid min-w-0 gap-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div class="min-w-0 border-b border-line p-3 lg:border-b-0 lg:border-r">
        <div class="mb-2 flex gap-1">
          <button
            v-for="tab in TABS"
            :key="tab.id"
            class="rounded-lg px-2.5 py-1 text-[10.5px] font-bold transition-colors"
            :class="activeTab === tab.id ? 'bg-accent/15 text-accent' : 'text-ink-mute hover:bg-surface-3 hover:text-ink'"
            @click="activeTab = tab.id"
          >
            {{ tab.label }}
          </button>
          <span class="ml-auto hidden self-center font-mono text-[9px] text-ink-mute sm:inline">измени код → результат обновится</span>
        </div>
        <CodeEditor v-if="activeTab === 'html'" v-model="code.html" language="html" min-height="190px" />
        <CodeEditor v-else-if="activeTab === 'css'" v-model="code.css" language="css" min-height="190px" />
        <CodeEditor v-else v-model="code.js" :language="language === 'vue' ? 'javascript' : 'javascript'" min-height="190px" />
      </div>

      <div class="flex min-w-0 flex-col">
        <div class="flex items-center justify-between border-b border-line px-3 py-1.5">
          <span class="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-mute">Результат</span>
          <span v-if="building" class="text-[10px] text-accent">сборка…</span>
        </div>
        <iframe
          v-if="srcdoc"
          :srcdoc="srcdoc"
          title="Живой результат примера"
          sandbox="allow-scripts"
          class="h-[240px] w-full flex-1 border-0 bg-white"
        />
        <div v-else class="flex h-[240px] items-center justify-center bg-surface-2 text-xs text-ink-mute">
          Подготовка примера…
        </div>
      </div>
    </div>

    <p v-if="note" class="border-t border-line px-4 py-2 text-[11px] leading-relaxed text-ink-mute">{{ note }}</p>
  </div>
</template>
