#!/usr/bin/env node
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
const fs = __importStar(require("fs"));
const MockDataGenerator_1 = require("../core/MockDataGenerator");
function parseArgs() {
    const args = process.argv.slice(2);
    const options = { config: '' };
    for (let i = 0; i < args.length; i++) {
        const arg = args[i];
        switch (arg) {
            case '--config':
            case '-c':
                options.config = args[++i];
                break;
            case '--output':
            case '-o':
                options.output = args[++i];
                break;
            case '--help':
            case '-h':
                options.help = true;
                break;
            default:
                if (!options.config && !arg.startsWith('-')) {
                    options.config = arg;
                }
                break;
        }
    }
    return options;
}
function showHelp() {
    console.log(`
nx-mock-data-generator - Generate mock data with valid relationships

Usage:
  nx-mock-gen [options] <config-file>

Options:
  -c, --config <file>    Configuration file path (required)
  -o, --output <dir>     Output directory (default: ./output)
  -h, --help            Show this help message

Examples:
  nx-mock-gen --config my-config.json
  nx-mock-gen --config config.json --output ./mock-data
  nx-mock-gen -c config.json -o ./data

Configuration file should be a JSON file with the following structure:
{
  "collections": [
    {
      "name": "users",
      "count": 5,
      "fields": [
        { "name": "_id", "type": "uuid" },
        { "name": "username", "type": "entityName", "options": { "entityType": "User" } }
      ]
    },
    {
      "name": "orders",
      "count": 20,
      "fields": [
        { "name": "_id", "type": "uuid" },
        { "name": "orderNumber", "type": "entityName", "options": { "entityType": "Order" } },
        { "name": "userId", "type": "foreignKey", "options": { "references": "users" } },
        { "name": "amount", "type": "number", "options": { "min": 10, "max": 1000 } }
      ]
    }
  ]
}
`);
}
async function loadConfig(configPath) {
    try {
        const configContent = await fs.promises.readFile(configPath, 'utf8');
        return JSON.parse(configContent);
    }
    catch (error) {
        throw new Error(`Failed to load configuration file '${configPath}': ${error}`);
    }
}
async function main() {
    const options = parseArgs();
    if (options.help) {
        showHelp();
        return;
    }
    if (!options.config) {
        console.error('❌ Error: Configuration file is required');
        console.log('Use --help for usage information');
        process.exit(1);
    }
    if (!fs.existsSync(options.config)) {
        console.error(`❌ Error: Configuration file '${options.config}' not found`);
        process.exit(1);
    }
    try {
        console.log('📖 Loading configuration...');
        const config = await loadConfig(options.config);
        if (options.output) {
            config.outputDir = options.output;
        }
        console.log(`📁 Output directory: ${config.outputDir || './output'}`);
        const generator = new MockDataGenerator_1.MockDataGenerator();
        await generator.generate(config);
        console.log('\n🎉 Generation completed successfully!');
    }
    catch (error) {
        console.error(`❌ Error: ${error}`);
        process.exit(1);
    }
}
// Run CLI if this file is executed directly
if (require.main === module) {
    main().catch(error => {
        console.error('❌ Unexpected error:', error);
        process.exit(1);
    });
}
//# sourceMappingURL=index.js.map