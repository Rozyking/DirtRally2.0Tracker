<script>
import AppHero from '@/components/AppHero.vue'
import AppFooter from '@/components/AppFooter.vue'
import TabBar from '@/components/TabBar.vue'
import { useEventsStore } from '@/stores/eventsStore'
import { useAuthStore } from '@/stores/authStore'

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
  created() {
    useEventsStore().load()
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
    <button v-if="auth.user" class="btn btn-sm btn-outline-light" @click="logout">Log out</button>
    <app-hero title="Dirt Rally 2.0 Tracker"></app-hero>
    <tab-bar :tabs="tabs"></tab-bar>

    <main class="bg-light pb-5">
      <router-view />
    </main>

    <app-footer></app-footer>
  </div>
</template>