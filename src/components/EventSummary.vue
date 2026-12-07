<script>
import { toSeconds, formatSeconds } from '@/helpers/time'

/**
 * Wrap-up for a finished event or challenge: every stage result, the total
 * time and how many personal bests it produced.
 */
export default {
  name: 'EventSummary',
  props: {
    /** @type {import('@/models/RallyEvent').RallyEvent} */
    event: { type: Object, required: true }
  },
  emits: [],
  computed: {
    /** The event's results, oldest first (the order they were driven). */
    rows() {
      return [...this.event.results].sort((a, b) => (a.date || '').localeCompare(b.date || ''))
    },
    /** @returns {string} All stage times added together, or a dash when there are none. */
    totalTime() {
      const timed = this.rows.filter(r => r.time)
      if (!timed.length) return '—'
      return formatSeconds(timed.reduce((sum, r) => sum + toSeconds(r.time), 0))
    },
    /** How many of the results were personal bests. */
    pbCount() {
      return this.rows.filter(r => r.pb).length
    }
  }
}
</script>

<template>
  <div class="event-summary">
    <h3 class="h6 text-uppercase text-body-secondary mb-1">Event results</h3>
    <div v-if="rows.length" class="table-responsive">
      <table class="table table-sm mb-1">
        <thead>
          <tr>
            <th scope="col">Stage</th><th scope="col">Time</th><th scope="col">Pos.</th><th scope="col">Cond.</th>
            <th scope="col"><span class="visually-hidden">Personal best</span></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in rows" :key="r.id">
            <td>{{ r.stage }}</td>
            <td>{{ r.time }}</td>
            <td>{{ r.position ?? '–' }}</td>
            <td>{{ r.conditions || '–' }}</td>
            <td><i v-if="r.pb" class="bi bi-star-fill text-warning" aria-label="Personal best"></i></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-else class="small text-body-secondary mb-1">No stage results are linked to this event.</p>
    <p class="small mb-0">
      Total time: <strong>{{ totalTime }}</strong> · {{ rows.length }} {{ rows.length === 1 ? 'stage' : 'stages' }}
      · {{ pbCount }} personal {{ pbCount === 1 ? 'best' : 'bests' }}
    </p>
  </div>
</template>