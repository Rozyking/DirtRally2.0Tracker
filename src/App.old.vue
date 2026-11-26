<script>
import CountrySelect from '@/components/CountrySelect.vue'
import EventList from '@/components/EventList.vue'
import EventFormModal from '@/components/EventFormModal.vue'
import BaseModal from '@/components/BaseModal.vue'
import ResultForm from '@/components/ResultForm.vue'
import StageTimesTable from '@/components/StageTimesTable.vue'
import StageChart from '@/components/StageChart.vue'
import stageData from '@/data/stages.json'
import cars from '@/data/cars.json'
import { getSeedData } from '@/data/seed'
import { groupCars } from '@/helpers/groupCars'
import AppHero from '@/components/AppHero.vue'
import AppFooter from '@/components/AppFooter.vue'
import { RallyTracker } from '@/models/RallyTracker'

export default {
  components: {
    CountrySelect, EventList, EventFormModal, BaseModal,
    ResultForm, StageTimesTable, StageChart, AppHero, AppFooter
  },
  data() {
    const seed = getSeedData()
    return {
      stageData,
      carGroups: groupCars(cars),
      // view-model (RallyTracker): owns the event/result collections and their rules
      tracker: RallyTracker.fromSeed(seed),
      selectedCountry: null,
      selectedStage: null,
      // modal state: whole objects are stored
      showEventModal: false,
      eventBeingEdited: null,
      showResultModal: false,
      resultEvent: null
    }
  },
  computed: {
    events() {
      return this.tracker.events.items;
    },
    countries() {
      return Object.keys(this.stageData);
    },
    // results for the selected country (empty until a country is chosen)
    stageResults() {
      return this.tracker.results.forCountry(this.selectedCountry);
    },
    // the car is locked when the result is being added from an event
    lockResultContext() {
      return this.resultEvent !== null;
    },
    resultDefaults() {
      if (this.resultEvent) {
        return {
          country: this.resultEvent.country,
          stage: this.resultEvent.nextStage,
          car: this.resultEvent.car
        };
      }
      return { country: this.selectedCountry, stage: this.selectedStage };
    }
  },
  watch: {
    // a stage from one country makes no sense in another
    selectedCountry() {
      this.selectedStage = null;
    }
  },
  methods: {
    //events (data rules are in RallyTracker / RallyEvent) 
    startAddEvent() {
      this.eventBeingEdited = null;
      this.showEventModal = true;
    },
    editEvent(event) {
      this.eventBeingEdited = event;
      this.showEventModal = true;
    },
    saveEvent(form) {
      this.tracker.saveEvent(form, this.eventBeingEdited);
      this.showEventModal = false;
      this.eventBeingEdited = null;
    },
    deleteEvent(event) {
      if (!confirm('Delete "' + event.name + '"?')) 
      return;
      this.tracker.deleteEvent(event);
    },

    // results
    startAddResult() {
      this.resultEvent = null;
      this.showResultModal = true;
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
      const result = this.tracker.addResult(data, this.resultEvent);
      // jump to the new result; shows in the table and chart
      this.selectedCountry = result.country;
      this.$nextTick(() => { this.selectedStage = result.stage });
      this.closeResultModal();
    },
    deleteResult(result) {
      this.tracker.deleteResult(result);
      if (!this.stageResults.some(r => r.stage === this.selectedStage)) {
        this.selectedStage = null;
      }
    }
  }
}
</script>

<template>
  <div>
    <app-hero title="Dirt Rally 2.0 Tracker"></app-hero>

    <!-- Results modal uses BaseModal component -->
    <base-modal :show="showResultModal" title="Enter Result" @close="closeResultModal">
      <result-form :initial-values="resultDefaults" :countries="countries" :stage-data="stageData"
        :car-groups="carGroups" :lock-context="lockResultContext" @save="addResult" @cancel="closeResultModal">
      </result-form>
    </base-modal>

    <!-- Events Modal uses BaseModal component -->
    <event-form-modal :show="showEventModal" :event="eventBeingEdited" :countries="countries" :stage-data="stageData"
      :car-groups="carGroups" @save="saveEvent" @close="showEventModal = false">
    </event-form-modal>

    <main class="bg-light pb-5">
      <!-- Main container for all page content -->
      <div class="container pb-5">
        <div class="text-center pt-3 mb-3">
          <h2>Events</h2>
        </div>
        <!-- First row: Current events & add event button -->
        <div class="row align-items-center my-3">
          <!-- Current Events table component - Format buttons for adding events to the right on desktop, underneath on mobile -->
          <event-list class="col-lg-8 mb-3" :events="events" @edit="editEvent" @delete="deleteEvent"
            @add-result="prefillResultForEvent">
          </event-list>

          <div class="col-lg-4 align-self-start">
            <button type="button" class="btn btn-custom w-100 py-5 fs-4" @click="startAddEvent">
              Add Event</button>
          </div>
        </div>
        <!-- Second row: Stages and Statistics -->
        <div class="row pb-4">
          <div class="col-lg-6 mt-4">
            <h2 class="text-center mt-3 mb-2">Stage Times</h2>
            <!-- CountrySelect component -->
            <country-select id="countrySelect" v-model="selectedCountry" :countries="countries" label="Country"
              placeholder="Choose a country to view times" allow-clear class="mb-3">
            </country-select>

            <!-- Stage times table component -->
            <stage-times-table :results="stageResults" :selected-country="selectedCountry"
              :selected-stage="selectedStage" @select-stage="selectedStage = $event" @delete-result="deleteResult">
            </stage-times-table>

            <!-- Opens the same Enter Result modal, with the selected country prefilled -->
            <button type="button" class="btn btn-custom w-100 py-3" @click="startAddResult">
              Add Result
            </button>
          </div>
          <div class="col-lg-6 mt-4">
            <h2 class="text-center mt-3 mb-2">Stage Chart</h2>
            <!-- Chart.js component -->
            <stage-chart :results="stageResults" :selected-stage="selectedStage"></stage-chart>
          </div>
        </div>
      </div>
    </main>
    <app-footer></app-footer>
  </div>
</template>
