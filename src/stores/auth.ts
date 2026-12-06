import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { api } from '@/lib/api'

export interface AuthUser {
  id: number
  name: string
  email: string
  role: string
}

type AuthStatus = 'loading' | 'guest' | 'authenticated'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUser | null>(null)
  const status = ref<AuthStatus>('loading')

  const isAuthenticated = computed(() => status.value === 'authenticated' && user.value !== null)
  const isAdmin = computed(() => user.value?.role === 'admin')
  const isGuest = computed(() => status.value === 'guest')

  async function bootstrap(): Promise<void> {
    try {
      const data = await api<{ user: AuthUser }>('/auth/me')
      user.value = data.user
      status.value = 'authenticated'
    } catch {
      user.value = null
      status.value = 'guest'
    }
  }

  async function login(email: string, password: string, remember = false): Promise<void> {
    const data = await api<{ user: AuthUser }>('/auth/login', {
      method: 'POST',
      body: { email, password, remember },
    })
    user.value = data.user
    status.value = 'authenticated'
  }

  async function register(name: string, email: string, password: string, passwordConfirmation: string, invitation: string): Promise<void> {
    const data = await api<{ user: AuthUser }>('/auth/register', {
      method: 'POST',
      body: {
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
        invitation,
      },
    })
    user.value = data.user
    status.value = 'authenticated'
  }

  async function logout(): Promise<void> {
    try {
      await api('/auth/logout', { method: 'POST' })
    } finally {
      user.value = null
      status.value = 'guest'
    }
  }

  async function forgotPassword(email: string): Promise<string> {
    const data = await api<{ message: string }>('/auth/forgot-password', { method: 'POST', body: { email } })
    return data.message
  }

  async function resetPassword(payload: {
    token: string
    email: string
    password: string
    password_confirmation: string
  }): Promise<string> {
    const data = await api<{ message: string }>('/auth/reset-password', { method: 'POST', body: payload })
    return data.message
  }

  return {
    user,
    status,
    isAuthenticated,
    isAdmin,
    isGuest,
    bootstrap,
    login,
    register,
    logout,
    forgotPassword,
    resetPassword,
  }
})
