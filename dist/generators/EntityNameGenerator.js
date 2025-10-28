"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityNameGenerator = void 0;
const uuid_1 = require("../utils/uuid");
class EntityNameGenerator {
    /**
     * Generate entity name based on options
     */
    generateEntityName(options, index) {
        const { entityType, numberFormat = 'sequential', separator = ' ', numberRange } = options;
        if (numberFormat === 'sequential') {
            if (index === undefined) {
                throw new Error('Index is required for sequential entity name generation');
            }
            return `${entityType}${separator}${index + 1}`;
        }
        if (numberFormat === 'random') {
            if (!numberRange) {
                throw new Error('numberRange is required for random entity name generation');
            }
            const randomNum = (0, uuid_1.randomInt)(numberRange.min, numberRange.max);
            return `${entityType}${separator}${randomNum}`;
        }
        throw new Error(`Unsupported numberFormat: ${numberFormat}`);
    }
}
exports.EntityNameGenerator = EntityNameGenerator;
//# sourceMappingURL=EntityNameGenerator.js.map