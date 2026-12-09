<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { api, ApiError } from '@/lib/api'
import type { AdminInvitation } from '@/types/admin'
import { formatDate } from '@/lib/date'
import Icon from '@/components/ui/Icon.vue'

const invitations = ref<AdminInvitation[]>([])
const loading = ref(true)
const error = ref('')
const email = ref('')
const days = ref(14)
const creating = ref(false)
const copiedCode = ref<string | null>(null)

const active = computed(() =>
  invitations.value.filter((item) => !item.used_at && (!item.expires_at || new Date(item.expires_at) > new Date())),
)
const archived = computed(() =>
  invitations.value.filter((item) => item.used_at || (item.expires_at && new Date(item.expires_at) <= new Date())),
)

async function load(): Promise<void> {
  loading.value = true
  error.value = ''
  try {
    const data = await api<{ invitations: AdminInvitation[] }>('/invitations')
    invitations.value = data.invitations
  } catch (exception) {
    error.value = exception instanceof ApiError ? exception.firstError() : 'Не удалось загрузить приглашения.'
  } finally {
    loading.value = false
  }
}

async function create(): Promise<void> {
  creating.value = true
  error.value = ''
  try {
    const data = await api<{ invitation: AdminInvitation }>('/invitations', {
      method: 'POST',
      body: { email: email.value || null, days: days.value },
    })
    invitations.value.unshift(data.invitation)
    email.value = ''
  } catch (exception) {
    error.value = exception instanceof ApiError ? exception.firstError() : 'Не удалось создать приглашение.'
  } finally {
    creating.value = false
  }
}

async function remove(invitation: AdminInvitation): Promise<void> {
  try {
    await api(`/invitations/${invitation.id}`, { method: 'DELETE' })
    invitations.value = invitations.value.filter((item) => item.id !== invitation.id)
  } catch (exception) {
    error.value = exception instanceof ApiError ? exception.firstError() : 'Не удалось удалить приглашение.'
  }
}

async function copy(code: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(code)
    copiedCode.value = code
    window.setTimeout(() => {
      if (copiedCode.value === code) copiedCode.value = null
    }, 1800)
  } catch {
    copiedCode.value = null
  }
}

onMounted(load)
</script>

<template>
  <div class="space-y-4">
    <section class="panel p-4">
      <h2 class="font-display text-sm font-bold text-ink">Новое приглашение</h2>
      <p class="mt-0.5 text-[11px] text-ink-mute">Код одноразовый и истекает через указанное число дней.</p>
      <form class="mt-3 flex flex-wrap items-end gap-2" @submit.prevent="create">
        <label class="min-w-[200px] flex-1">
          <span class="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-ink-mute">Email (необязательно)</span>
          <input v-model.trim="email" type="email" class="input !py-2 !text-xs" placeholder="friend@example.com" />
        </label>
        <label class="w-28">
          <span class="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-ink-mute">Срок, дней</span>
          <input v-model.number="days" type="number" min="1" max="90" class="input !py-2 !text-xs" />
        </label>
        <button class="btn btn-primary !py-2 text-xs" type="submit" :disabled="creating">
          <Icon :name="creating ? 'refresh' : 'plus'" :size="13" :class="creating ? 'animate-spin' : ''" />
          Создать
        </button>
      </form>
      <p v-if="error" class="mt-2 text-[11px] text-danger">{{ error }}</p>
    </section>

    <div v-if="loading" class="panel flex items-center justify-center gap-2 p-8 text-xs text-ink-soft">
      <Icon name="refresh" :size="14" class="animate-spin" />
      Загрузка…
    </div>

    <template v-else>
      <section class="panel p-4">
        <div class="mb-3 flex items-center justify-between">
          <h2 class="font-display text-sm font-bold text-ink">Активные</h2>
          <span class="chip">{{ active.length }}</span>
        </div>
        <div v-if="active.length" class="space-y-2">
          <div v-for="invitation in active" :key="invitation.id" class="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface-2 px-3 py-2">
            <code class="font-mono text-xs font-bold tracking-wider text-ink">{{ invitation.code }}</code>
            <span v-if="invitation.email" class="chip">{{ invitation.email }}</span>
            <span class="chip">
              <Icon name="clock" :size="10" />
              до {{ invitation.expires_at ? formatDate(invitation.expires_at) : 'бессрочно' }}
            </span>
            <div class="ml-auto flex gap-1">
              <button class="btn btn-ghost !px-2 !py-1 text-[10px]" @click="copy(invitation.code)">
                <Icon :name="copiedCode === invitation.code ? 'check' : 'note'" :size="11" />
                {{ copiedCode === invitation.code ? 'Скопировано' : 'Копировать' }}
              </button>
              <button class="btn btn-ghost !px-2 !py-1 text-[10px] !text-danger" @click="remove(invitation)">
                <Icon name="x" :size="11" />
                Удалить
              </button>
            </div>
          </div>
        </div>
        <p v-else class="text-[11px] text-ink-mute">Активных приглашений нет.</p>
      </section>

      <section v-if="archived.length" class="panel p-4">
        <div class="mb-3 flex items-center justify-between">
          <h2 class="font-display text-sm font-bold text-ink">Использованные и истёкшие</h2>
          <span class="chip">{{ archived.length }}</span>
        </div>
        <div class="space-y-1.5">
          <div v-for="invitation in archived" :key="invitation.id" class="flex flex-wrap items-center gap-2 text-[11px] text-ink-mute">
            <code class="font-mono">{{ invitation.code }}</code>
            <span v-if="invitation.used_at" class="chip !text-ok">использовано {{ formatDate(invitation.used_at) }}</span>
            <span v-else class="chip">истекло</span>
            <span v-if="invitation.email" class="truncate">{{ invitation.email }}</span>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>
