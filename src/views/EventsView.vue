<script>
import { mapStores } from 'pinia'
import { useEventsStore } from '@/stores/eventsStore'
import { useResultsStore } from '@/stores/resultsStore'
import EventList from '@/components/EventList.vue'
import EventFormModal from '@/components/EventFormModal.vue'
import ResultFormModal from '@/components/ResultFormModal.vue'
import stageData from '@/data/stages.json'
import cars from '@/data/cars.json'
import { groupCars } from '@/helpers/groupCars'

export default {
  name: 'EventsView',
  components: { EventList, EventFormModal, ResultFormModal },
  data() {
    return {
      stageData,
      carGroups: groupCars(cars),
      showEventModal: false,
      eventBeingEdited: null,
      showResultModal: false,
      resultEvent: null
    };
  },
  computed: {
    ...mapStores(useEventsStore, useResultsStore),
    events() {
      return this.eventsStore.events.items;
    },
    countries() {
      return Object.keys(this.stageData);
    },
    resultDefaults() {
      if (!this.resultEvent) return {}
      return {
        country: this.resultEvent.country,
        stage: this.resultEvent.nextStage,
        car: this.resultEvent.car
      };
    }
  },
  methods: {
    startAddEvent() {
      this.eventBeingEdited = null;
      this.showEventModal = true;
    },
    editEvent(event) {
      this.eventBeingEdited = event;
      this.showEventModal = true;
    },
    saveEvent(form) {
      this.eventsStore.saveEvent(form, this.eventBeingEdited);
      this.showEventModal = false;
      this.eventBeingEdited = null;
    },
    deleteEvent(event) {
      if (!confirm('Delete "' + event.name + '"?')) return;
      this.eventsStore.deleteEvent(event)
    },
    prefillResultForEvent(event) {
      this.resultEvent = event;
      this.showResultModal = true;
    },
    closeResultModal() {
      this.showResultModal = false;
      this.resultEvent = null;
    },
    addResult(data) {
      const result = this.resultsStore.addResult(data, this.resultEvent);
      this.resultsStore.selectResult(result);
      this.closeResultModal();
    },
  }
}
</script>

<template>
  <div class="container pt-3 pb-5">
    <result-form-modal :show="showResultModal" :initial-values="resultDefaults" lock-context @save="addResult"
      @close="closeResultModal">
    </result-form-modal>

    <event-form-modal :show="showEventModal" :event="eventBeingEdited" :countries="countries" :stage-data="stageData"
      :car-groups="carGroups" @save="saveEvent" @close="showEventModal = false">
    </event-form-modal>


    <event-list class="mb-3" :events="events" @edit="editEvent" @delete="deleteEvent"
      @add-result="prefillResultForEvent">
    </event-list>
    <button type="button" class="btn btn-custom w-100 py-4 fs-4" @click="startAddEvent">
      Add Event
    </button>


  </div>
</template>