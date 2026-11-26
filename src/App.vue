<script>
import AppHero from '@/components/AppHero.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useEventsStore } from '@/stores/eventsStore';

export default {
  components: { AppHero, AppFooter },
  created() {
    useEventsStore().load();
  }
}
</script>

<template>
  <div>
    <app-hero title="Dirt Rally 2.0 Tracker"></app-hero>

    <main class="bg-light pb-5">
      <router-view />
    </main>

    <app-footer></app-footer>
  </div>
</template>