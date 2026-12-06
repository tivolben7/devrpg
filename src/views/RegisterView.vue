<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useSyncStore } from '@/stores/sync'
import { ApiError } from '@/lib/api'
import AuthShell from '@/components/auth/AuthShell.vue'
import Icon from '@/components/ui/Icon.vue'

const auth = useAuthStore()
const sync = useSyncStore()
const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmation = ref('')
const invitation = ref('')
const error = ref('')
const loading = ref(false)

async function submit(): Promise<void> {
  error.value = ''
  loading.value = true
  try {
    await auth.register(name.value, email.value, password.value, confirmation.value, invitation.value)
    await sync.afterLogin()
    await router.push('/')
  } catch (exception) {
    error.value = exception instanceof ApiError ? exception.firstError() : 'Не удалось создать аккаунт.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthShell title="Создание аккаунта" subtitle="Регистрация доступна по приглашению от администратора академии.">
    <form class="space-y-3.5" @submit.prevent="submit">
      <div>
        <label for="reg-name" class="mb-1.5 block text-xs font-semibold text-ink-soft">Имя</label>
        <input id="reg-name" v-model.trim="name" class="input" autocomplete="name" required minlength="2" />
      </div>
      <div>
        <label for="reg-email" class="mb-1.5 block text-xs font-semibold text-ink-soft">Email</label>
        <input id="reg-email" v-model.trim="email" class="input" type="email" autocomplete="email" required />
      </div>
      <div class="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label for="reg-password" class="mb-1.5 block text-xs font-semibold text-ink-soft">Пароль</label>
          <input id="reg-password" v-model="password" class="input" type="password" autocomplete="new-password" required minlength="8" />
        </div>
        <div>
          <label for="reg-confirm" class="mb-1.5 block text-xs font-semibold text-ink-soft">Повтор пароля</label>
          <input id="reg-confirm" v-model="confirmation" class="input" type="password" autocomplete="new-password" required />
        </div>
      </div>
      <p class="text-[11px] text-ink-mute">Минимум 8 символов, буквы и цифры.</p>
      <div>
        <label for="reg-invitation" class="mb-1.5 block text-xs font-semibold text-ink-soft">Код приглашения</label>
        <input id="reg-invitation" v-model.trim="invitation" class="input font-mono uppercase" placeholder="XXXX-XXXX-XXXX" required />
      </div>

      <p v-if="error" class="rounded-xl border border-danger/25 bg-danger/5 px-3 py-2 text-xs text-danger" role="alert">
        {{ error }}
      </p>

      <button class="btn btn-primary w-full" type="submit" :disabled="loading">
        <Icon :name="loading ? 'refresh' : 'spark'" :size="15" :class="loading ? 'animate-spin' : ''" />
        {{ loading ? 'Создаём…' : 'Создать аккаунт' }}
      </button>
    </form>

    <template #footer>
      <RouterLink to="/login" class="font-medium text-accent hover:underline">Уже есть аккаунт? Войти</RouterLink>
    </template>
  </AuthShell>
</template>
