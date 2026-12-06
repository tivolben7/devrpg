<script setup lang="ts">
import { computed, ref } from 'vue'
import { highlightLines, languageLabel } from '@/lib/highlight'
import Icon from '@/components/ui/Icon.vue'

const props = withDefaults(
  defineProps<{
    code: string
    language: string
    title?: string
    caption?: string
    highlight?: number[]
    showLineNumbers?: boolean
  }>(),
  { highlight: () => [], showLineNumbers: true },
)

const copied = ref(false)
const lines = computed(() => highlightLines(props.code, props.language))
const highlighted = computed(() => new Set(props.highlight))
const label = computed(() => languageLabel(props.language))

async function copy(): Promise<void> {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    window.setTimeout(() => (copied.value = false), 1600)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <figure class="code-block">
    <div class="code-block__header">
      <div class="flex min-w-0 items-center gap-2">
        <span class="flex gap-1" aria-hidden="true">
          <span class="h-2 w-2 rounded-full bg-danger/60" />
          <span class="h-2 w-2 rounded-full bg-warn/60" />
          <span class="h-2 w-2 rounded-full bg-ok/60" />
        </span>
        <span class="truncate text-[11px] font-medium text-ink-soft">{{ title ?? label }}</span>
      </div>
      <div class="flex shrink-0 items-center gap-2">
        <span class="code-lang">{{ label }}</span>
        <button
          class="flex items-center gap-1 text-[11px] font-medium text-ink-mute transition-colors hover:text-ink"
          type="button"
          @click="copy"
        >
          <Icon :name="copied ? 'check' : 'note'" :size="12" />
          {{ copied ? 'Скопировано' : 'Копировать' }}
        </button>
      </div>
    </div>

    <div class="code-block__scroll">
      <div class="code-block__inner">
        <div
          v-for="line in lines"
          :key="line.number"
          class="code-line"
          :class="{ 'code-line--active': highlighted.has(line.number) }"
        >
          <span v-if="showLineNumbers" class="code-gutter" aria-hidden="true">{{ line.number }}</span>
          <span class="code-text" v-html="line.html" />
        </div>
      </div>
    </div>

    <figcaption v-if="caption" class="code-block__caption">
      {{ caption }}
    </figcaption>
  </figure>
</template>

<style scoped>
.code-block {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  border-radius: 16px;
  border: 1px solid var(--line);
  background: var(--surface-2);
}

.code-block__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 1px solid var(--line);
  padding: 8px 14px;
}

.code-lang {
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 1px 8px;
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-mute);
  white-space: nowrap;
}

.code-block__scroll {
  overflow-x: auto;
}

.code-block__inner {
  min-width: max-content;
  padding: 10px 0;
}

.code-line {
  display: flex;
  align-items: flex-start;
  min-height: 1.6em;
  line-height: 1.62;
}

.code-line--active {
  background: var(--code-line-active);
  box-shadow: inset 2px 0 0 var(--accent);
}

.code-gutter {
  position: sticky;
  left: 0;
  z-index: 1;
  display: block;
  width: 46px;
  flex-shrink: 0;
  padding-right: 12px;
  text-align: right;
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 1.62;
  color: var(--code-gutter);
  background: var(--surface-2);
  user-select: none;
}

.code-line--active .code-gutter {
  color: var(--accent);
  background: color-mix(in srgb, var(--surface-2) 88%, var(--accent) 12%);
}

.code-text {
  display: block;
  padding-right: 16px;
  font-family: var(--font-mono);
  font-size: 12.5px;
  line-height: 1.62;
  color: var(--ink-soft);
  white-space: pre;
  tab-size: 2;
}

.code-block__caption {
  border-top: 1px solid var(--line);
  padding: 8px 14px;
  font-size: 11px;
  line-height: 1.6;
  color: var(--ink-mute);
}
</style>
