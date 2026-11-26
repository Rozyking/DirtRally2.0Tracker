/**
 * Base class for all data models
 * Holds what all models share so other subclasses don't repeat it
 */
export class Model {
    /**
     * @param {Object} [data]
     * @param {number | null} [data.id=null] unique id, assigned by collection
     */
    constructor({ id = null } = {}) {
        this.id = id;
    }

    /**
     * Make a copy of the right class
     * @returns {this} shallow copy of this model
     */
    clone() {
        return Object.assign(new this.constructor(), this);
    }

    /**
     * Export the model as a plain object
     * @returns {Object}
     */
    toObject() {
        return {...this};
    }
}