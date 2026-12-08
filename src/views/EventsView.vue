<script>
import { useEventsStore } from '@/stores/eventsStore'
import { useResultsStore } from '@/stores/resultsStore'
import EventList from '@/components/EventList.vue'
import EventCategoryTabs from '@/components/EventCategoryTabs.vue'
import EmptyState from '@/components/EmptyState.vue'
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
  components: { EventList, EventCategoryTabs, EmptyState, EventFormModal, ResultFormModal, SkeletonRows },
  data() {
    return {
      category: 'career',       // which tab is showing: 'career' | 'challenge' | 'history'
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
    /** Events store (Pinia). */
    eventsStore() { return useEventsStore() },
    /** Results store (Pinia). */
    resultsStore() { return useResultsStore() },

    /** Tab options with a count badge for each group. */
    categoryOptions() {
      const events = this.eventsStore.events
      return [
        { value: 'career', label: 'Career', icon: 'trophy', count: events.activeIn('career').length },
        { value: 'challenge', label: 'Challenges', icon: 'lightning-charge', count: events.activeIn('challenge').length },
        { value: 'history', label: 'History', icon: 'clock-history', count: events.completed().length },
      ]
    },

    /** Events for the selected tab. */
    visibleEvents() {
      const events = this.eventsStore.events
      return this.category === 'history' ? events.completed() : events.activeIn(this.category)
    },

    /** History tab: finished events split into career events and challenges (empty groups left out). */
    historyGroups() {
      const events = this.eventsStore.events
      return [
        { key: 'career', label: 'Career events', events: events.completedIn('career') },
        { key: 'challenge', label: 'Challenges', events: events.completedIn('challenge') },
      ].filter(group => group.events.length)
    },

    /** Message shown when the selected tab has no events. */
    emptyText() {
      const messages = {
        career: 'No career events in progress.',
        challenge: 'No challenges in progress.',
        history: 'Finished events show up here once every stage has a result.',
      }
      return messages[this.category]
    },
  },
  /** Load events and results, then link each event to its results. */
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

    /** Closes the result form and forgets which event it was opened from. */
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
      <empty-state v-else-if="!eventsStore.events.items.length" icon="flag"
        message="No events yet. Log your first rally event to start tracking progress.">
        <button class="btn btn-custom" @click="openAddEvent">Add your first event</button>
      </empty-state>
      <template v-else>
        <event-category-tabs v-model="category" :options="categoryOptions" />
        <template v-if="category === 'history'">
          <section v-for="group in historyGroups" :key="group.key" class="mb-4">
            <h3 class="h6 text-uppercase text-body-secondary mb-2">{{ group.label }}</h3>
            <EventList :events="group.events" :results="resultsStore.results.items" @edit="openEditEvent"
              @delete="onDeleteEvent" @add-result="openAddResult" />
          </section>
          <p v-if="!historyGroups.length" class="text-center text-muted p-4 mb-0">{{ emptyText }}</p>
        </template>
        <EventList v-else :key="category" :events="visibleEvents" :results="resultsStore.results.items"
          :empty-text="emptyText" @edit="openEditEvent" @delete="onDeleteEvent" @add-result="openAddResult" />
      </template>
    </SkeletonRows>

    <button class="btn btn-custom d-block mx-auto w-75 mt-3 py-3" @click="openAddEvent">Add Event</button>

    <result-form-modal :show="showResultModal" :initial-values="resultDefaults" lock-context @save="addResult"
      @close="closeResultModal" />

    <event-form-modal :defaults="profileDefaults" :show="showEventModal" :event="eventBeingEdited"
      :countries="countries" :stage-data="stageData" :car-groups="carGroups" @save="saveEvent"
      @close="showEventModal = false" />
  </div>
</template>