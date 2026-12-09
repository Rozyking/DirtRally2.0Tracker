import { Collection } from './Collection';
import { toSeconds } from '@/helpers/time';

// Result models collection
export class ResultCollection extends Collection {
    /**
     * @param {string | null} country
     * @returns {Result[]} results set in given country or null which give empty result
     */
    forCountry(country) {
        return this.filter(result => result.isInCountry(country));
    }

    /**
     * Countries that have at least one result, in the order of the list given
     * @param {string[]} allCountries Every country, in the order they should appear
     * @returns {string[]}
     */
    countriesWithResults(allCountries) {
        const used = new Set(this.items.map(result => result.country));
        return allCountries.filter(country => used.has(country));
    }

    /**
     * Works out which results are personal bests and sets pb on every result.
     * A result is a PB when it holds the fastest time on its stage. If two runs
     * tie, the earlier one keeps the PB. Call after results load, are added or deleted.
     */
    markPersonalBests() {
        const driven = this.items
            .filter(result => result.time)
            .sort((a, b) =>
                (a.date || "").localeCompare(b.date || "") ||
                (a.createdAt || "").localeCompare(b.createdAt || ""));

        const fastest = new Map(); // stage -> { result, seconds }
        driven.forEach(result => {
            const seconds = toSeconds(result.time);
            const best = fastest.get(result.stage);
            if (!best || seconds < best.seconds) fastest.set(result.stage, { result, seconds });
        });

        const personalBests = new Set([...fastest.values()].map(best => best.result));
        this.items.forEach(result => { result.pb = personalBests.has(result); });
    }
}
