import { defineStore } from 'pinia';
import { ResultCollection } from '@/collections/ResultCollection';
import { Result } from '@/models/Result';
import { getSeedData } from '@/data/seed';
import { useEventsStore } from '@/stores/eventsStore';

export const useResultsStore = defineStore('results', {
    state: () => ({
        results: new ResultCollection(),
        loading: false,
        selectedCountry: null,
        selectedStage: null
    }),

    getters: {
        /**@returns {function(string|null): Result[]} results set in a country */
        forCountry: (state) => (country) => state.results.forCountry(country)
    },

    actions: {
        /** 
         * Fill the store. Uses seed data for now; Firestore will replace this later
         */
        async load() {
            this.loading = true;
            const seed = getSeedData();
            this.results = new ResultCollection(seed.results.map(r => new Result(r)));
            this.loading = false;
        },

        /**
         * Record a result and attach it to an event if one is given
         * @param {Object} data Data from ResultForm
         * @param {RallyEvent|null} [event]
         * @returns {Result}
         */
        addResult(data, event = null) {
            const result = this.results.add(new Result(data));
            if (event) event.addResult(result)
                return result;
        },

        /**
         * Delete a result everywhere (collection and every event)
         * @param {Result} result
         */
        deleteResult(result) {
            this.results.remove(result);
            useEventsStore().events.removeResult(result);
        },

        /**
         * Point the Stage Times tab at a result's country and stage
         * @param {Result} result
         */
        selectResult(result) {
            this.selectedCountry = result.country;
            this.selectedStage = result.stage;
        }
    }
})