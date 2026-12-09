<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import AdminOverview from '@/components/admin/AdminOverview.vue'
import AdminUsers from '@/components/admin/AdminUsers.vue'
import AdminInvitations from '@/components/admin/AdminInvitations.vue'
import Icon from '@/components/ui/Icon.vue'

const auth = useAuthStore()
type Tab = 'overview' | 'users' | 'invitations'
const tab = ref<Tab>('overview')

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'overview', label: 'Обзор', icon: 'grid' },
  { id: 'users', label: 'Пользователи', icon: 'user' },
  { id: 'invitations', label: 'Приглашения', icon: 'mail' },
]
</script>

<template>
  <div class="space-y-6">
    <SectionHeading
      eyebrow="Управление"
      title="Админ-панель"
      description="Статистика учеников, прогресс по аккаунтам и доступы к академии."
    >
      <template #action>
        <span class="chip chip-accent">
          <Icon name="shield" :size="12" />
          Только администраторы
        </span>
      </template>
    </SectionHeading>

    <template v-if="auth.isAdmin">
      <div class="flex flex-wrap gap-1.5">
        <button
          v-for="item in TABS"
          :key="item.id"
          class="flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors"
          :class="tab === item.id ? 'border-accent/40 bg-accent/10 text-accent' : 'border-line bg-surface text-ink-soft hover:text-ink'"
          @click="tab = item.id"
        >
          <Icon :name="item.icon" :size="13" />
          {{ item.label }}
        </button>
      </div>

      <AdminOverview v-if="tab === 'overview'" />
      <AdminUsers v-else-if="tab === 'users'" />
      <AdminInvitations v-else />
    </template>

    <EmptyState
      v-else
      icon="lock"
      title="Доступ только для администратора"
      description="Эта страница доступна аккаунту с ролью администратора. Войди под нужным аккаунтом."
    >
      <RouterLink to="/login" class="btn btn-primary">Войти</RouterLink>
    </EmptyState>
  </div>
</template>
