<script setup lang="ts">
import { computed, ref } from 'vue'
import { highlightLines, languageLabel } from '@/lib/highlight'
import { renderRichText } from '@/lib/markdown'
import Icon from '@/components/ui/Icon.vue'

const props = defineProps<{
  code: string
  language: string
  steps: { title?: string; lines: number[]; body: string }[]
}>()

const active = ref(0)
const lines = computed(() => highlightLines(props.code, props.language))
const activeLines = computed(() => new Set(props.steps[active.value]?.lines ?? []))
const step = computed(() => props.steps[active.value])
const percent = computed(() =>
  props.steps.length ? Math.round(((active.value + 1) / props.steps.length) * 100) : 0,
)

function go(delta: number): void {
  const next = active.value + delta
  if (next >= 0 && next < props.steps.length) active.value = next
}

function jump(index: number): void {
  active.value = index
}
</script>

<template>
  <div class="overflow-hidden rounded-2xl border border-line bg-surface-2">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2">
      <span class="flex items-center gap-2 text-[11px] font-medium text-ink-soft">
        <Icon name="eye" :size="13" class="text-accent" />
        Пошаговый разбор кода
      </span>
      <span class="code-lang">{{ languageLabel(language) }}</span>
    </div>

    <div class="grid gap-0 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div class="max-h-[380px] overflow-auto border-b border-line lg:border-b-0 lg:border-r">
        <div class="min-w-max py-2">
          <div
            v-for="line in lines"
            :key="line.number"
            class="flex items-start transition-colors"
            :class="activeLines.has(line.number) ? 'bg-accent/10 shadow-[inset_2px_0_0_var(--accent)]' : ''"
          >
            <span
              class="sticky left-0 w-10 shrink-0 pr-2 text-right font-mono text-[11px] leading-[1.7]"
              :class="activeLines.has(line.number) ? 'text-accent' : 'text-ink-mute'"
              aria-hidden="true"
            >
              {{ line.number }}
            </span>
            <code
              class="whitespace-pre pr-4 font-mono text-[12px] leading-[1.7]"
              :class="activeLines.has(line.number) ? 'text-ink' : 'text-ink-soft'"
              v-html="line.html"
            />
          </div>
        </div>
      </div>

      <div class="flex flex-col p-4">
        <div class="mb-3 flex items-center gap-1.5">
          <button
            v-for="(_, index) in steps"
            :key="index"
            class="h-1.5 rounded-full transition-all"
            :class="index === active ? 'w-6 bg-accent' : index < active ? 'w-1.5 bg-accent/45' : 'w-1.5 bg-surface-3'"
            :aria-label="`Шаг ${index + 1}`"
            @click="jump(index)"
          />
          <span class="ml-auto font-mono text-[10px] text-ink-mute">{{ active + 1 }} / {{ steps.length }}</span>
        </div>

        <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
          Шаг {{ active + 1 }}<template v-if="step?.title"> · {{ step.title }}</template>
        </p>
        <div class="prose-academy mt-1.5 flex-1 !text-[12.5px]" v-html="renderRichText(step?.body ?? '')" />

        <div class="mt-4">
          <div class="h-1 overflow-hidden rounded-full bg-surface-3">
            <div class="h-full rounded-full bg-accent transition-all" :style="{ width: `${percent}%` }" />
          </div>
          <div class="mt-2.5 flex justify-between gap-2">
            <button class="btn btn-ghost !px-3 !py-1.5 text-[11px]" :disabled="active === 0" @click="go(-1)">
              <Icon name="arrow-left" :size="12" />
              Назад
            </button>
            <button
              class="btn btn-primary !px-3 !py-1.5 text-[11px]"
              :disabled="active === steps.length - 1"
              @click="go(1)"
            >
              Следующий шаг
              <Icon name="arrow-right" :size="12" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
