<script>
import StatCard from './StatCard.vue'
import { toSeconds, formatSeconds } from '@/helpers/time'

/**
 * Best, average, latest and number of runs for the results it is given
 * (worked out here from the results, so it always matches the chart).
 */
export default {
  name: 'StatsRow',
  components: { StatCard },
  props: {
    results: { type: Array, required: true }
  },
  emits: [],
  computed: {
    /** Results that have a time. */
    timed() {
      return this.results.filter(r => r.time)
    },
    /** @returns {string} Fastest time, or a dash when there are none. */
    best() {
      if (!this.timed.length) return '—'
      return formatSeconds(Math.min(...this.timed.map(r => toSeconds(r.time))))
    },
    /** @returns {string} Mean time, or a dash when there are none. */
    average() {
      if (!this.timed.length) return '—'
      const total = this.timed.reduce((sum, r) => sum + toSeconds(r.time), 0)
      return formatSeconds(total / this.timed.length)
    },
    /** The most recent result (by date; the last one added if dates tie). */
    latest() {
      return [...this.timed].sort((a, b) => (a.date || '').localeCompare(b.date || '')).at(-1) || null
    }
  }
}
</script>

<template>
  <div class="row g-3 mb-3">
    <div class="col-6 col-md-3"><stat-card label="Best time" :value="best" /></div>
    <div class="col-6 col-md-3"><stat-card label="Average" :value="average" /></div>
    <div class="col-6 col-md-3">
      <stat-card label="Latest" :value="latest ? latest.time : '—'" :hint="latest?.date || ''" />
    </div>
    <div class="col-6 col-md-3"><stat-card label="Runs" :value="String(timed.length)" /></div>
  </div>
</template>