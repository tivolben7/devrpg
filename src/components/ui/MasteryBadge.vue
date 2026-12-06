<script setup lang="ts">
import { computed } from 'vue'
import type { MasteryLevel } from '@/types'
import { masteryInfo } from '@/lib/levels'

const props = withDefaults(
  defineProps<{
    level: MasteryLevel
    compact?: boolean
  }>(),
  { compact: false },
)

const info = computed(() => masteryInfo(props.level))
</script>

<template>
  <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold" :style="{ color: info.color }">
    <span class="h-1.5 w-1.5 rounded-full" :style="{ background: info.color }" />
    {{ compact ? info.short : info.title }}
  </span>
</template>
