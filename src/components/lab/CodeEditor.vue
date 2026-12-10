<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { basicSetup } from 'codemirror'
import { EditorState, Compartment } from '@codemirror/state'
import { EditorView, keymap } from '@codemirror/view'
import { indentWithTab } from '@codemirror/commands'
import { oneDark } from '@codemirror/theme-one-dark'
import { html } from '@codemirror/lang-html'
import { css } from '@codemirror/lang-css'
import { javascript } from '@codemirror/lang-javascript'
import { json } from '@codemirror/lang-json'
import { vue } from '@codemirror/lang-vue'
import { abbreviationTracker, emmetConfig, EmmetKnownSyntax, expandAbbreviation } from '@emmetio/codemirror6-plugin'
import type { Extension } from '@codemirror/state'

const props = withDefaults(
  defineProps<{
    modelValue: string
    language: string
    minHeight?: string
  }>(),
  { minHeight: '260px' },
)

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const host = ref<HTMLDivElement | null>(null)
let view: EditorView | null = null
const languageCompartment = new Compartment()
const emmetCompartment = new Compartment()
const heightCompartment = new Compartment()

const emmetEnabled = computed(() => ['html', 'tailwind', 'css'].includes(props.language))

/** Быстрые клавиши для мобильных: физического Tab и спецсимволов там нет. */
const quickKeys = [
  { label: 'Tab', insert: '  ' },
  { label: '⏎', insert: '\n' },
  { label: '<', insert: '<' },
  { label: '>', insert: '>' },
  { label: '/', insert: '/' },
  { label: '"', insert: '"' },
  { label: "'", insert: "'" },
  { label: '{', insert: '{}' },
  { label: '(', insert: '()' },
  { label: '[', insert: '[]' },
  { label: '=', insert: '=' },
  { label: ':', insert: ':' },
  { label: ';', insert: ';' },
  { label: '.', insert: '.' },
  { label: '#', insert: '#' },
  { label: '$', insert: '$' },
  { label: '*', insert: '*' },
  { label: '+', insert: '+' },
  { label: '^', insert: '^' },
]

function insertSnippet(text: string): void {
  if (!view) return
  const { from, to } = view.state.selection.main
  view.dispatch({
    changes: { from, to, insert: text },
    selection: { anchor: from + text.length },
  })
  view.focus()
}

/** Разворачивает текущее Emmet-сокращение без клавиши Tab (кнопка на мобильном). */
function expandEmmet(): void {
  if (!view) return
  expandAbbreviation({ state: view.state, dispatch: (transaction) => view?.dispatch(transaction) })
  view.focus()
}

/** Emmet работает в HTML и CSS: сокращение раскрывается по Tab. */
function emmetExtension(language: string): Extension {
  if (language === 'html' || language === 'tailwind') {
    return [emmetConfig.of({ syntax: EmmetKnownSyntax.html }), abbreviationTracker()]
  }
  if (language === 'css') {
    return [emmetConfig.of({ syntax: EmmetKnownSyntax.css }), abbreviationTracker()]
  }
  return []
}

function languageExtension(language: string): Extension {
  switch (language) {
    case 'html':
    case 'tailwind':
      return html()
    case 'css':
      return css()
    case 'json':
      return json()
    case 'vue':
      return vue()
    case 'ts':
    case 'typescript':
      return javascript({ typescript: true })
    default:
      return javascript()
  }
}

const draTheme = EditorView.theme({
  '&': {
    backgroundColor: 'transparent',
    color: 'var(--ink)',
    fontSize: '12.5px',
  },
  '.cm-scroller': {
    fontFamily: 'var(--font-mono)',
    lineHeight: '1.62',
  },
  '.cm-content': {
    padding: '10px 0',
    caretColor: 'var(--accent)',
  },
  '.cm-gutters': {
    backgroundColor: 'transparent',
    border: 'none',
    color: 'var(--code-gutter)',
    fontSize: '11px',
  },
  '.cm-lineNumbers .cm-gutterElement': {
    padding: '0 8px 0 10px',
  },
  '.cm-activeLine': {
    backgroundColor: 'color-mix(in srgb, var(--accent) 6%, transparent)',
  },
  '.cm-activeLineGutter': {
    backgroundColor: 'transparent',
    color: 'var(--accent)',
  },
  '.cm-selectionBackground, &.cm-focused .cm-selectionBackground, ::selection': {
    backgroundColor: 'color-mix(in srgb, var(--accent) 24%, transparent) !important',
  },
  '.cm-cursor, .cm-dropCursor': {
    borderLeftColor: 'var(--accent)',
  },
  '.cm-foldPlaceholder': {
    backgroundColor: 'var(--surface-3)',
    border: 'none',
    color: 'var(--ink-mute)',
  },
  '.cm-tooltip': {
    backgroundColor: 'var(--surface-2)',
    border: '1px solid var(--line)',
    borderRadius: '10px',
    color: 'var(--ink)',
  },
  '.cm-tooltip-autocomplete > ul > li[aria-selected]': {
    backgroundColor: 'color-mix(in srgb, var(--accent) 18%, transparent)',
    color: 'var(--ink)',
  },
})

const updateListener = EditorView.updateListener.of((update) => {
  if (update.docChanged) {
    emit('update:modelValue', update.state.doc.toString())
  }
})

function createView(): void {
  if (!host.value) return
  view = new EditorView({
    parent: host.value,
    state: EditorState.create({
      doc: props.modelValue,
      extensions: [
        basicSetup,
        emmetCompartment.of(emmetExtension(props.language)),
        keymap.of([indentWithTab]),
        oneDark,
        draTheme,
        languageCompartment.of(languageExtension(props.language)),
        heightCompartment.of(EditorView.theme({ '.cm-editor': { minHeight: props.minHeight } })),
        updateListener,
      ],
    }),
  })
}

watch(
  () => props.modelValue,
  (value) => {
    if (!view) return
    const current = view.state.doc.toString()
    if (current === value) return
    view.dispatch({ changes: { from: 0, to: current.length, insert: value } })
  },
)

watch(
  () => props.language,
  (language) => {
    view?.dispatch({ effects: languageCompartment.reconfigure(languageExtension(language)) })
    view?.dispatch({ effects: emmetCompartment.reconfigure(emmetExtension(language)) })
  },
)

watch(
  () => props.minHeight,
  (minHeight) => {
    view?.dispatch({ effects: heightCompartment.reconfigure(EditorView.theme({ '.cm-editor': { minHeight } })) })
  },
)

onMounted(createView)
onBeforeUnmount(() => {
  view?.destroy()
  view = null
})
</script>

<template>
  <div class="editor-shell overflow-hidden rounded-xl border border-line bg-[#0b1220]">
    <div ref="host" class="cm-host" />
    <div class="emmet-bar flex md:hidden" role="toolbar" aria-label="Быстрые клавиши редактора">
      <button
        v-if="emmetEnabled"
        type="button"
        class="emmet-key emmet-expand"
        aria-label="Развернуть Emmet-сокращение"
        @click="expandEmmet"
      >
        Emmet ⇥
      </button>
      <button
        v-for="key in quickKeys"
        :key="key.label"
        type="button"
        class="emmet-key"
        :aria-label="`Вставить ${key.label}`"
        @click="insertSnippet(key.insert)"
      >
        {{ key.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.cm-host :deep(.cm-editor) {
  outline: none;
}
.cm-host :deep(.cm-editor.cm-focused) {
  outline: none;
}
.cm-host :deep(.cm-announced) {
  display: none;
}
.editor-shell :deep(.cm-scroller) {
  overflow: auto;
}

.emmet-bar {
  gap: 4px;
  overflow-x: auto;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: #080e18;
  padding: 6px;
  scrollbar-width: none;
}
.emmet-bar::-webkit-scrollbar {
  display: none;
}

.emmet-key {
  min-width: 34px;
  height: 34px;
  flex-shrink: 0;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.05);
  color: #cbd5e1;
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 1;
  touch-action: manipulation;
}
.emmet-key:active {
  background: rgba(255, 255, 255, 0.16);
}
.emmet-expand {
  border-color: color-mix(in srgb, var(--accent) 45%, transparent);
  background: color-mix(in srgb, var(--accent) 18%, transparent);
  color: var(--accent);
  font-weight: 700;
  padding: 0 10px;
}
</style>
