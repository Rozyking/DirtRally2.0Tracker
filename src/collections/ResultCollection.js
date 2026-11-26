import { Collection } from './Collection';

// Result models collection
export class ResultCollection extends Collection {
    /**
     * @param {string | null} country
     * @returns {Result[]} results set in given country or null which give empty result
     */
    forCountry(country) {
        return this.filter(result => result.isInCountry(country));
    }
}