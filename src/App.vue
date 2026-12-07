<script>
import AppHero from '@/components/AppHero.vue'
import AppFooter from '@/components/AppFooter.vue'
import TabBar from '@/components/TabBar.vue'
import UserMenu from '@/components/UserMenu.vue'
import { useAuthStore } from '@/stores/authStore'

/** App shell: banner, user menu, tabs, routed view, footer. Data loading lives in the views. */
export default {
  components: { AppHero, AppFooter, TabBar, UserMenu },
  computed: {
    auth() { return useAuthStore() }
  },
  data() {
    return {
      tabs: [
        { to: '/events', label: 'Events', icon: 'flag' },
        { to: '/times', label: 'Stage Times', icon: 'stopwatch' }
      ]
    }
  },
  methods: {
    async logout() {
      await this.auth.signOut()
      this.$router.push({ name: 'login' })
    }
  }
}
</script>

<template>
  <!-- data-bs-theme switches Bootstrap between light and dark for everything inside -->
  <div class="main-app bg-body text-body" :data-bs-theme="auth.user?.theme || 'light'">
    <div class="position-relative">
      <app-hero title="Dirt Rally 2.0 Tracker"></app-hero>
      <user-menu v-if="auth.user" class="position-absolute top-0 end-0 m-2" :user="auth.user"
        @profile="$router.push('/profile')" @logout="logout"></user-menu>
    </div>
    <tab-bar v-if="auth.user" :tabs="tabs"></tab-bar>

    <main class="bg-body-tertiary pb-5 flex-grow-1">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <app-footer></app-footer>
  </div>
</template>