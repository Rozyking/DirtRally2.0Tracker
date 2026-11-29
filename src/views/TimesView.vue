<script>
import { mapStores } from 'pinia'
import { useResultsStore } from '@/stores/resultsStore'
import CountrySelect from '@/components/CountrySelect.vue'
import StageTimesTable from '@/components/StageTimesTable.vue'
import StageChart from '@/components/StageChart.vue'
import ResultFormModal from '@/components/ResultFormModal.vue'
import stageData from '@/data/stages.json'

export default {
    name: 'TimesView',
    components: { CountrySelect, StageTimesTable, StageChart, ResultFormModal },
    data() {
        return {
            stageData,
            showResultModal: false
        };
    },
    computed: {
        ...mapStores(useResultsStore),
        countries() {
            return Object.keys(this.stageData);
        },
        selectedCountry: {
            get() { return this.resultsStore.selectedCountry },
            set(country) {
                this.resultsStore.selectedCountry = country
                this.resultsStore.selectedStage = null
            }
        },
        selectedStage: {
            get() { return this.resultsStore.selectedStage },
            set(stage) { this.resultsStore.selectedStage = stage }
        },
        stageResults() {
            return this.resultsStore.forCountry(this.selectedCountry);
        },
        resultDefaults() {
            return { country: this.selectedCountry, stage: this.selectedStage };
        }
    },
    methods: {
        addResult(data) {
            const result = this.resultsStore.addResult(data);
            this.resultsStore.selectResult(result);
            this.showResultModal = false;
        },
        deleteResult(result) {
            this.resultsStore.deleteResult(result);
            if (!this.stageResults.some(r => r.stage === this.selectedStage)) {
                this.selectedStage = null;
            }
        }
    }
}
</script>

<template>
    <div class="container pb-5">
        <result-form-modal :show="showResultModal" :initial-values="resultDefaults" @save="addResult"
            @close="showResultModal = false">
        </result-form-modal>

        <div class="row pb-4">
            <div class="col-lg-6 mt-4">
                <h2 class="text-center mt-3 mb-2">Stage Times</h2>
                <country-select id="countrySelect" v-model="selectedCountry" :countries="countries" label="Country"
                    placeholder="Choose a country to view times" allow-clear class="mb-3">
                </country-select>

                <stage-times-table :results="stageResults" :selected-country="selectedCountry"
                    :selected-stage="selectedStage" @select-stage="selectedStage = $event"
                    @delete-result="deleteResult">
                </stage-times-table>

                <button type="button" class="btn btn-custom w-100 py-3" @click="showResultModal = true">
                    Add Result
                </button>
            </div>
            <div class="col-lg-6 mt-4">
                <h2 class="text-center mt-3 mb-2">Stage Chart</h2>
                <stage-chart :results="stageResults" :selected-stage="selectedStage"></stage-chart>
            </div>
        </div>
    </div>
</template>