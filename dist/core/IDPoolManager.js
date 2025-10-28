"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IDPoolManager = void 0;
class IDPoolManager {
    constructor() {
        this.pools = new Map();
    }
    /**
     * Register a collection's IDs in the pool after generation
     */
    registerCollection(collectionName, records) {
        const ids = records.map(record => record._id);
        this.pools.set(collectionName, ids);
    }
    /**
     * Get a random ID from the specified collection's pool
     */
    getRandomId(collectionName) {
        const pool = this.pools.get(collectionName);
        if (!pool || pool.length === 0) {
            throw new Error(`No IDs available for collection '${collectionName}'. Make sure it's generated before being referenced.`);
        }
        const randomIndex = Math.floor(Math.random() * pool.length);
        return pool[randomIndex];
    }
    /**
     * Check if a collection has been registered
     */
    hasCollection(collectionName) {
        return this.pools.has(collectionName) && this.pools.get(collectionName).length > 0;
    }
    /**
     * Get all IDs for a collection
     */
    getAllIds(collectionName) {
        return this.pools.get(collectionName) || [];
    }
    /**
     * Clear all pools (useful for testing)
     */
    clear() {
        this.pools.clear();
    }
}
exports.IDPoolManager = IDPoolManager;
//# sourceMappingURL=IDPoolManager.js.map