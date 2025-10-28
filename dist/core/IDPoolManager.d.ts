import { GeneratedRecord } from '../types';
export declare class IDPoolManager {
    private pools;
    /**
     * Register a collection's IDs in the pool after generation
     */
    registerCollection(collectionName: string, records: GeneratedRecord[]): void;
    /**
     * Get a random ID from the specified collection's pool
     */
    getRandomId(collectionName: string): any;
    /**
     * Check if a collection has been registered
     */
    hasCollection(collectionName: string): boolean;
    /**
     * Get all IDs for a collection
     */
    getAllIds(collectionName: string): any[];
    /**
     * Clear all pools (useful for testing)
     */
    clear(): void;
}
//# sourceMappingURL=IDPoolManager.d.ts.map