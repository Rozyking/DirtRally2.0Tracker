import { defineStore } from 'pinia'
import { ResultsApi } from '@/api/ResultsApi'
import { ResultCollection } from '@/collections/ResultCollection'
import { useAuthStore } from './authStore'
import stageData from '@/data/stages.json'

/** Results for the signed-in user, plus which country/stage is selected on the Stage Times tab. */
export const useResultsStore = defineStore('results', {
  state: () => ({
    results: new ResultCollection(),
    selectedCountry: '',
    selectedStage: '',
    loading: false,
    error: '',
  }),

  getters: {
    /** All results for one stage name. */
    forStage: (state) => (stage) => state.results.items.filter(r => r.stage === stage),

    /** Countries that have results, for the Stage Times country select. */
    countriesWithResults: (state) => state.results.countriesWithResults(Object.keys(stageData)),

    /** Results for the selected country (feeds the table). */
    countryResults: (state) =>
      state.results.items.filter(r => r.country === state.selectedCountry),

    /** Results for the selected stage (feeds the chart). */
    selectedStageResults() {
      return this.forStage(this.selectedStage)
    },
  },

  actions: {
    /** Loads this user's results from Firestore. */
    async load() {
      const { user } = useAuthStore()
      this.loading = true
      this.error = ''
      try {
        this.results = new ResultCollection(await ResultsApi.list(user.id))
        this.results.markPersonalBests()
      } catch (e) {
        this.error = 'Could not load your results.'
      } finally {
        this.loading = false
      }
    },

    /** @param {Result} result A Result object (new or edited). */
    async addResult(result) {
      const { user } = useAuthStore()
      if (!result.createdAt) result.createdAt = new Date().toISOString()
      const saved = await ResultsApi.save(user.id, result)
      if (!this.results.items.includes(saved)) this.results.add(saved)
      this.results.markPersonalBests()
    },

    /** @param {Result} result The Result object to delete (not an index). */
    async deleteResult(result) {
      const { user } = useAuthStore()
      await ResultsApi.remove(user.id, result.id)
      this.results.remove(result)
      this.results.markPersonalBests()
    },

    /** Called by the country select. Clears the stage. */
    selectCountry(country) {
      this.selectedCountry = country
      this.selectedStage = ''
    },

    selectStage(stage) { this.selectedStage = stage },
  },
})