<script setup lang="ts">
defineProps<{ title: string; subtitle?: string }>()
</script>

<template>
  <div class="mx-auto flex min-h-[62vh] w-full max-w-md flex-col justify-center py-6">
    <div class="mb-6 text-center">
      <span
        class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 font-display text-base font-black text-[var(--accent-contrast)] shadow-lg"
      >
        ФД
      </span>
      <h1 class="mt-3 font-display text-2xl font-black tracking-tight text-ink">{{ title }}</h1>
      <p v-if="subtitle" class="mt-1 text-sm leading-relaxed text-ink-soft">{{ subtitle }}</p>
    </div>

    <div class="panel p-5 sm:p-6">
      <slot />
    </div>

    <div class="mt-4 text-center text-xs text-ink-soft">
      <slot name="footer" />
    </div>
  </div>
</template>
