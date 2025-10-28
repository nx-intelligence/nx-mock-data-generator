"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateMockData = exports.FileWriter = exports.EntityNameGenerator = exports.FieldGenerator = exports.DependencyResolver = exports.IDPoolManager = exports.MockDataGenerator = void 0;
// Main exports
var MockDataGenerator_1 = require("./core/MockDataGenerator");
Object.defineProperty(exports, "MockDataGenerator", { enumerable: true, get: function () { return MockDataGenerator_1.MockDataGenerator; } });
var IDPoolManager_1 = require("./core/IDPoolManager");
Object.defineProperty(exports, "IDPoolManager", { enumerable: true, get: function () { return IDPoolManager_1.IDPoolManager; } });
var DependencyResolver_1 = require("./core/DependencyResolver");
Object.defineProperty(exports, "DependencyResolver", { enumerable: true, get: function () { return DependencyResolver_1.DependencyResolver; } });
var FieldGenerator_1 = require("./generators/FieldGenerator");
Object.defineProperty(exports, "FieldGenerator", { enumerable: true, get: function () { return FieldGenerator_1.FieldGenerator; } });
var EntityNameGenerator_1 = require("./generators/EntityNameGenerator");
Object.defineProperty(exports, "EntityNameGenerator", { enumerable: true, get: function () { return EntityNameGenerator_1.EntityNameGenerator; } });
var file_writer_1 = require("./utils/file-writer");
Object.defineProperty(exports, "FileWriter", { enumerable: true, get: function () { return file_writer_1.FileWriter; } });
// Type exports
__exportStar(require("./types"), exports);
// Convenience function
const MockDataGenerator_2 = require("./core/MockDataGenerator");
/**
 * Generate mock data with a simple function call
 */
async function generateMockData(config) {
    const generator = new MockDataGenerator_2.MockDataGenerator();
    return await generator.generate(config);
}
exports.generateMockData = generateMockData;
//# sourceMappingURL=index.js.map