<script>
import { useEventsStore } from '@/stores/eventsStore'
import { useResultsStore } from '@/stores/resultsStore'
import EventList from '@/components/EventList.vue'
import EventFormModal from '@/components/EventFormModal.vue'
import ResultFormModal from '@/components/ResultFormModal.vue'
import SkeletonRows from '@/components/SkeletonRows.vue'
import stageData from '@/data/stages.json'
import cars from '@/data/cars.json'
import { groupCars } from '@/helpers/groupCars'
import { RallyEvent } from '@/models/RallyEvent'
import { Result } from '@/models/Result'
import { useAuthStore } from '@/stores/authStore'

/** Events tab. Owns the modal state; all data goes through the stores. */
export default {
  name: 'EventsView',
  components: { EventList, EventFormModal, ResultFormModal, SkeletonRows },
  data() {
    return {
      showEventModal: false,
      eventBeingEdited: null,   // a RallyEvent when editing, null when adding
      showResultModal: false,
      resultDefaults: {},       // pre-filled values for the result form
      resultEvent: null,        // the event a result is being added from (null = none)
      countries: Object.keys(stageData),
      stageData,
      carGroups: groupCars(cars),
    }
  },
  computed: {
    /** Profile defaults used to pre-fill a new event. */
    profileDefaults() { return useAuthStore().user?.formDefaults ?? {} },
    eventsStore() { return useEventsStore() },
    resultsStore() { return useResultsStore() },
  },
  async mounted() {
    // Load both, then link each event to its results (events only store result ids).
    await Promise.all([this.eventsStore.load(), this.resultsStore.load()])
    this.eventsStore.linkResults(this.resultsStore.results)
  },
  methods: {
    /** Opens the event modal empty. */
    openAddEvent() { this.eventBeingEdited = null; this.showEventModal = true },

    /** @param {RallyEvent} event The event to edit. */
    openEditEvent(event) { this.eventBeingEdited = event; this.showEventModal = true },

    /**
     * The modal emits a plain form object; turn it into a RallyEvent model before saving.
     * @param {Object} form From EventFormModal's save emit.
     */
    async saveEvent(form) {
      let event = this.eventBeingEdited
      if (event) {
        event.applyForm(form)
        event.recalculateProgress()
      } else {
        event = new RallyEvent(RallyEvent.fieldsFromForm(form))
      }
      await this.eventsStore.saveEvent(event)
      this.showEventModal = false
    },

    /** @param {RallyEvent} event */
    async onDeleteEvent(event) {
      if (!confirm(`Delete "${event.name}"?`)) return
      await this.eventsStore.deleteEvent(event)
    },

    /** Opens the result form with the event's details filled in (car locked, stage pre-filled). */
    openAddResult(event) {
      this.resultEvent = event
      this.resultDefaults = { car: event.car, country: event.country, stage: event.nextStage }
      this.showResultModal = true
    },

    /**
     * Saves the result, then attaches it to the event it was added from so progress updates.
     * @param {Object} data Plain form object from ResultForm.
     */
    async addResult(data) {
      const result = new Result(data)
      await this.resultsStore.addResult(result)
      if (this.resultEvent) {
        this.resultEvent.addResult(result)
        await this.eventsStore.saveEvent(this.resultEvent)
      }
      this.closeResultModal()
    },

    closeResultModal() {
      this.showResultModal = false
      this.resultDefaults = {}
      this.resultEvent = null
    },
  },
}
</script>

<template>
  <div class="container py-3">
    <h2 class="h4 text-center mb-3">Events</h2>

    <SkeletonRows :loading="eventsStore.loading" :rows="3">
      <p v-if="eventsStore.error" class="alert alert-danger">{{ eventsStore.error }}</p>
      <p v-else-if="!eventsStore.events.items.length" class="text-center text-muted">
        No events yet. Add your first one!
      </p>
      <EventList v-else :events="eventsStore.events.items" @edit="openEditEvent" @delete="onDeleteEvent"
        @add-result="openAddResult" />
    </SkeletonRows>

    <button class="btn btn-custom w-100 mt-3" @click="openAddEvent">Add Event</button>

    <result-form-modal :show="showResultModal" :initial-values="resultDefaults" lock-context @save="addResult"
      @close="closeResultModal" />

    <event-form-modal :defaults="profileDefaults" :show="showEventModal" :event="eventBeingEdited" :countries="countries" :stage-data="stageData"
      :car-groups="carGroups" @save="saveEvent" @close="showEventModal = false" />
  </div>
</template>