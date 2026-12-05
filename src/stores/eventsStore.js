import { defineStore } from 'pinia'
import { EventsApi } from '@/api/EventsApi'
import { EventCollection } from '@/collections/EventCollection'
import { useAuthStore } from './authStore'

/** Events for the signed-in user. */
export const useEventsStore = defineStore('events', {
  state: () => ({ events: new EventCollection(), loading: false, error: '' }),

  actions: {
    async load() {
      const { user } = useAuthStore()
      this.loading = true
      this.error = ''
      try {
        this.events = new EventCollection(await EventsApi.list(user.id))
      } catch (e) {
        this.error = 'Could not load your events.'
      } finally {
        this.loading = false
      }
    },

    /**
     * Re-attach each event's Result objects (events only store result ids in Firestore).
     * @param {ResultCollection} results The loaded results collection.
     */
    linkResults(results) {
      this.events.items.forEach(event => {
        const ids = event.resultIds ?? []
        event.results = results.items.filter(r => ids.includes(r.id))
      })
    },

    /** Pass the event OBJECT (not an id or index)  */
    async saveEvent(event) {
      const { user } = useAuthStore()
      const saved = await EventsApi.save(user.id, event)
      if (!this.events.items.includes(saved)) this.events.add(saved) // matches collection API
    },

    async deleteEvent(event) {
      const { user } = useAuthStore()
      await EventsApi.remove(user.id, event.id)
      this.events.remove(event)
    },
  },
})