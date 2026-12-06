<script setup lang="ts">
import Icon from './Icon.vue'

withDefaults(
  defineProps<{
    icon?: string
    title: string
    description?: string
  }>(),
  { icon: 'spark' },
)
</script>

<template>
  <div class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line px-6 py-12 text-center">
    <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-2 text-accent">
      <Icon :name="icon" :size="22" />
    </div>
    <h3 class="font-display text-base font-semibold text-ink">{{ title }}</h3>
    <p v-if="description" class="mt-1.5 max-w-sm text-sm leading-relaxed text-ink-soft">{{ description }}</p>
    <div v-if="$slots.default" class="mt-5">
      <slot />
    </div>
  </div>
</template>
