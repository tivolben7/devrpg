<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'
import Icon from './Icon.vue'

const props = withDefaults(
  defineProps<{
    open: boolean
    title?: string
    subtitle?: string
    maxWidth?: string
  }>(),
  { maxWidth: '560px' },
)

const emit = defineEmits<{ close: [] }>()

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  (open) => {
    if (typeof document === 'undefined') return
    if (open) {
      document.addEventListener('keydown', onKeydown)
      document.body.style.overflow = 'hidden'
    } else {
      document.removeEventListener('keydown', onKeydown)
      document.body.style.overflow = ''
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  if (typeof document === 'undefined') return
  document.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-end justify-center overflow-y-auto bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
        @click.self="emit('close')"
      >
        <div
          class="panel animate-fade-up w-full rounded-b-none rounded-t-3xl p-5 sm:rounded-3xl sm:p-6"
          :style="{ maxWidth }"
          role="dialog"
          aria-modal="true"
          :aria-label="title"
        >
          <div v-if="title" class="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 class="font-display text-lg font-bold text-ink">{{ title }}</h2>
              <p v-if="subtitle" class="mt-1 text-sm text-ink-soft">{{ subtitle }}</p>
            </div>
            <button class="btn btn-ghost !p-2" aria-label="Закрыть" @click="emit('close')">
              <Icon name="x" :size="18" />
            </button>
          </div>
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 180ms ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-active .panel,
.modal-leave-active .panel {
  transition: transform 220ms cubic-bezier(0.16, 1, 0.3, 1);
}
.modal-enter-from .panel,
.modal-leave-to .panel {
  transform: translateY(12px) scale(0.98);
}
</style>
