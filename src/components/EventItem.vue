<script>
import StageMap from './StageMap.vue'
import StageHistory from './StageHistory.vue'
import StageSelect from './StageSelect.vue'
import EventSummary from './EventSummary.vue'
import stageData from '@/data/stages.json'

/**
 * One event in the accordion: header with progress bar and, when open, the event's
 * details plus either a stage history viewer for its country (in progress) or the
 * full results summary (finished).
 */
export default {
  name: 'EventItem',
  components: { StageMap, StageHistory, StageSelect, EventSummary },
  props: {
    event: { type: Object, required: true },
    isOpen: { type: Boolean, default: false },
    /** All of the user's results. The ones in this event's country feed the stage history. */
    results: { type: Array, default: () => [] },
    /** Optional real map image address. */
    mapSrc: { type: String, default: '' }
  },
  emits: ['toggle', 'edit', 'delete', 'add-result'],
  data() {
    return { historyStage: null }
  },
  computed: {
    /** Results set in this event's country. */
    countryResults() {
      return this.results.filter(r => r.country === this.event.country)
    },
    /** Stages in this event's country that have at least one result, in the stage list's order. */
    stagesWithResults() {
      const driven = new Set(this.countryResults.map(r => r.stage))
      return (stageData[this.event.country] || []).filter(stage => driven.has(stage))
    }
  },
  watch: {
    /** Clears the chosen stage if its last result is deleted. */
    stagesWithResults(stages) {
      if (!stages.includes(this.historyStage)) this.historyStage = null
    }
  }
}
</script>

<template>
  <div class="accordion-item event-item">
    <h2 class="accordion-header">
      <button class="accordion-button" :class="{ collapsed: !isOpen }" type="button" :aria-expanded="isOpen"
        :aria-controls="'event-' + event.id" @click="$emit('toggle')">
        <span class="me-2">{{ event.name }}</span>
        <span v-if="event.isComplete" class="badge text-bg-success me-2">Complete</span>
        <span v-else class="small text-body-secondary me-2">{{ event.results.length }}/{{ event.stageCount }}
          stages</span>
      </button>
    </h2>
    <div class="progress rounded-0">
      <div class="progress-bar" role="progressbar" :style="{ width: event.progress + '%' }"
        :aria-valuenow="event.progress" aria-valuemin="0" aria-valuemax="100"></div>
    </div>
    <div :id="'event-' + event.id" class="accordion-collapse collapse" :class="{ show: isOpen }">
      <div class="accordion-body">
        <div class="d-flex justify-content-between align-items-start">
          <div>
            <p class="mb-1">Last placement: <strong>{{ event.lastPlacement }}</strong> — {{ event.car }}</p>
            <p class="mb-1">Rank: {{ event.rank }}</p>
            <p class="mb-1">{{ event.country }}</p>
            <p v-if="event.date" class="mb-0 small text-body-secondary">Started {{ event.date }}</p>
          </div>
          <div class="d-flex gap-3 ms-2">
            <!-- finished events (the History tab) can't be edited -->
            <button v-if="!event.isComplete" type="button" class="btn btn-link p-0" aria-label="Edit event"
              @click="$emit('edit')"><i class="bi bi-pencil fs-5"></i></button>
            <button type="button" class="btn btn-link p-0" aria-label="Delete event" @click="$emit('delete')"><i
                class="bi bi-trash fs-5"></i></button>
          </div>
        </div>

        <event-summary v-if="event.isComplete" class="mt-3" :event="event" />

        <template v-else>
          <div class="mt-3">
            <h3 class="h6 text-uppercase text-body-secondary mb-2">Stage history in {{ event.country }}</h3>
            <p v-if="!stagesWithResults.length" class="small text-body-secondary mb-0">
              No stage times in {{ event.country }} yet. Add a result to start your history.
            </p>
            <template v-else>
              <stage-select :id="'history-stage-' + event.id" v-model="historyStage" :stages="stagesWithResults"
                placeholder="Choose a stage to see your times" allow-clear class="mb-3" />
              <div v-if="historyStage" class="row g-3">
                <div class="col-md-5">
                  <stage-map :stage="historyStage" :src="mapSrc" />
                </div>
                <div class="col-md-7">
                  <stage-history :results="countryResults" :stage="historyStage" />
                </div>
              </div>
            </template>
          </div>
          <button type="button" class="btn btn-custom w-100 mt-3" @click="$emit('add-result')">Add Result</button>
        </template>
      </div>
    </div>
  </div>
</template>
