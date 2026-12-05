<script>
import AppHero from '@/components/AppHero.vue'
import AppFooter from '@/components/AppFooter.vue'
import TabBar from '@/components/TabBar.vue'
import { useAuthStore } from '@/stores/authStore'

/** App shell: banner, tabs, routed view, footer. Data loading lives in the views. */
export default {
  components: { AppHero, AppFooter, TabBar },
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
  <div>
    <div class="position-relative">
      <app-hero title="Dirt Rally 2.0 Tracker"></app-hero>
      <button v-if="auth.user" class="btn btn-sm btn-outline-light position-absolute top-0 end-0 m-2"
        @click="logout">Log out</button>
    </div>

    <main class="bg-light pb-5">
      <tab-bar v-if="auth.user" :tabs="tabs"></tab-bar>
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <app-footer></app-footer>
  </div>
</template>