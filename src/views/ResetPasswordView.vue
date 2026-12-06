<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { ApiError } from '@/lib/api'
import AuthShell from '@/components/auth/AuthShell.vue'
import Icon from '@/components/ui/Icon.vue'

const auth = useAuthStore()
const route = useRoute()

const token = ref(typeof route.query.token === 'string' ? route.query.token : '')
const email = ref(typeof route.query.email === 'string' ? route.query.email : '')
const password = ref('')
const confirmation = ref('')
const message = ref('')
const error = ref('')
const loading = ref(false)

async function submit(): Promise<void> {
  error.value = ''
  message.value = ''
  loading.value = true
  try {
    message.value = await auth.resetPassword({
      token: token.value,
      email: email.value,
      password: password.value,
      password_confirmation: confirmation.value,
    })
  } catch (exception) {
    error.value = exception instanceof ApiError ? exception.firstError() : 'Не удалось обновить пароль.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthShell title="Новый пароль" subtitle="Ссылка действует ограниченное время.">
    <form class="space-y-3.5" @submit.prevent="submit">
      <div>
        <label for="reset-email" class="mb-1.5 block text-xs font-semibold text-ink-soft">Email</label>
        <input id="reset-email" v-model.trim="email" class="input" type="email" autocomplete="email" required />
      </div>
      <div>
        <label for="reset-password" class="mb-1.5 block text-xs font-semibold text-ink-soft">Новый пароль</label>
        <input id="reset-password" v-model="password" class="input" type="password" autocomplete="new-password" required minlength="8" />
      </div>
      <div>
        <label for="reset-confirm" class="mb-1.5 block text-xs font-semibold text-ink-soft">Повтор пароля</label>
        <input id="reset-confirm" v-model="confirmation" class="input" type="password" autocomplete="new-password" required />
      </div>

      <p v-if="message" class="rounded-xl border border-ok/25 bg-ok/5 px-3 py-2 text-xs text-ink-soft">
        {{ message }}
        <RouterLink to="/login" class="ml-1 font-semibold text-accent hover:underline">Войти</RouterLink>
      </p>
      <p v-if="error" class="rounded-xl border border-danger/25 bg-danger/5 px-3 py-2 text-xs text-danger" role="alert">{{ error }}</p>

      <button class="btn btn-primary w-full" type="submit" :disabled="loading">
        <Icon :name="loading ? 'refresh' : 'check'" :size="15" :class="loading ? 'animate-spin' : ''" />
        Сохранить пароль
      </button>
    </form>

    <template #footer>
      <RouterLink to="/login" class="font-medium text-accent hover:underline">Вернуться ко входу</RouterLink>
    </template>
  </AuthShell>
</template>
