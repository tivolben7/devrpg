<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { api, ApiError } from '@/lib/api'
import type { AdminUserRow, AdminUsersResponse } from '@/types/admin'
import { formatDate, formatDateTime } from '@/lib/date'
import Icon from '@/components/ui/Icon.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import AdminUserModal from './AdminUserModal.vue'

const rows = ref<AdminUserRow[]>([])
const meta = ref<AdminUsersResponse['meta'] | null>(null)
const search = ref('')
const page = ref(1)
const loading = ref(true)
const error = ref('')

const detailOpen = ref(false)
const detailId = ref<number | null>(null)

const roleTarget = ref<AdminUserRow | null>(null)
const roleOpen = ref(false)
const roleError = ref('')
const roleBusy = ref(false)

const resetTarget = ref<AdminUserRow | null>(null)
const resetOpen = ref(false)
const resetBusy = ref(false)
const resetError = ref('')
const temporaryPassword = ref('')
const copied = ref(false)

let searchTimer: number | undefined

async function load(): Promise<void> {
  loading.value = true
  error.value = ''
  try {
    const data = await api<AdminUsersResponse>(
      `/admin/users?search=${encodeURIComponent(search.value)}&page=${page.value}`,
    )
    rows.value = data.data
    meta.value = data.meta
  } catch (exception) {
    error.value = exception instanceof ApiError ? exception.firstError() : 'Не удалось загрузить пользователей.'
  } finally {
    loading.value = false
  }
}

watch(search, () => {
  window.clearTimeout(searchTimer)
  searchTimer = window.setTimeout(() => {
    page.value = 1
    void load()
  }, 350)
})
watch(page, () => void load())
onMounted(load)

function openDetail(row: AdminUserRow): void {
  detailId.value = row.id
  detailOpen.value = true
}

function askRole(row: AdminUserRow): void {
  roleTarget.value = row
  roleError.value = ''
  roleOpen.value = true
}

async function confirmRole(): Promise<void> {
  if (!roleTarget.value) return
  roleBusy.value = true
  roleError.value = ''
  try {
    await api(`/admin/users/${roleTarget.value.id}/role`, {
      method: 'PATCH',
      body: { role: roleTarget.value.role === 'admin' ? 'member' : 'admin' },
    })
    roleOpen.value = false
    await load()
  } catch (exception) {
    roleError.value = exception instanceof ApiError ? exception.firstError() : 'Не удалось изменить роль.'
  } finally {
    roleBusy.value = false
  }
}

function askReset(row: AdminUserRow): void {
  resetTarget.value = row
  temporaryPassword.value = ''
  resetError.value = ''
  copied.value = false
  resetOpen.value = true
}

async function confirmReset(): Promise<void> {
  if (!resetTarget.value) return
  resetBusy.value = true
  resetError.value = ''
  try {
    const response = await api<{ temporary_password: string }>(
      `/admin/users/${resetTarget.value.id}/reset-password`,
      { method: 'POST' },
    )
    temporaryPassword.value = response.temporary_password
  } catch (exception) {
    resetError.value = exception instanceof ApiError ? exception.firstError() : 'Не удалось сбросить пароль.'
  } finally {
    resetBusy.value = false
  }
}

async function copyPassword(): Promise<void> {
  try {
    await navigator.clipboard.writeText(temporaryPassword.value)
    copied.value = true
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div class="space-y-4">
    <div class="panel flex flex-wrap items-center gap-2 p-3">
      <label class="relative min-w-[200px] flex-1">
        <Icon name="search" :size="14" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-mute" />
        <input v-model="search" class="input !py-2 !pl-8 !text-xs" placeholder="Поиск по имени или email…" aria-label="Поиск пользователей" />
      </label>
      <span class="chip">{{ meta?.total ?? 0 }} аккаунтов</span>
      <button class="btn btn-ghost !px-2.5 !py-1.5 text-[11px]" :disabled="loading" @click="load">
        <Icon name="refresh" :size="12" :class="loading ? 'animate-spin' : ''" />
        Обновить
      </button>
    </div>

    <div v-if="error" class="panel flex items-center justify-between gap-2 p-4 text-xs text-danger">
      {{ error }}
      <button class="btn btn-ghost !py-1 text-[11px]" @click="load">Повторить</button>
    </div>

    <div class="panel overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full min-w-[760px] text-left text-xs">
          <thead class="border-b border-line bg-surface-2 text-[10px] uppercase tracking-wider text-ink-mute">
            <tr>
              <th class="px-4 py-2.5 font-semibold">Пользователь</th>
              <th class="px-3 py-2.5 font-semibold">Уровень</th>
              <th class="px-3 py-2.5 font-semibold">Уроки</th>
              <th class="px-3 py-2.5 font-semibold">Задачи</th>
              <th class="px-3 py-2.5 font-semibold">Достижения</th>
              <th class="px-3 py-2.5 font-semibold">Серия</th>
              <th class="px-3 py-2.5 font-semibold">Последняя активность</th>
              <th class="px-3 py-2.5 text-right font-semibold">Действия</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.id" class="border-b border-line/60 last:border-b-0 hover:bg-surface-2/60">
              <td class="px-4 py-2.5">
                <div class="flex items-center gap-2">
                  <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-2 to-accent text-[10px] font-black text-white">
                    {{ row.name.slice(0, 2).toUpperCase() }}
                  </span>
                  <div class="min-w-0">
                    <p class="flex items-center gap-1 truncate font-semibold text-ink">
                      {{ row.name }}
                      <Icon v-if="row.role === 'admin'" name="shield" :size="11" class="shrink-0 text-warn" title="Администратор" />
                    </p>
                    <p class="truncate text-[10px] text-ink-mute">{{ row.email }}</p>
                  </div>
                </div>
              </td>
              <td class="px-3 py-2.5">
                <p class="font-semibold text-ink">{{ row.level }}</p>
                <p class="text-[10px] text-xp">{{ row.xp }} XP</p>
              </td>
              <td class="px-3 py-2.5 text-ink-soft">{{ row.lessons_completed }}</td>
              <td class="px-3 py-2.5 text-ink-soft">{{ row.exercises_solved }}</td>
              <td class="px-3 py-2.5 text-ink-soft">{{ row.achievements }}</td>
              <td class="px-3 py-2.5">
                <span class="flex items-center gap-1 text-ink-soft"><Icon name="flame" :size="10" class="text-warn" />{{ row.streak }}</span>
              </td>
              <td class="px-3 py-2.5 text-[10px] text-ink-mute">
                {{ row.last_activity_at ? formatDateTime(row.last_activity_at) : row.last_seen_at ? formatDateTime(row.last_seen_at) : 'никогда' }}
                <p class="text-[9px]">создан {{ row.created_at ? formatDate(row.created_at) : '—' }}</p>
              </td>
              <td class="px-3 py-2.5">
                <div class="flex justify-end gap-1">
                  <button class="rounded-md p-1.5 text-ink-mute hover:bg-surface-3 hover:text-ink" title="Подробный профиль" @click="openDetail(row)">
                    <Icon name="eye" :size="13" />
                  </button>
                  <button class="rounded-md p-1.5 text-ink-mute hover:bg-warn/10 hover:text-warn" :title="row.role === 'admin' ? 'Снять роль администратора' : 'Сделать администратором'" @click="askRole(row)">
                    <Icon :name="row.role === 'admin' ? 'lock' : 'shield'" :size="13" />
                  </button>
                  <button class="rounded-md p-1.5 text-ink-mute hover:bg-danger/10 hover:text-danger" title="Сбросить пароль" @click="askReset(row)">
                    <Icon name="reset" :size="13" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="!loading && !rows.length" class="p-8 text-center text-xs text-ink-mute">
        Пользователи не найдены.
      </div>
      <div v-if="loading" class="flex items-center justify-center gap-2 p-8 text-xs text-ink-soft">
        <Icon name="refresh" :size="14" class="animate-spin" />
        Загрузка…
      </div>

      <div v-if="meta && meta.last_page > 1" class="flex items-center justify-between border-t border-line px-4 py-2.5">
        <button class="btn btn-ghost !px-2.5 !py-1 text-[11px]" :disabled="page <= 1" @click="page--">
          <Icon name="chevron-left" :size="12" />
          Назад
        </button>
        <span class="text-[11px] text-ink-mute">Страница {{ meta.current_page }} из {{ meta.last_page }}</span>
        <button class="btn btn-ghost !px-2.5 !py-1 text-[11px]" :disabled="page >= meta.last_page" @click="page++">
          Далее
          <Icon name="chevron-right" :size="12" />
        </button>
      </div>
    </div>

    <AdminUserModal :open="detailOpen" :user-id="detailId" @close="detailOpen = false" />

    <BaseModal :open="roleOpen" title="Изменить роль" :subtitle="roleTarget ? `${roleTarget.name} · ${roleTarget.email}` : ''" max-width="420px" @close="roleOpen = false">
      <p class="text-xs leading-relaxed text-ink-soft">
        <template v-if="roleTarget?.role === 'admin'">
          Снять роль администратора? Пользователь потеряет доступ к админ-панели.
        </template>
        <template v-else>
          Выдать роль администратора? Пользователь получит доступ к статистике других учеников и управлению приглашениями.
        </template>
      </p>
      <p v-if="roleError" class="mt-2 text-[11px] text-danger">{{ roleError }}</p>
      <div class="mt-4 flex justify-end gap-2">
        <button class="btn btn-ghost !py-1.5 text-[11px]" @click="roleOpen = false">Отмена</button>
        <button class="btn btn-primary !py-1.5 text-[11px]" :disabled="roleBusy" @click="confirmRole">
          <Icon name="shield" :size="12" />
          Подтвердить
        </button>
      </div>
    </BaseModal>

    <BaseModal :open="resetOpen" title="Сброс пароля" :subtitle="resetTarget ? `${resetTarget.name} · ${resetTarget.email}` : ''" max-width="460px" @close="resetOpen = false">
      <template v-if="!temporaryPassword">
        <p class="text-xs leading-relaxed text-ink-soft">
          Будет сгенерирован новый временный пароль. Все активные сессии и токены пользователя завершатся.
        </p>
        <p v-if="resetError" class="mt-2 text-[11px] text-danger">{{ resetError }}</p>
        <div class="mt-4 flex justify-end gap-2">
          <button class="btn btn-ghost !py-1.5 text-[11px]" @click="resetOpen = false">Отмена</button>
          <button class="btn btn-primary !py-1.5 text-[11px]" :disabled="resetBusy" @click="confirmReset">
            <Icon name="reset" :size="12" />
            Сбросить пароль
          </button>
        </div>
      </template>
      <template v-else>
        <p class="text-xs text-ink-soft">Новый временный пароль (показывается один раз):</p>
        <div class="mt-2 flex items-center gap-2 rounded-xl border border-line bg-surface-2 p-3">
          <code class="flex-1 font-mono text-sm text-ink">{{ temporaryPassword }}</code>
          <button class="btn btn-ghost !px-2 !py-1 text-[10px]" @click="copyPassword">
            <Icon :name="copied ? 'check' : 'note'" :size="11" />
            {{ copied ? 'Скопировано' : 'Копировать' }}
          </button>
        </div>
        <p class="mt-2 text-[10px] leading-relaxed text-ink-mute">Передай пароль пользователю. После входа он должен сменить его.</p>
        <div class="mt-4 flex justify-end">
          <button class="btn btn-ghost !py-1.5 text-[11px]" @click="resetOpen = false">Закрыть</button>
        </div>
      </template>
    </BaseModal>
  </div>
</template>
