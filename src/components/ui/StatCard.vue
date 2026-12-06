<script setup lang="ts">
import Icon from './Icon.vue'

withDefaults(
  defineProps<{
    icon: string
    label: string
    value: string | number
    hint?: string
    accent?: string
  }>(),
  { accent: 'var(--accent)' },
)
</script>

<template>
  <div class="panel p-4">
    <div class="flex items-center gap-3">
      <div
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
        :style="{
          color: accent,
          borderColor: `color-mix(in srgb, ${accent} 30%, transparent)`,
          background: `color-mix(in srgb, ${accent} 10%, transparent)`,
        }"
      >
        <Icon :name="icon" :size="19" />
      </div>
      <div class="min-w-0">
        <p class="truncate text-[11px] font-semibold uppercase tracking-wider text-ink-mute">{{ label }}</p>
        <p class="font-display text-xl font-bold leading-tight text-ink">{{ value }}</p>
      </div>
    </div>
    <p v-if="hint" class="mt-3 text-xs leading-relaxed text-ink-soft">{{ hint }}</p>
  </div>
</template>
