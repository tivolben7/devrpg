<script setup lang="ts">
import { computed } from 'vue'
import { TERRITORY_BY_ID } from '@/data/curriculum'
import Icon from './Icon.vue'

const props = withDefaults(
  defineProps<{
    territoryId: string
    showIcon?: boolean
    small?: boolean
  }>(),
  { showIcon: true, small: false },
)

const territory = computed(() => TERRITORY_BY_ID.get(props.territoryId as never))
</script>

<template>
  <span
    v-if="territory"
    class="inline-flex items-center gap-1.5 rounded-full border font-semibold"
    :class="small ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[11px]'"
    :style="{
      color: territory.accent,
      borderColor: `color-mix(in srgb, ${territory.color} 35%, transparent)`,
      background: `color-mix(in srgb, ${territory.color} 10%, transparent)`,
    }"
  >
    <Icon v-if="showIcon" :name="territory.icon" :size="small ? 11 : 13" />
    {{ territory.title }}
  </span>
</template>
