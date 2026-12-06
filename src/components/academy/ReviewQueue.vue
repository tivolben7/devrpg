<script setup lang="ts">
import { computed, ref } from 'vue'
import { LESSON_BY_ID } from '@/data/curriculum'
import { relativeDay } from '@/lib/date'
import { useProgressStore } from '@/stores/progress'
import Icon from '@/components/ui/Icon.vue'

const props = withDefaults(defineProps<{ limit?: number }>(), { limit: 3 })
const progress = useProgressStore()
const lastGain = ref<number | null>(null)

const items = computed(() => progress.dueReviews.slice(0, props.limit).map((review) => ({
  review,
  lesson: LESSON_BY_ID.get(review.lessonId),
})))

const nextUpcoming = computed(() => progress.upcomingReviews[0])

function answer(lessonId: string, result: 'again' | 'hard' | 'good'): void {
  lastGain.value = progress.answerReview(lessonId, result)
}
</script>

<template>
  <div class="panel p-5">
    <div class="mb-4 flex items-center justify-between gap-3">
      <div class="flex items-center gap-2.5">
        <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-warn/10 text-warn">
          <Icon name="refresh" :size="16" />
        </span>
        <div>
          <h3 class="font-display text-sm font-bold text-ink">Интервальное повторение</h3>
          <p class="text-[11px] text-ink-mute">Знания возвращаются в нужный момент</p>
        </div>
      </div>
      <span v-if="items.length" class="chip chip-accent">{{ items.length }} к повторению</span>
    </div>

    <div v-if="items.length" class="space-y-2.5">
      <div
        v-for="item in items"
        :key="item.review.lessonId"
        class="rounded-xl border border-line bg-surface-2 p-3"
      >
        <RouterLink
          :to="`/lesson/${item.review.lessonId}`"
          class="line-clamp-2 text-sm font-medium text-ink hover:text-accent"
        >
          {{ item.lesson?.title ?? item.review.lessonId }}
        </RouterLink>
        <p class="mt-0.5 text-[11px] text-ink-mute">
          Просрочено · интервал {{ item.review.intervalDays }} дн. · {{ item.review.reps }} повторений
        </p>
        <div class="mt-2.5 grid grid-cols-3 gap-1.5">
          <button
            class="rounded-lg border border-ok/25 bg-ok/10 px-2 py-1.5 text-[11px] font-semibold text-ok transition-colors hover:bg-ok/20"
            @click="answer(item.review.lessonId, 'good')"
          >
            Уверенно
          </button>
          <button
            class="rounded-lg border border-warn/25 bg-warn/10 px-2 py-1.5 text-[11px] font-semibold text-warn transition-colors hover:bg-warn/20"
            @click="answer(item.review.lessonId, 'hard')"
          >
            С трудом
          </button>
          <button
            class="rounded-lg border border-danger/25 bg-danger/10 px-2 py-1.5 text-[11px] font-semibold text-danger transition-colors hover:bg-danger/20"
            @click="answer(item.review.lessonId, 'again')"
          >
            Забыл
          </button>
        </div>
      </div>
      <p v-if="lastGain" class="text-center text-[11px] font-semibold text-ok">+{{ lastGain }} XP за повторение</p>
    </div>

    <div v-else class="rounded-xl border border-dashed border-line p-4 text-center">
      <p class="text-sm font-medium text-ink">Очередь пуста</p>
      <p class="mt-1 text-xs leading-relaxed text-ink-soft">
        <template v-if="nextUpcoming">
          Следующее повторение: {{ relativeDay(nextUpcoming.dueAt) }}.
        </template>
        <template v-else>Заверши урок, чтобы система начала планировать повторения.</template>
      </p>
    </div>
  </div>
</template>
