"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FieldGenerator = void 0;
const EntityNameGenerator_1 = require("./EntityNameGenerator");
const uuid_1 = require("../utils/uuid");
class FieldGenerator {
    constructor(poolManager) {
        this.poolManager = poolManager;
        this.entityNameGenerator = new EntityNameGenerator_1.EntityNameGenerator();
    }
    /**
     * Generate a field value based on field definition
     */
    generateField(fieldDef, recordIndex) {
        switch (fieldDef.type) {
            case 'uuid':
            case 'id':
                return this.generateUUID();
            case 'entityName':
                return this.generateEntityName(fieldDef.options, recordIndex);
            case 'foreignKey':
                return this.generateForeignKey(fieldDef.options);
            case 'number':
                return this.generateNumber(fieldDef.options);
            case 'string':
                return this.generateString(fieldDef.options);
            case 'boolean':
                return this.generateBoolean();
            case 'date':
                return this.generateDate(fieldDef.options);
            default:
                throw new Error(`Unsupported field type: ${fieldDef.type}`);
        }
    }
    generateUUID() {
        return (0, uuid_1.generateUUID)();
    }
    generateEntityName(options, recordIndex) {
        return this.entityNameGenerator.generateEntityName(options, recordIndex);
    }
    generateForeignKey(options) {
        const { references, field = '_id', nullable = false, nullProbability = 0 } = options;
        // Handle nullable foreign keys
        if (nullable && Math.random() < nullProbability) {
            return null;
        }
        // Check if referenced collection exists
        if (!this.poolManager.hasCollection(references)) {
            throw new Error(`Referenced collection '${references}' not found. Make sure it's generated before being referenced.`);
        }
        // Get a valid ID from the referenced collection
        return this.poolManager.getRandomId(references);
    }
    generateNumber(options = {}) {
        const { min = 0, max = 100, decimal = false } = options;
        if (decimal) {
            return (0, uuid_1.randomFloat)(min, max);
        }
        else {
            return (0, uuid_1.randomInt)(min, max);
        }
    }
    generateString(options = {}) {
        const { length = 10, pattern } = options;
        if (pattern) {
            // Simple pattern matching - could be enhanced
            return pattern.replace(/[xX]/g, () => (0, uuid_1.randomString)(1));
        }
        return (0, uuid_1.randomString)(length);
    }
    generateBoolean() {
        return (0, uuid_1.randomBoolean)();
    }
    generateDate(options = {}) {
        const { startDate, endDate } = options;
        return (0, uuid_1.randomDate)(startDate, endDate);
    }
}
exports.FieldGenerator = FieldGenerator;
//# sourceMappingURL=FieldGenerator.js.map