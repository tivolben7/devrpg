<script setup lang="ts">
import EmptyState from '@/components/ui/EmptyState.vue'
</script>

<template>
  <EmptyState
    icon="compass"
    title="Страница не найдена"
    description="Похоже, этот маршрут ещё не проложен на карте мира. Вернись на дашборд или открой академию."
  >
    <div class="flex gap-2">
      <RouterLink to="/" class="btn btn-primary">На дашборд</RouterLink>
      <RouterLink to="/academy" class="btn btn-ghost">В академию</RouterLink>
    </div>
  </EmptyState>
</template>
