<script>
import { mapStores } from 'pinia'
import { useEventsStore } from '@/stores/eventsStore'
import { useResultsStore } from '@/stores/resultsStore'

export default {
  name: 'EventsView',
  computed: {
    ...mapStores(useEventsStore, useResultsStore)
  }
}
</script>

<template>
  <div class="container py-4">
    <h2 class="text-center">Events</h2>
    <p class="text-center">
      {{ eventsStore.events.length }} events,
      {{ resultsStore.results.length }} results
    </p>
  </div>
</template>