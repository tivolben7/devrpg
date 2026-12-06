<script setup lang="ts">
import { computed, ref } from 'vue'
import { highlightLines, languageLabel } from '@/lib/highlight'
import Icon from '@/components/ui/Icon.vue'

interface TraceStep {
  title?: string
  lines: number[]
  variables?: Record<string, string | number | boolean | null>
  output?: string
  note: string
}

const props = defineProps<{
  code: string
  language?: string
  steps: TraceStep[]
}>()

const active = ref(0)
const lines = computed(() => highlightLines(props.code, props.language ?? 'javascript'))
const step = computed<TraceStep | undefined>(() => props.steps[active.value])
const activeLines = computed(() => new Set(step.value?.lines ?? []))
const variables = computed(() => Object.entries(step.value?.variables ?? {}))
const outputSoFar = computed(() =>
  props.steps
    .slice(0, active.value + 1)
    .map((item) => item.output)
    .filter((value): value is string => Boolean(value && value.length)),
)

function go(delta: number): void {
  const next = active.value + delta
  if (next >= 0 && next < props.steps.length) active.value = next
}

function restart(): void {
  active.value = 0
}
</script>

<template>
  <div class="overflow-hidden rounded-2xl border border-line bg-surface-2">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2">
      <span class="flex items-center gap-2 text-[11px] font-medium text-ink-soft">
        <Icon name="route" :size="13" class="text-accent-3" />
        Трассировка выполнения
      </span>
      <span class="chip">{{ languageLabel(language ?? 'javascript') }}</span>
    </div>

    <div class="grid gap-0 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <div class="max-h-[360px] overflow-auto border-b border-line lg:border-b-0 lg:border-r">
        <div class="min-w-max py-2">
          <div
            v-for="line in lines"
            :key="line.number"
            class="flex items-start transition-colors"
            :class="activeLines.has(line.number) ? 'bg-accent-3/10 shadow-[inset_2px_0_0_var(--accent-3)]' : ''"
          >
            <span
              class="w-10 shrink-0 pr-2 text-right font-mono text-[11px] leading-[1.7]"
              :class="activeLines.has(line.number) ? 'text-accent-3' : 'text-ink-mute'"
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

      <div class="flex flex-col gap-3 p-4">
        <div class="flex items-center justify-between gap-2">
          <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-3">
            Шаг {{ active + 1 }} / {{ steps.length }}
            <template v-if="step?.title"> · {{ step.title }}</template>
          </p>
          <button class="text-ink-mute transition-colors hover:text-ink" aria-label="В начало" @click="restart">
            <Icon name="refresh" :size="12" />
          </button>
        </div>

        <div v-if="variables.length" class="overflow-hidden rounded-xl border border-line">
          <table class="w-full text-left text-[11px]">
            <thead class="bg-surface-3/60 text-[9px] uppercase tracking-wider text-ink-mute">
              <tr>
                <th class="px-2.5 py-1.5 font-semibold">Переменная</th>
                <th class="px-2.5 py-1.5 font-semibold">Значение</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="[name, value] in variables" :key="name" class="border-t border-line/60">
                <td class="px-2.5 py-1.5 font-mono text-accent">{{ name }}</td>
                <td class="px-2.5 py-1.5 font-mono text-ink-soft">
                  <span :class="typeof value === 'string' ? 'text-[var(--code-string)]' : typeof value === 'number' ? 'text-[var(--code-number)]' : typeof value === 'boolean' ? 'text-[var(--code-keyword)]' : ''">
                    {{ typeof value === 'string' ? `"${value}"` : value === null ? 'null' : value }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-if="outputSoFar.length" class="rounded-xl border border-line bg-[#0b1220] p-2.5">
          <p class="mb-1 text-[9px] font-bold uppercase tracking-wider text-slate-500">Вывод</p>
          <p v-for="(line, index) in outputSoFar" :key="index" class="font-mono text-[11px] leading-relaxed text-emerald-300">
            <span class="text-slate-600">›</span> {{ line }}
          </p>
        </div>

        <div class="rounded-xl border border-line bg-surface p-3 text-[12px] leading-relaxed text-ink-soft">
          {{ step?.note }}
        </div>

        <div class="mt-auto flex justify-between gap-2">
          <button class="btn btn-ghost !px-3 !py-1.5 text-[11px]" :disabled="active === 0" @click="go(-1)">
            <Icon name="arrow-left" :size="12" />
            Назад
          </button>
          <button
            class="btn btn-primary !px-3 !py-1.5 text-[11px]"
            :disabled="active === steps.length - 1"
            @click="go(1)"
          >
            Выполнить шаг
            <Icon name="arrow-right" :size="12" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
