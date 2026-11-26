import { Collection } from './Collection';

// Collection for Event models
export class EventCollection extends Collection {
    /**
     * Remove a result from every event that has it
     * @param {Result} result
     */
    removeResult(result){
        this.items.forEach(event => event.removeResult(result));
    }
}