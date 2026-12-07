<script>
import StageMap from './StageMap.vue'
import StageHistory from './StageHistory.vue'
import EventSummary from './EventSummary.vue'

/**
 * One event in the accordion: header with progress bar and, when open, either
 * the next stage's map and previous times (in progress) or the full results
 * summary (finished).
 */
export default {
  name: 'EventItem',
  components: { StageMap, StageHistory, EventSummary },
  props: {
    event: { type: Object, required: true },
    isOpen: { type: Boolean, default: false },
    /** Results already set on this event's next stage. */
    history: { type: Array, default: () => [] },
    /** Optional real map image address. */
    mapSrc: { type: String, default: '' }
  },
  emits: ['toggle', 'edit', 'delete', 'add-result']
}
</script>

<template>
  <div class="accordion-item event-item">
    <h2 class="accordion-header">
      <button class="accordion-button" :class="{ collapsed: !isOpen }" type="button" :aria-expanded="isOpen"
        :aria-controls="'event-' + event.id" @click="$emit('toggle')">
        <span class="me-2">{{ event.name }}</span>
        <span v-if="event.isComplete" class="badge text-bg-success me-2">Complete</span>
        <span v-else class="small text-body-secondary me-2">{{ event.results.length }}/{{ event.stageCount }} stages</span>
      </button>
    </h2>
    <div class="progress rounded-0">
      <div class="progress-bar" role="progressbar" :style="{ width: event.progress + '%' }"
        :aria-valuenow="event.progress" aria-valuemin="0" aria-valuemax="100"></div>
    </div>
    <div :id="'event-' + event.id" class="accordion-collapse collapse" :class="{ show: isOpen }">
      <div class="accordion-body">
        <div class="row g-3">
          <div v-if="event.nextStage && !event.isComplete" class="col-md-5">
            <stage-map :stage="event.nextStage" :src="mapSrc" />
          </div>
          <div :class="event.nextStage && !event.isComplete ? 'col-md-7' : 'col-12'">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <p class="mb-1"><strong>{{ event.place }}</strong> — {{ event.car }}</p>
                <p class="mb-1">Rank: {{ event.rank }}</p>
                <p v-if="!event.isComplete" class="mb-1">Next Stage: {{ event.nextStage }}, {{ event.country }}</p>
                <p v-else class="mb-1">{{ event.country }}</p>
                <p v-if="event.date" class="mb-0 small text-body-secondary">Started {{ event.date }}</p>
              </div>
              <div class="d-flex gap-3 ms-2">
                <button type="button" class="btn btn-link p-0" aria-label="Edit event" @click="$emit('edit')"><i class="bi bi-pencil fs-5"></i></button>
                <button type="button" class="btn btn-link p-0" aria-label="Delete event" @click="$emit('delete')"><i class="bi bi-trash fs-5"></i></button>
              </div>
            </div>
            <event-summary v-if="event.isComplete" class="mt-3" :event="event" />
            <stage-history v-else-if="event.nextStage" class="mt-3" :results="history" :stage="event.nextStage" />
          </div>
        </div>
        <button v-if="!event.isComplete" type="button" class="btn btn-custom w-100 mt-3" @click="$emit('add-result')">Add Result</button>
      </div>
    </div>
  </div>
</template>