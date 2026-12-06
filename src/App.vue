<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AppSidebar from './components/layout/AppSidebar.vue'
import AppTopbar from './components/layout/AppTopbar.vue'
import { useAuthStore } from '@/stores/auth'
import { useSyncStore } from '@/stores/sync'
import { setSyncEnabled } from '@/lib/sync-queue'

const mobileNavOpen = ref(false)
const auth = useAuthStore()
const sync = useSyncStore()

onMounted(async () => {
  await auth.bootstrap()
  if (auth.isAuthenticated) {
    setSyncEnabled(true)
    await sync.afterLogin()
  } else {
    setSyncEnabled(false)
  }
  window.addEventListener('online', sync.onOnline)
  window.addEventListener('offline', sync.onOffline)
})

onBeforeUnmount(() => {
  window.removeEventListener('online', sync.onOnline)
  window.removeEventListener('offline', sync.onOffline)
})
</script>

<template>
  <div class="relative flex min-h-screen bg-bg text-ink">
    <div class="pointer-events-none fixed inset-0 overflow-hidden">
      <div class="app-grid-bg absolute inset-0" />
      <div class="glow-orb -top-32 right-[-10%] h-[420px] w-[420px] bg-accent/10" />
      <div class="glow-orb bottom-[-15%] left-[10%] h-[360px] w-[360px] bg-accent-2/10" />
    </div>

    <Transition name="overlay">
      <div
        v-if="mobileNavOpen"
        class="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
        @click="mobileNavOpen = false"
      />
    </Transition>

    <AppSidebar :mobile-open="mobileNavOpen" @close="mobileNavOpen = false" />

    <div class="relative flex min-w-0 flex-1 flex-col">
      <AppTopbar @toggle-mobile="mobileNavOpen = true" />
      <main class="mx-auto w-full max-w-[1500px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <RouterView v-slot="{ Component }">
          <Transition name="page" mode="out-in">
            <component :is="Component" />
          </Transition>
        </RouterView>
      </main>
      <footer class="border-t border-line px-6 py-5 text-center text-[11px] text-ink-mute">
        Developer RPG Academy · персональная академия frontend-разработчика · без AI, только знания и практика
      </footer>
    </div>
  </div>
</template>

<style scoped>
.page-enter-active,
.page-leave-active {
  transition: opacity 160ms ease, transform 160ms ease;
}
.page-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.page-leave-to {
  opacity: 0;
}

.overlay-enter-active,
.overlay-leave-active {
  transition: opacity 200ms ease;
}
.overlay-enter-from,
.overlay-leave-to {
  opacity: 0;
}
</style>
