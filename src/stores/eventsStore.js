import { defineStore } from 'pinia'
import { EventCollection } from '@/collections/EventCollection'
import { RallyEvent } from '@/models/RallyEvent'
import { getSeedData } from '@/data/seed'
import { useResultsStore } from '@/stores/resultsStore'

export const useEventsStore = defineStore('events', {
    state: () => ({
        events: new EventCollection(),
        loading: false
    }),

    actions: {
        /**
         * Load results first, then build events that point to the Result objects
         */
        async load() {
            this.loading = true;
            const resultsStore = useResultsStore();
            await resultsStore.load();

            const seed = getSeedData()
            this.events = new EventCollection(seed.events.map(e => {
                const linked = (e.results ?? [])
                    .map(r => resultsStore.results.findById(r.id))
                    .filter(Boolean)
                return new RallyEvent({ ...e, results: linked})
            }))
            this.loading = false;
        },

        /**
         * Create a new event or update an existing one.
         * @param {Object} form Data from EventFormModal
         * @param {RallyEvent|null} [existing] Event being edited
         * @returns {RallyEvent}
         */
        saveEvent(form, existing = null) {
            if (existing) {
                existing.applyForm(form)
                return existing;
            }
            return this.events.add(new RallyEvent(RallyEvent.fieldsFromForm(form)));
        },

        /**
         * Delete an event but not its saved results.
         * @param {RallyEvent} event
         */
        deleteEvent(event) {
            this.events.remove(event);
        }
    }
})