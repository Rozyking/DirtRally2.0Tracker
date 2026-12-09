import { Model } from './Model';
import { ordinal } from '@/helpers/ordinal';

/**
 * Rally event made of several stages
 * Owns its own progress logic
 */
export class RallyEvent extends Model {
    /**
   * @param {Object} [data]
   * @param {number|null} [data.id]
   * @param {string} [data.name]
   * @param {string|number|null} [data.rank]
   * @param {string|null} [data.car]
   * @param {string|null} [data.country]
   * @param {string|null} [data.date]
   * @param {number} [data.stageCount]
   * @param {number} [data.progress] Percent complete (0-100).
   * @param {Result[]} [data.results] Results that belong to this event.
   */
    constructor({
        id = null, name = '', rank = null, car = null, country = null,
        date = null, stageCount = 0, progress = 0, results = [],
        // nextStage and place are no longer used. They are pulled out here so old
        // Firestore documents don't carry them back in (they drop off on the next save).
        nextStage, place,
        ...rest
    } = {}) {
        super({ id })
        this.name = name;
        this.rank = rank;
        this.car = car;
        this.country = country;
        this.date = date;
        this.stageCount = stageCount;
        this.progress = progress;
        this.results = [...results];
        Object.assign(this, rest);
    }

    /**
     * @returns {'career'|'challenge'} Career Rally and Career Rallycross are 'career';
     * every daily, weekly, monthly and AI challenge is 'challenge'.
     */
    get category() {
        return String(this.name).startsWith('Career') ? 'career' : 'challenge';
    }

    /**
     * @returns {string} Position from the most recent result that has one, like "4th",
     * or "None yet" when no result has a position.
     */
    get lastPlacement() {
        const last = this.results
            .filter(result => Number.isInteger(result.position))
            .sort((a, b) =>
                (a.date || '').localeCompare(b.date || '') ||
                (a.createdAt || '').localeCompare(b.createdAt || ''))
            .at(-1);
        return last ? ordinal(last.position) : 'None yet';
    }

    /** @returns {boolean} True once every stage has a result (the event is history). */
    get isComplete() {
        return this.progress >= 100;
    }

    /** Factory: Firestore doc -> model. @param {string} id @param {Object} data */
    static createFromFirestore(id, data) {
        return new RallyEvent({ ...data, id })
    }

    /**
     * Model -> plain object for Firestore. The id lives in the doc path, and results
     * are saved as ids only (the Result docs live in users/{uid}/results).
     */
    toFirestore() {
        const { id, results, ...rest } = this
        return JSON.parse(JSON.stringify({ ...rest, resultIds: results.map(r => r.id).filter(Boolean) }))
    }

    /**
     * Translate Event form field names into model field names
     * @param {Object} form Data from EventFormModal
     * @returns {Object} Fields ready for the constructor
     */
    static fieldsFromForm(form) {
        return {
            name: form.type,
            rank: form.rank,
            car: form.car,
            country: form.country,
            date: form.date,
            stageCount: form.stageCount
        };
    }

    /**
     * Update this event from Event form (edit)
     * @param {Object} form Data from Event for Modal
     */
    applyForm(form) {
        Object.assign(this, RallyEvent.fieldsFromForm(form));
    }

    /**
   * Recalculate progress based on how many results
   * @returns {number} Percent complete
   */
    recalculateProgress() {
        const total = Number(this.stageCount);
        this.progress = total > 0
            ? Math.min(100, Math.round((this.results.length / total) * 100))
            : 0;
        return this.progress;
    }

    /**
     * Attach result and update progress
     * @param {Result} result
     */
    addResult(result) {
        this.results.push(result);
        this.recalculateProgress();
    }

    /**
     * Detach a result from this event
     * Progress is left alone
     * @param {Result} result
     * @returns {boolean} True if the result was removed
     */
    removeResult(result) {
        const index = this.results.indexOf(result);
        if (index === -1) return false;
        this.results.splice(index, 1);
        return true;
    }

    /**
     * @returns {RallyEvent} Copy with results array
     */
    clone() {
        const copy = super.clone();
        copy.results = [...this.results];
        return copy;
    }
}