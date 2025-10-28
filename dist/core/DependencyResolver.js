"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DependencyResolver = void 0;
class DependencyResolver {
    /**
     * Resolve dependencies and return collections in correct generation order
     */
    resolveGenerationOrder(collections) {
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
    sortByManualOrder(collections) {
        return [...collections].sort((a, b) => {
            const orderA = a.generateOrder ?? Number.MAX_SAFE_INTEGER;
            const orderB = b.generateOrder ?? Number.MAX_SAFE_INTEGER;
            return orderA - orderB;
        });
    }
    /**
     * Sort by dependency analysis using topological sort
     */
    sortByDependencies(collections) {
        const dependencies = this.buildDependencyGraph(collections);
        this.validateNoCircularDependencies(dependencies);
        return this.topologicalSort(collections, dependencies);
    }
    /**
     * Build dependency graph from foreign key references
     */
    buildDependencyGraph(collections) {
        const dependencies = new Map();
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
    validateNoCircularDependencies(dependencies) {
        const visited = new Set();
        const recursionStack = new Set();
        const hasCycle = (node) => {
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
    topologicalSort(collections, dependencies) {
        const result = [];
        const inDegree = new Map();
        const queue = [];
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
            const current = queue.shift();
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
exports.DependencyResolver = DependencyResolver;
//# sourceMappingURL=DependencyResolver.js.map