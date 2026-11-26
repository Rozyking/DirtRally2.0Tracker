import { TRUE } from "sass";

/**
 * Generic list of models. Contains add/remove/find/sort features
 */
export class Collection {
    /**
     * @param {Array} [items] Array of starting items (copied)
     */
    constructor(items = []) {
        this.items = [...items];
    }

    /**
     * @returns {number} num items in collection
     */
    get length() {
        return this.items.length;
    }

    /**
     * @returns {number} finds next id
     */
    nextId() {
        return this.items.reduce((max, item) => Math.max(max, item.id ?? 0), 0) + 1;
    }

    /**
     * Add an item. Gives ID if one isn't present
     * @param {Model} item
     * @returns {Model} returns same item for chaining
     */
    add(item) {
        if (item.id === null || item.id === undefined) item.id = this.nextId()
        this.items.push(item);
        return item;
    }

    /**
     * Remove an item (found with object identity)
     * @param {Model} item
     * @returns {boolean} Returns true if something was removed
     */
    remove(item){
        const index = this.items.indexOf(item);
        if (index === -1) return false;
        this.items.splice(index, 1)
        return true;
    }

    /**
     * @param {number} id
     * @returns {Model | undefined}
     */
    findById(id) {
        return this.items.find(item => item.id === id);
    }

    /**
     * @param {function(Model): boolean} predicate
     * @returns {Model[]} Matching items for filter
     */
    filter(predicate) {
        return this.items.filter(predicate);
    }

    /**
     * Sorted copy; the collections original order not changed
     * @param {string} key What we sort by
     * @param {'asc' | 'desc'} [direction= 'asc']
     * @returns {Model[]}
     */
    sortBy(key, direction = 'asc') {
        const sign = direction === 'desc' ? -1 : 1;
        return [...this.items].sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0) * sign);
    }

    [Symbol.iterator]() {
        return this.items[Symbol.iterator]();
    }
}