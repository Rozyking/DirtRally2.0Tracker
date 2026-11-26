import { EventCollection } from '@/collections/EventCollection'
import { ResultCollection } from '@/collections/ResultCollection'
import { RallyEvent } from './RallyEvent'
import { Result } from './Result'

/**
 * correlates the event and result collections and controls
 * the operations that are needed for both
 */
export class RallyTracker {
  /**
   * @param {EventCollection} [events]
   * @param {ResultCollection} [results]
   */
  constructor(events = new EventCollection(), results = new ResultCollection()) {
    this.events = events;
    this.results = results;
  }

  /**
   * Build tracker from seed data. Event's results are linked to
   * the same Result objects held in Results collection.
   * @param {{events: Object[], results: Object[]}} seed
   * @returns {RallyTracker}
   */
  static fromSeed(seed) {
    const results = new ResultCollection(seed.results.map(r => new Result(r)))
    const events = new EventCollection(seed.events.map(e => {
      const event = new RallyEvent({ ...e, results: [] });
      (e.results ?? []).forEach(r => {
        event.results.push(results.findById(r.id) ?? results.add(new Result(r)))
      })
      return event;
    }))
    return new RallyTracker(events, results);
  }

  /**
   * Create a new event or update
   * @param {Object} form Data from EventFormModal.
   * @param {RallyEvent | null} [existing] Event being edited
   * @returns {RallyEvent}
   */
  saveEvent(form, existing = null) {
    if (existing) {
      existing.applyForm(form);
      return existing;
    }
    return this.events.add(new RallyEvent(RallyEvent.fieldsFromForm(form)));
  }

  /**
   * Delete an event but not its saved results
   * @param {RallyEvent} event
   */
  deleteEvent(event) {
    this.events.remove(event);
  }

  /**
   * Record a result and attach to event if necessary
   * @param {Object} data Data from ResultForm.
   * @param {RallyEvent|null} [event]
   * @returns {Result}
   */
  addResult(data, event = null) {
    const result = this.results.add(new Result(data));
    if (event) event.addResult(result)
    return result;
  }

  /**
   * Delete a result everywhere
   * @param {Result} result
   */
  deleteResult(result) {
    this.results.remove(result);
    this.events.removeResult(result);
  }
}
