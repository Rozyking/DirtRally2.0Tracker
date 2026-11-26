import { Model } from './Model'

/**
 * A single stage result
 *
 * Any extra fields the result form sends are kept as they are
 */
export class Result extends Model {
  /**
   * @param {Object} [data]
   * @param {number|null} [data.id]
   * @param {string|null} [data.country]
   * @param {string|null} [data.stage]
   * @param {string|null} [data.car]
   */
  constructor({ id = null, country = null, stage = null, car = null, ...rest } = {}) {
    super({ id });
    this.country = country;
    this.stage = stage;
    this.car = car;
    Object.assign(this, rest);
  }

  /**
   * @param {string|null} country
   * @returns {boolean} True when this result was set in the given country.
   */
  isInCountry(country) {
    return this.country === country;
  }

  /**
   * @param {string|null} stage
   * @returns {boolean} True when this result is for the given stage.
   */
  isForStage(stage) {
    return this.stage === stage;
  }
}