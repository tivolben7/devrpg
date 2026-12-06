<script setup lang="ts">
withDefaults(
  defineProps<{
    value: number
    color?: string
    height?: number
    label?: string
  }>(),
  { color: 'var(--accent)', height: 8 },
)
</script>

<template>
  <div class="w-full">
    <div v-if="label" class="mb-1.5 flex items-center justify-between text-xs text-ink-soft">
      <span>{{ label }}</span>
      <span class="font-mono text-[11px]">{{ Math.round(value) }}%</span>
    </div>
    <div
      class="w-full overflow-hidden rounded-full bg-surface-3"
      :style="{ height: `${height}px` }"
      role="progressbar"
      :aria-valuenow="Math.round(value)"
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <div
        class="h-full rounded-full transition-[width] duration-700 ease-out"
        :style="{ width: `${Math.min(100, Math.max(0, value))}%`, background: color }"
      />
    </div>
  </div>
</template>
