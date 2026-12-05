<script>
import ProfileForm from '@/components/ProfileForm.vue'
import { useAuthStore } from '@/stores/authStore'
import { useEventsStore } from '@/stores/eventsStore'
import { useResultsStore } from '@/stores/resultsStore'
import stageData from '@/data/stages.json'
import cars from '@/data/cars.json'
import { groupCars } from '@/helpers/groupCars'

/** Profile page. Reads and saves through authStore; counts come from the events and results stores. */
export default {
  name: 'ProfileView',
  components: { ProfileForm },
  data() {
    return {
      countries: Object.keys(stageData),
      carGroups: groupCars(cars),
      saved: false
    }
  },
  computed: {
    auth() { return useAuthStore() },
    eventsStore() { return useEventsStore() },
    resultsStore() { return useResultsStore() }
  },
  mounted() {
    // Loaded here so the totals are right even if this is the first page visited.
    this.eventsStore.load()
    this.resultsStore.load()
  },
  methods: {
    /**
     * Saves the profile and shows a short confirmation.
     * @param {Object} fields Editable fields from ProfileForm.
     */
    async onSave(fields) {
      this.saved = await this.auth.saveProfile(fields)
      if (this.saved) setTimeout(() => { this.saved = false }, 3000)
    },

    async onLogout() {
      await this.auth.signOut()
      this.$router.push({ name: 'login' })
    }
  }
}
</script>

<template>
  <div class="container py-3">
    <div class="profile-column mx-auto">
      <h2 class="h4 text-center mb-3">Profile</h2>
      <div v-if="saved" class="alert alert-success py-2" role="status">Profile saved.</div>
      <profile-form v-if="auth.user" :profile="auth.user" :countries="countries" :car-groups="carGroups"
        :event-count="eventsStore.events.items.length" :result-count="resultsStore.results.items.length"
        :loading="auth.loading" :error="auth.error" @save="onSave" @logout="onLogout" />
    </div>
  </div>
</template>

<style scoped>
.profile-column {
  max-width: 600px;
}
</style>