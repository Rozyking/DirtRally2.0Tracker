import { Collection } from './Collection';

// Collection for Event models
export class EventCollection extends Collection {
    /**
     * Events still in progress for one group
     * @param {'career'|'challenge'} category
     * @returns {RallyEvent[]}
     */
    activeIn(category) {
        return this.items.filter(event => !event.isComplete && event.category === category);
    }

    /**
     * Finished events for one group, for the History tab
     * @param {'career'|'challenge'} category
     * @returns {RallyEvent[]}
     */
    completedIn(category) {
        return this.items.filter(event => event.isComplete && event.category === category);
    }

    /**
     * Finished events, for the History tab
     * @returns {RallyEvent[]}
     */
    completed() {
        return this.items.filter(event => event.isComplete);
    }

    /**
     * Remove a result from every event that has it
     * @param {Result} result
     */
    removeResult(result){
        this.items.forEach(event => event.removeResult(result));
    }
}