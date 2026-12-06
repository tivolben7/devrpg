<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import CodeBlock from './CodeBlock.vue'

const props = defineProps<{
  html: string
  css?: string
  js?: string
  title?: string
}>()

const frame = ref<HTMLIFrameElement | null>(null)
const height = ref(240)
const view = ref<'result' | 'html' | 'css' | 'js'>('result')

const tabs = computed(() => {
  const list: Array<{ id: 'result' | 'html' | 'css' | 'js'; label: string }> = [{ id: 'result', label: 'Результат' }]
  if (props.html) list.push({ id: 'html', label: 'HTML' })
  if (props.css) list.push({ id: 'css', label: 'CSS' })
  if (props.js) list.push({ id: 'js', label: 'JS' })
  return list
})

const activeCode = computed(() => {
  if (view.value === 'html') return { code: props.html, language: 'html' }
  if (view.value === 'css') return { code: props.css ?? '', language: 'css' }
  return { code: props.js ?? '', language: 'javascript' }
})

const srcdoc = computed(() => {
  const safeJs = (props.js ?? '').replace(/<\/script>/gi, '<\\/script>')
  return `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  *, *::before, *::after { box-sizing: border-box; }
  html, body { margin: 0; }
  body { font-family: "Segoe UI", system-ui, sans-serif; color: #1e293b; background: #ffffff; padding: 16px; }
  ${props.css ?? ''}
</style>
</head>
<body>
${props.html}
<script>
  try { ${safeJs} } catch (error) { console.error(error); }
  const notify = () => parent.postMessage({ type: 'dra-demo-height', height: document.documentElement.scrollHeight }, '*');
  window.addEventListener('load', notify);
  if ('ResizeObserver' in window) { new ResizeObserver(notify).observe(document.documentElement); }
  else { setTimeout(notify, 300); }
<\/script>
</body>
</html>`
})

function onMessage(event: MessageEvent): void {
  if (!frame.value || event.source !== frame.value.contentWindow) return
  const data = event.data as { type?: string; height?: number }
  if (data?.type === 'dra-demo-height' && typeof data.height === 'number') {
    height.value = Math.min(560, Math.max(120, data.height + 4))
  }
}

onMounted(() => window.addEventListener('message', onMessage))
onBeforeUnmount(() => window.removeEventListener('message', onMessage))
</script>

<template>
  <div class="overflow-hidden rounded-2xl border border-line">
    <div class="flex items-center justify-between gap-2 border-b border-line bg-surface-2 px-3 py-1.5">
      <div class="flex min-w-0 flex-wrap items-center gap-1">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          class="rounded-md px-2 py-1 text-[10.5px] font-bold transition-colors"
          :class="view === tab.id ? 'bg-accent/15 text-accent' : 'text-ink-mute hover:bg-surface-3 hover:text-ink'"
          @click="view = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>
      <span class="hidden shrink-0 text-[9px] uppercase tracking-wider text-ink-mute sm:inline">изолированная песочница</span>
    </div>

    <iframe
      v-show="view === 'result'"
      ref="frame"
      :srcdoc="srcdoc"
      :title="title ?? 'Интерактивная демонстрация'"
      sandbox="allow-scripts"
      class="w-full border-0 bg-white"
      :style="{ height: `${height}px` }"
      loading="lazy"
    />

    <div v-if="view !== 'result'" class="p-3">
      <CodeBlock :code="activeCode.code" :language="activeCode.language" />
    </div>
  </div>
</template>
