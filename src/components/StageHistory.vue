<script>
import { toSeconds, formatSeconds } from '@/helpers/time'

/**
 * The best previous times on one stage, fastest first, with the best one pointed out.
 */
export default {
  name: 'StageHistory',
  props: {
    results: { type: Array, required: true },
    stage: { type: String, required: true },
    limit: { type: Number, default: 3 }
  },
  emits: [],
  computed: {
    /** All results for this stage, fastest first. */
    ranked() {
      return this.results
        .filter(r => r.stage === this.stage && r.time)
        .sort((a, b) => toSeconds(a.time) - toSeconds(b.time))
    },
    /** The rows to show (the fastest few). */
    rows() {
      return this.ranked.slice(0, this.limit)
    },
    /** @returns {string} Best time, formatted. */
    best() {
      return this.ranked.length ? formatSeconds(toSeconds(this.ranked[0].time)) : ''
    }
  }
}
</script>

<template>
  <div class="stage-history">
    <template v-if="rows.length">
      <h3 class="h6 text-uppercase text-body-secondary mb-1">Previous times on this stage</h3>
      <table class="table table-sm mb-1">
        <thead>
          <tr><th scope="col">Time</th><th scope="col">Date</th><th scope="col">Cond.</th><th scope="col"><span class="visually-hidden">Personal best</span></th></tr>
        </thead>
        <tbody>
          <tr v-for="(r, i) in rows" :key="r.id" :class="{ 'fw-semibold': i === 0 }">
            <td>{{ r.time }}</td>
            <td>{{ r.date || '–' }}</td>
            <td>{{ r.conditions || '–' }}</td>
            <td><i v-if="r.pb" class="bi bi-star-fill text-warning" aria-label="Personal best"></i></td>
          </tr>
        </tbody>
      </table>
      <p class="small text-body-secondary mb-0">Best: <strong>{{ best }}</strong> · {{ ranked.length }} {{ ranked.length === 1 ? 'run' : 'runs' }}</p>
    </template>
    <p v-else class="small text-body-secondary mb-0">No times on this stage yet. Add a result to start your history.</p>
  </div>
</template>