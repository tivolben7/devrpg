<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { LESSONS, MODULES, TERRITORIES, EXERCISES, SKILLS } from '@/data/curriculum'
import { PROJECTS } from '@/data/projects'
import Icon from '@/components/ui/Icon.vue'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()

const router = useRouter()
const query = ref('')
const activeIndex = ref(0)
const inputRef = ref<HTMLInputElement | null>(null)

interface SearchResult {
  id: string
  title: string
  subtitle: string
  type: string
  icon: string
  to: string
}

const suggestions = computed<SearchResult[]>(() =>
  LESSONS.slice(0, 6).map((lesson) => ({
    id: lesson.id,
    title: lesson.title,
    subtitle: lesson.summary,
    type: 'Урок',
    icon: 'book',
    to: `/lesson/${lesson.id}`,
  })),
)

const results = computed<SearchResult[]>(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return suggestions.value
  const matches = (text: string) => text.toLowerCase().includes(q)
  const out: SearchResult[] = []
  for (const lesson of LESSONS) {
    if (matches(lesson.title) || matches(lesson.summary) || matches(lesson.id)) {
      out.push({
        id: lesson.id,
        title: lesson.title,
        subtitle: lesson.summary,
        type: 'Урок',
        icon: 'book',
        to: `/lesson/${lesson.id}`,
      })
    }
  }
  for (const module of MODULES) {
    if (matches(module.title) || matches(module.summary)) {
      out.push({
        id: module.id,
        title: module.title,
        subtitle: module.summary,
        type: 'Модуль',
        icon: 'layers',
        to: '/academy',
      })
    }
  }
  for (const territory of TERRITORIES) {
    if (matches(territory.title) || matches(territory.subtitle) || matches(territory.description)) {
      out.push({
        id: territory.id,
        title: `Территория ${territory.title}`,
        subtitle: territory.subtitle,
        type: 'Территория',
        icon: 'map',
        to: '/map',
      })
    }
  }
  for (const exercise of EXERCISES) {
    if (matches(exercise.title) || matches(exercise.summary)) {
      out.push({
        id: exercise.id,
        title: exercise.title,
        subtitle: exercise.summary,
        type: 'Упражнение',
        icon: 'flask',
        to: `/laboratory?task=${exercise.id}`,
      })
    }
  }
  for (const skill of SKILLS) {
    if (matches(skill.name) || matches(skill.description)) {
      out.push({
        id: skill.id,
        title: skill.name,
        subtitle: skill.description,
        type: 'Навык',
        icon: 'network',
        to: '/skills',
      })
    }
  }
  for (const project of PROJECTS) {
    if (matches(project.title) || matches(project.summary) || matches(project.goal)) {
      out.push({
        id: project.id,
        title: project.title,
        subtitle: project.summary,
        type: 'Проект',
        icon: 'folder',
        to: `/projects/${project.id}`,
      })
    }
  }
  return out.slice(0, 20)
})

watch(
  () => props.open,
  async (open) => {
    if (open) {
      query.value = ''
      activeIndex.value = 0
      await nextTick()
      inputRef.value?.focus()
    }
  },
)

watch(results, () => {
  activeIndex.value = 0
})

function move(delta: number): void {
  if (!results.value.length) return
  activeIndex.value = (activeIndex.value + delta + results.value.length) % results.value.length
}

function select(result?: SearchResult): void {
  const item = result ?? results.value[activeIndex.value]
  if (!item) return
  router.push(item.to)
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="palette">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
        @click.self="emit('close')"
      >
        <div class="panel w-full max-w-xl overflow-hidden p-0" role="dialog" aria-label="Поиск">
          <div class="flex items-center gap-3 border-b border-line px-4 py-3">
            <Icon name="search" :size="18" class="shrink-0 text-ink-mute" />
            <input
              ref="inputRef"
              v-model="query"
              class="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-mute"
              placeholder="Найти урок, навык, упражнение…"
              aria-label="Поисковый запрос"
              @keydown.down.prevent="move(1)"
              @keydown.up.prevent="move(-1)"
              @keydown.enter.prevent="select()"
              @keydown.esc="emit('close')"
            />
            <button class="kbd" aria-label="Закрыть поиск" @click="emit('close')">Esc</button>
          </div>
          <div class="max-h-[52vh] overflow-y-auto p-2">
            <p v-if="!query" class="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-mute">
              Рекомендуем начать
            </p>
            <p v-else-if="!results.length" class="px-3 py-6 text-center text-sm text-ink-soft">
              Ничего не найдено. Попробуй другой запрос.
            </p>
            <button
              v-for="(item, index) in results"
              :key="`${item.type}-${item.id}`"
              class="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors"
              :class="index === activeIndex ? 'bg-accent/10' : 'hover:bg-surface-2'"
              @click="select(item)"
              @mouseenter="activeIndex = index"
            >
              <span
                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2"
                :class="index === activeIndex ? 'text-accent' : 'text-ink-mute'"
              >
                <Icon :name="item.icon" :size="16" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="block truncate text-sm font-medium text-ink">{{ item.title }}</span>
                <span class="block truncate text-xs text-ink-mute">{{ item.subtitle }}</span>
              </span>
              <span class="chip shrink-0">{{ item.type }}</span>
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.palette-enter-active,
.palette-leave-active {
  transition: opacity 160ms ease;
}
.palette-enter-from,
.palette-leave-to {
  opacity: 0;
}
.palette-enter-active .panel {
  transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1);
}
.palette-enter-from .panel {
  transform: translateY(-8px) scale(0.99);
}
</style>
