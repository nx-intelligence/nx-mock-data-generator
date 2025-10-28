import { CollectionDefinition, FieldDefinition } from '../types';

export class DependencyResolver {
  /**
   * Resolve dependencies and return collections in correct generation order
   */
  resolveGenerationOrder(collections: CollectionDefinition[]): CollectionDefinition[] {
    // First, check for manual generateOrder overrides
    const hasManualOrder = collections.some(c => c.generateOrder !== undefined);
    
    if (hasManualOrder) {
      return this.sortByManualOrder(collections);
    }
    
    // Otherwise, use dependency analysis
    return this.sortByDependencies(collections);
  }
  
  /**
   * Sort by manual generateOrder values
   */
  private sortByManualOrder(collections: CollectionDefinition[]): CollectionDefinition[] {
    return [...collections].sort((a, b) => {
      const orderA = a.generateOrder ?? Number.MAX_SAFE_INTEGER;
      const orderB = b.generateOrder ?? Number.MAX_SAFE_INTEGER;
      return orderA - orderB;
    });
  }
  
  /**
   * Sort by dependency analysis using topological sort
   */
  private sortByDependencies(collections: CollectionDefinition[]): CollectionDefinition[] {
    const dependencies = this.buildDependencyGraph(collections);
    this.validateNoCircularDependencies(dependencies);
    
    return this.topologicalSort(collections, dependencies);
  }
  
  /**
   * Build dependency graph from foreign key references
   */
  private buildDependencyGraph(collections: CollectionDefinition[]): Map<string, string[]> {
    const dependencies = new Map<string, string[]>();
    
    // Initialize all collections with empty dependencies
    collections.forEach(collection => {
      dependencies.set(collection.name, []);
    });
    
    // Find foreign key dependencies
    collections.forEach(collection => {
      collection.fields.forEach(field => {
        if (field.type === 'foreignKey' && field.options?.references) {
          const referencedCollection = field.options.references;
          const currentDeps = dependencies.get(collection.name) || [];
          
          if (!currentDeps.includes(referencedCollection)) {
            currentDeps.push(referencedCollection);
            dependencies.set(collection.name, currentDeps);
          }
        }
      });
    });
    
    return dependencies;
  }
  
  /**
   * Validate no circular dependencies exist
   */
  private validateNoCircularDependencies(dependencies: Map<string, string[]>): void {
    const visited = new Set<string>();
    const recursionStack = new Set<string>();
    
    const hasCycle = (node: string): boolean => {
      if (recursionStack.has(node)) {
        return true; // Cycle detected
      }
      
      if (visited.has(node)) {
        return false; // Already processed
      }
      
      visited.add(node);
      recursionStack.add(node);
      
      const deps = dependencies.get(node) || [];
      for (const dep of deps) {
        if (hasCycle(dep)) {
          return true;
        }
      }
      
      recursionStack.delete(node);
      return false;
    };
    
    for (const collectionName of dependencies.keys()) {
      if (hasCycle(collectionName)) {
        throw new Error(`Circular dependency detected involving collection '${collectionName}'`);
      }
    }
  }
  
  /**
   * Topological sort using Kahn's algorithm
   */
  private topologicalSort(collections: CollectionDefinition[], dependencies: Map<string, string[]>): CollectionDefinition[] {
    const result: CollectionDefinition[] = [];
    const inDegree = new Map<string, number>();
    const queue: string[] = [];
    
    // Calculate in-degrees
    collections.forEach(collection => {
      inDegree.set(collection.name, 0);
    });
    
    dependencies.forEach((deps, collectionName) => {
      deps.forEach(dep => {
        inDegree.set(collectionName, (inDegree.get(collectionName) || 0) + 1);
      });
    });
    
    // Find collections with no dependencies
    inDegree.forEach((degree, collectionName) => {
      if (degree === 0) {
        queue.push(collectionName);
      }
    });
    
    // Process queue
    while (queue.length > 0) {
      const current = queue.shift()!;
      const collection = collections.find(c => c.name === current);
      if (collection) {
        result.push(collection);
      }
      
      // Reduce in-degree for dependent collections
      dependencies.forEach((deps, collectionName) => {
        if (deps.includes(current)) {
          const newDegree = (inDegree.get(collectionName) || 0) - 1;
          inDegree.set(collectionName, newDegree);
          
          if (newDegree === 0) {
            queue.push(collectionName);
          }
        }
      });
    }
    
    if (result.length !== collections.length) {
      throw new Error('Unable to resolve all dependencies. Check for circular references.');
    }
    
    return result;
  }
}
