<script>
import CountrySelect from '@/components/CountrySelect.vue'
import StageSelect from '@/components/StageSelect.vue'
import StageChart from '@/components/StageChart.vue'
import StageTimesTable from '@/components/StageTimesTable.vue'
import ResultFormModal from '@/components/ResultFormModal.vue'
import SkeletonRows from '@/components/SkeletonRows.vue'
import { useResultsStore } from '@/stores/resultsStore'
import { Result } from '@/models/Result'
import stageData from '@/data/stages.json'
import { useAuthStore } from '@/stores/authStore'

/** Stage Times tab. Selection lives in resultsStore so it survives tab switches. */
export default {
  name: 'TimesView',
  components: { CountrySelect, StageSelect, StageChart, StageTimesTable, ResultFormModal, SkeletonRows },
  data() {
    return {
      showResultModal: false,
    }
  },
  computed: {
    /** Profile defaults used to pre-fill a new event. */
    profileDefaults() { return useAuthStore().user?.formDefaults ?? {} },
    store() { return useResultsStore() },
    /** Only countries that have at least one result. */
    countries() { return this.store.countriesWithResults },
    /** Stages for the selected country (empty until a country is chosen). */
    stages() { return stageData[this.store.selectedCountry] || [] },
  },
  watch: {
    /** If the selected country's last result is deleted, clear the selection. */
    countries(list) {
      if (this.store.selectedCountry && !list.includes(this.store.selectedCountry)) this.store.selectCountry('')
    },
  },
  mounted() {
    this.store.load()
  },
  methods: {
    /** @param {Object} data Plain form object from ResultForm. */
    async onSaveResult(data) {
      await this.store.addResult(new Result(data))
      this.showResultModal = false
    },
  },
}
</script>

<template>
  <div class="container py-3">

    <SkeletonRows :loading="store.loading" :rows="4">
      <p v-if="store.error" class="alert alert-danger">{{ store.error }}</p>

      <div class="row g-3 mb-3">
        <div class="col-md-6">
          <CountrySelect id="timesCountry" :countries="countries" :model-value="store.selectedCountry || null"
            :disabled="!countries.length" :placeholder="countries.length ? 'Choose a country' : 'No results yet'"
            @update:model-value="store.selectCountry" />
        </div>
        <div class="col-md-6">
          <StageSelect id="timesStage" :stages="stages" :disabled="!store.selectedCountry"
            :model-value="store.selectedStage || null" @update:model-value="store.selectStage" />
        </div>
      </div>

      <StageChart :results="store.selectedStageResults" :selected-stage="store.selectedStage || null" />

      <StageTimesTable :results="store.countryResults" :selected-country="store.selectedCountry || null"
        :selected-stage="store.selectedStage || null" @select-stage="store.selectStage"
        @delete-result="store.deleteResult" />
    </SkeletonRows>

    <button class="btn btn-custom w-100 mt-3" @click="showResultModal = true">Add Result</button>

    <result-form-modal :initial-values="profileDefaults" :show="showResultModal" @save="onSaveResult" @close="showResultModal = false" />
  </div>
</template>