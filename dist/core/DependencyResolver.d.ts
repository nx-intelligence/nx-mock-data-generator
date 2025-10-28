import { CollectionDefinition } from '../types';
export declare class DependencyResolver {
    /**
     * Resolve dependencies and return collections in correct generation order
     */
    resolveGenerationOrder(collections: CollectionDefinition[]): CollectionDefinition[];
    /**
     * Sort by manual generateOrder values
     */
    private sortByManualOrder;
    /**
     * Sort by dependency analysis using topological sort
     */
    private sortByDependencies;
    /**
     * Build dependency graph from foreign key references
     */
    private buildDependencyGraph;
    /**
     * Validate no circular dependencies exist
     */
    private validateNoCircularDependencies;
    /**
     * Topological sort using Kahn's algorithm
     */
    private topologicalSort;
}
//# sourceMappingURL=DependencyResolver.d.ts.map