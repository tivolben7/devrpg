<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useSyncStore } from '@/stores/sync'
import { ApiError } from '@/lib/api'
import AuthShell from '@/components/auth/AuthShell.vue'
import Icon from '@/components/ui/Icon.vue'

const auth = useAuthStore()
const sync = useSyncStore()
const router = useRouter()
const route = useRoute()

const email = ref('')
const password = ref('')
const remember = ref(false)
const error = ref('')
const loading = ref(false)

onMounted(() => {
  if (auth.isAuthenticated) void router.replace('/')
})

async function submit(): Promise<void> {
  error.value = ''
  loading.value = true
  try {
    await auth.login(email.value, password.value, remember.value)
    await sync.afterLogin()
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    await router.push(redirect)
  } catch (exception) {
    error.value = exception instanceof ApiError ? exception.firstError() : 'Не удалось войти. Попробуй ещё раз.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthShell title="Вход в академию" subtitle="Прогресс, навыки и достижения синхронизируются между устройствами.">
    <form class="space-y-4" @submit.prevent="submit">
      <div>
        <label for="login-email" class="mb-1.5 block text-xs font-semibold text-ink-soft">Email</label>
        <input id="login-email" v-model.trim="email" class="input" type="email" autocomplete="email" required />
      </div>
      <div>
        <label for="login-password" class="mb-1.5 block text-xs font-semibold text-ink-soft">Пароль</label>
        <input id="login-password" v-model="password" class="input" type="password" autocomplete="current-password" required />
      </div>
      <label class="flex cursor-pointer items-center gap-2 text-xs text-ink-soft">
        <input v-model="remember" type="checkbox" class="h-4 w-4 rounded border-line-strong accent-[var(--accent)]" />
        Запомнить меня
      </label>

      <p v-if="error" class="rounded-xl border border-danger/25 bg-danger/5 px-3 py-2 text-xs text-danger" role="alert">
        {{ error }}
      </p>

      <button class="btn btn-primary w-full" type="submit" :disabled="loading">
        <Icon :name="loading ? 'refresh' : 'unlock'" :size="15" :class="loading ? 'animate-spin' : ''" />
        {{ loading ? 'Входим…' : 'Войти' }}
      </button>
    </form>

    <template #footer>
      <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <RouterLink to="/forgot-password" class="font-medium text-accent hover:underline">Забыл пароль</RouterLink>
        <RouterLink :to="{ path: '/register', query: $route.query }" class="font-medium text-accent hover:underline">
          Регистрация по приглашению
        </RouterLink>
        <RouterLink to="/" class="text-ink-mute hover:text-ink">Продолжить как гость</RouterLink>
      </div>
    </template>
  </AuthShell>
</template>
