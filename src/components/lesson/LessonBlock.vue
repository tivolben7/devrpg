<script setup lang="ts">
import type { LessonSection } from '@/types'
import { EXERCISE_BY_ID } from '@/data/curriculum'
import { renderRichText } from '@/lib/markdown'
import Icon from '@/components/ui/Icon.vue'
import CodeBlock from './CodeBlock.vue'
import DemoFrame from './DemoFrame.vue'
import CodeWalkthrough from './CodeWalkthrough.vue'
import LivePlayground from './LivePlayground.vue'
import TracePlayer from './TracePlayer.vue'
import InteractiveTask from './InteractiveTask.vue'
import BeginnerGlossary from './BeginnerGlossary.vue'
import { findGlossaryTerms } from '@/lib/glossary'

defineProps<{ section: LessonSection; beginner?: boolean }>()

const CALLOUTS: Record<string, { icon: string; color: string; label: string }> = {
  tip: { icon: 'tip', color: 'var(--accent-3)', label: 'Полезный совет' },
  warning: { icon: 'warning', color: 'var(--warn)', label: 'Обрати внимание' },
  note: { icon: 'info', color: 'var(--accent)', label: 'Заметка' },
  mistake: { icon: 'x', color: 'var(--danger)', label: 'Типичная ошибка' },
}
</script>

<template>
  <div class="scroll-mt-24">
    <template v-if="section.type === 'text'">
      <h2 v-if="section.title" class="mb-2 font-display text-xl font-bold text-ink">{{ section.title }}</h2>
      <div class="prose-academy" v-html="renderRichText(section.body)" />
      <template v-if="beginner">
        <div v-if="section.beginnerBody" class="mt-3 rounded-2xl border border-accent/25 bg-accent/5 p-4">
          <p class="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-accent">С нуля, ещё подробнее</p>
          <div class="prose-academy !text-[13px]" v-html="renderRichText(section.beginnerBody)" />
        </div>
        <BeginnerGlossary class="mt-3" :entries="findGlossaryTerms(section.body, 5)" />
      </template>
    </template>

    <template v-else-if="section.type === 'code'">
      <CodeBlock
        :code="section.code"
        :language="section.language"
        :title="section.title"
        :caption="section.caption"
        :highlight="section.highlight"
      />
    </template>

    <template v-else-if="section.type === 'tip' || section.type === 'warning' || section.type === 'note' || section.type === 'mistake'">
      <div
        class="rounded-2xl border p-4"
        :style="{
          borderColor: `color-mix(in srgb, ${CALLOUTS[section.type].color} 30%, transparent)`,
          background: `color-mix(in srgb, ${CALLOUTS[section.type].color} 7%, transparent)`,
        }"
      >
        <div class="mb-1.5 flex items-center gap-2" :style="{ color: CALLOUTS[section.type].color }">
          <Icon :name="CALLOUTS[section.type].icon" :size="16" />
          <p class="text-xs font-bold uppercase tracking-wider">{{ section.title ?? CALLOUTS[section.type].label }}</p>
        </div>
        <div class="prose-academy !text-[13.5px]" v-html="renderRichText(section.body)" />
      </div>
      <BeginnerGlossary v-if="$props.beginner" class="mt-2" :entries="findGlossaryTerms(section.body, 3)" />
    </template>

    <template v-else-if="section.type === 'table'">
      <div>
        <h2 v-if="section.title" class="mb-2 font-display text-lg font-bold text-ink">{{ section.title }}</h2>
        <div class="overflow-x-auto rounded-2xl border border-line">
          <table class="w-full border-collapse text-sm">
            <thead>
              <tr class="bg-surface-2">
                <th v-for="cell in section.head" :key="cell" class="border-b border-line px-3.5 py-2.5 text-left text-xs font-bold text-ink">
                  {{ cell }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, index) in section.rows" :key="index" class="border-b border-line/60 last:border-b-0">
                <td v-for="(cell, cellIndex) in row" :key="cellIndex" class="px-3.5 py-2.5 align-top text-[13px] leading-relaxed text-ink-soft">
                  <span v-html="renderRichText(cell).replace(/^<p>|<\/p>$/g, '')" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </template>

    <template v-else-if="section.type === 'demo'">
      <div>
        <h2 v-if="section.title" class="mb-1 font-display text-lg font-bold text-ink">{{ section.title }}</h2>
        <p v-if="section.description" class="mb-2.5 text-xs leading-relaxed text-ink-soft">{{ section.description }}</p>
        <DemoFrame :html="section.html" :css="section.css" :js="section.js" :title="section.title" />
      </div>
    </template>

    <template v-else-if="section.type === 'compare'">
      <div>
        <h2 v-if="section.title" class="mb-2.5 font-display text-lg font-bold text-ink">{{ section.title }}</h2>
        <div class="grid gap-3 md:grid-cols-2">
          <div class="min-w-0 rounded-2xl border border-danger/25 bg-danger/5 p-4">
            <p class="mb-1 text-xs font-bold uppercase tracking-wider text-danger">{{ section.left.title }}</p>
            <div class="prose-academy !text-[13px]" v-html="renderRichText(section.left.body)" />
            <CodeBlock
              v-if="section.left.code"
              class="mt-3"
              :code="section.left.code"
              :language="section.language ?? 'html'"
            />
          </div>
          <div class="min-w-0 rounded-2xl border border-ok/25 bg-ok/5 p-4">
            <p class="mb-1 text-xs font-bold uppercase tracking-wider text-ok">{{ section.right.title }}</p>
            <div class="prose-academy !text-[13px]" v-html="renderRichText(section.right.body)" />
            <CodeBlock
              v-if="section.right.code"
              class="mt-3"
              :code="section.right.code"
              :language="section.language ?? 'html'"
            />
          </div>
        </div>
      </div>
    </template>

    <template v-else-if="section.type === 'steps'">
      <div>
        <h2 v-if="section.title" class="mb-2.5 font-display text-lg font-bold text-ink">{{ section.title }}</h2>
        <ol class="space-y-2">
          <li v-for="(item, index) in section.items" :key="index" class="flex gap-3 rounded-2xl border border-line bg-surface-2 p-3.5">
            <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-accent/10 font-mono text-[11px] font-bold text-accent">
              {{ index + 1 }}
            </span>
            <div>
              <p class="text-sm font-semibold text-ink">{{ item.title }}</p>
              <div class="prose-academy mt-0.5 !text-[13px]" v-html="renderRichText(item.body)" />
            </div>
          </li>
        </ol>
      </div>
    </template>

    <template v-else-if="section.type === 'walkthrough'">
      <div>
        <h2 v-if="section.title" class="mb-2 font-display text-lg font-bold text-ink">{{ section.title }}</h2>
        <CodeWalkthrough :code="section.code" :language="section.language" :steps="section.steps" />
      </div>
    </template>

    <template v-else-if="section.type === 'playground'">
      <div>
        <h2 v-if="section.title" class="mb-2 font-display text-lg font-bold text-ink">{{ section.title }}</h2>
        <LivePlayground
          :language="section.language"
          :html="section.html"
          :css="section.css"
          :js="section.js"
          :note="section.note"
        />
      </div>
    </template>

    <template v-else-if="section.type === 'trace'">
      <div>
        <h2 v-if="section.title" class="mb-2 font-display text-lg font-bold text-ink">{{ section.title }}</h2>
        <TracePlayer :code="section.code" :language="section.language" :steps="section.steps" />
      </div>
    </template>

    <template v-else-if="section.type === 'task'">
      <div>
        <h2 v-if="section.title" class="mb-2 font-display text-lg font-bold text-ink">{{ section.title }}</h2>
        <InteractiveTask
          :variant="section.variant"
          :prompt="section.prompt"
          :code="section.code"
          :language="section.language"
          :options="section.options"
          :correct="section.correct"
          :buggy-line="section.buggyLine"
          :items="section.items"
          :pairs="section.pairs"
          :blanks="section.blanks"
          :explanation="section.explanation"
        />
      </div>
    </template>

    <template v-else-if="section.type === 'exercise'">
      <div class="rounded-2xl border border-accent/25 bg-accent/5 p-4">
        <div class="mb-1.5 flex items-center gap-2 text-accent">
          <Icon name="flask" :size="16" />
          <p class="text-xs font-bold uppercase tracking-wider">Практика в лаборатории</p>
        </div>
        <template v-if="EXERCISE_BY_ID.get(section.taskId)">
          <p class="text-sm font-semibold text-ink">{{ EXERCISE_BY_ID.get(section.taskId)!.title }}</p>
          <p class="mt-0.5 text-[13px] leading-relaxed text-ink-soft">{{ EXERCISE_BY_ID.get(section.taskId)!.summary }}</p>
          <RouterLink :to="`/laboratory?task=${section.taskId}`" class="btn btn-primary mt-3 !py-2 text-xs">
            <Icon name="play" :size="13" />
            Открыть задание
          </RouterLink>
        </template>
        <template v-else>
          <p class="text-[13px] text-ink-soft">Практическое задание к этому уроку готовится.</p>
        </template>
      </div>
    </template>
  </div>
</template>
