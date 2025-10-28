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
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileWriter = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
class FileWriter {
    /**
     * Write records to a JSON file
     */
    async writeJsonFile(fileName, records, outputDir = './output') {
        // Ensure output directory exists
        await this.ensureDirectoryExists(outputDir);
        const filePath = path.join(outputDir, `${fileName}.json`);
        const jsonContent = JSON.stringify(records, null, 2);
        try {
            await fs.promises.writeFile(filePath, jsonContent, 'utf8');
            console.log(`✓ Generated ${records.length} records in ${filePath}`);
        }
        catch (error) {
            throw new Error(`Failed to write file ${filePath}: ${error}`);
        }
    }
    /**
     * Ensure directory exists, create if it doesn't
     */
    async ensureDirectoryExists(dirPath) {
        try {
            await fs.promises.access(dirPath);
        }
        catch {
            // Directory doesn't exist, create it
            await fs.promises.mkdir(dirPath, { recursive: true });
        }
    }
    /**
     * Check if a file exists
     */
    async fileExists(filePath) {
        try {
            await fs.promises.access(filePath);
            return true;
        }
        catch {
            return false;
        }
    }
    /**
     * Read a JSON file
     */
    async readJsonFile(filePath) {
        try {
            const content = await fs.promises.readFile(filePath, 'utf8');
            return JSON.parse(content);
        }
        catch (error) {
            throw new Error(`Failed to read file ${filePath}: ${error}`);
        }
    }
}
exports.FileWriter = FileWriter;
//# sourceMappingURL=file-writer.js.map