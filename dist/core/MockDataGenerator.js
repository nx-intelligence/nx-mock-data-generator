"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockDataGenerator = void 0;
const IDPoolManager_1 = require("./IDPoolManager");
const DependencyResolver_1 = require("./DependencyResolver");
const FieldGenerator_1 = require("../generators/FieldGenerator");
const file_writer_1 = require("../utils/file-writer");
class MockDataGenerator {
    constructor() {
        this.poolManager = new IDPoolManager_1.IDPoolManager();
        this.dependencyResolver = new DependencyResolver_1.DependencyResolver();
        this.fieldGenerator = new FieldGenerator_1.FieldGenerator(this.poolManager);
        this.fileWriter = new file_writer_1.FileWriter();
        this.generatedCollections = new Map();
    }
    /**
     * Generate mock data based on configuration
     */
    async generate(config) {
        console.log('🚀 Starting mock data generation...');
        // Validate configuration
        this.validateConfig(config);
        // Resolve generation order
        const sortedCollections = this.dependencyResolver.resolveGenerationOrder(config.collections);
        console.log(`📋 Generation order: ${sortedCollections.map(c => c.name).join(' → ')}`);
        // Generate each collection in order
        for (const collectionDef of sortedCollections) {
            console.log(`\n📦 Generating collection: ${collectionDef.name} (${collectionDef.count} records)`);
            const records = await this.generateCollection(collectionDef);
            this.generatedCollections.set(collectionDef.name, records);
            // Register IDs in pool for future foreign keys
            this.poolManager.registerCollection(collectionDef.name, records);
            // Write to file if output directory is specified
            if (config.outputDir) {
                await this.fileWriter.writeJsonFile(collectionDef.name, records, config.outputDir);
            }
        }
        console.log('\n✅ Mock data generation completed successfully!');
        // Convert Map to object for return
        const result = {};
        this.generatedCollections.forEach((records, name) => {
            result[name] = records;
        });
        return result;
    }
    /**
     * Generate records for a single collection
     */
    async generateCollection(collectionDef) {
        const records = [];
        for (let i = 0; i < collectionDef.count; i++) {
            const record = {};
            // Generate each field
            for (const fieldDef of collectionDef.fields) {
                try {
                    record[fieldDef.name] = this.fieldGenerator.generateField(fieldDef, i);
                }
                catch (error) {
                    throw new Error(`Error generating field '${fieldDef.name}' in collection '${collectionDef.name}': ${error}`);
                }
            }
            records.push(record);
        }
        return records;
    }
    /**
     * Validate configuration before generation
     */
    validateConfig(config) {
        if (!config.collections || config.collections.length === 0) {
            throw new Error('Configuration must contain at least one collection');
        }
        // Check for duplicate collection names
        const names = config.collections.map(c => c.name);
        const uniqueNames = new Set(names);
        if (names.length !== uniqueNames.size) {
            throw new Error('Collection names must be unique');
        }
        // Validate each collection
        config.collections.forEach(collection => {
            if (!collection.name) {
                throw new Error('Collection name is required');
            }
            if (!collection.fields || collection.fields.length === 0) {
                throw new Error(`Collection '${collection.name}' must have at least one field`);
            }
            if (collection.count < 0) {
                throw new Error(`Collection '${collection.name}' count must be non-negative`);
            }
            // Validate fields
            collection.fields.forEach(field => {
                if (!field.name) {
                    throw new Error(`Field name is required in collection '${collection.name}'`);
                }
                if (!field.type) {
                    throw new Error(`Field type is required for field '${field.name}' in collection '${collection.name}'`);
                }
                // Validate foreign key references
                if (field.type === 'foreignKey') {
                    if (!field.options?.references) {
                        throw new Error(`Foreign key field '${field.name}' in collection '${collection.name}' must specify 'references' option`);
                    }
                    // Check if referenced collection exists in config
                    const referencedCollection = config.collections.find(c => c.name === field.options.references);
                    if (!referencedCollection) {
                        throw new Error(`Foreign key field '${field.name}' references non-existent collection '${field.options.references}'`);
                    }
                }
                // Validate entity name options
                if (field.type === 'entityName') {
                    if (!field.options?.entityType) {
                        throw new Error(`Entity name field '${field.name}' in collection '${collection.name}' must specify 'entityType' option`);
                    }
                }
            });
        });
    }
    /**
     * Get generated collections (for testing/debugging)
     */
    getGeneratedCollections() {
        return this.generatedCollections;
    }
    /**
     * Clear all generated data (for testing)
     */
    clear() {
        this.poolManager.clear();
        this.generatedCollections.clear();
    }
}
exports.MockDataGenerator = MockDataGenerator;
//# sourceMappingURL=MockDataGenerator.js.map