<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  description?: string
}>()
</script>

<template>
  <div class="flex flex-wrap items-end justify-between gap-4">
    <div class="min-w-0">
      <p v-if="eyebrow" class="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
        {{ eyebrow }}
      </p>
      <h1 class="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">{{ title }}</h1>
      <p v-if="description" class="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-soft">{{ description }}</p>
    </div>
    <div v-if="$slots.action" class="flex shrink-0 items-center gap-2">
      <slot name="action" />
    </div>
  </div>
</template>
