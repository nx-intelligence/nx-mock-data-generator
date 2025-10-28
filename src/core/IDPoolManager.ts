import { GeneratedRecord } from '../types';

export class IDPoolManager {
  private pools: Map<string, any[]> = new Map();
  
  /**
   * Register a collection's IDs in the pool after generation
   */
  registerCollection(collectionName: string, records: GeneratedRecord[]): void {
    const ids = records.map(record => record._id);
    this.pools.set(collectionName, ids);
  }
  
  /**
   * Get a random ID from the specified collection's pool
   */
  getRandomId(collectionName: string): any {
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
  hasCollection(collectionName: string): boolean {
    return this.pools.has(collectionName) && this.pools.get(collectionName)!.length > 0;
  }
  
  /**
   * Get all IDs for a collection
   */
  getAllIds(collectionName: string): any[] {
    return this.pools.get(collectionName) || [];
  }
  
  /**
   * Clear all pools (useful for testing)
   */
  clear(): void {
    this.pools.clear();
  }
}
