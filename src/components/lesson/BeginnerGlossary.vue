<script setup lang="ts">
import type { GlossaryEntry } from '@/data/glossary'
import Icon from '@/components/ui/Icon.vue'

defineProps<{ entries: GlossaryEntry[] }>()
</script>

<template>
  <div v-if="entries.length" class="rounded-2xl border border-accent-3/25 bg-accent-3/5 p-4">
    <div class="mb-2 flex items-center gap-2 text-accent-3">
      <Icon name="tip" :size="15" />
      <p class="text-[10px] font-bold uppercase tracking-[0.16em]">Термины простыми словами</p>
    </div>
    <dl class="space-y-2.5">
      <div v-for="entry in entries" :key="entry.term">
        <dt class="font-mono text-[11px] font-bold text-ink">{{ entry.term }}</dt>
        <dd class="mt-0.5 text-[11.5px] leading-relaxed text-ink-soft">{{ entry.explanation }}</dd>
      </div>
    </dl>
  </div>
</template>
