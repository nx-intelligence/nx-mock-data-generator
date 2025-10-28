#!/usr/bin/env node

import * as fs from 'fs';
import * as path from 'path';
import { MockDataGenerator } from '../core/MockDataGenerator';
import { GeneratorConfig } from '../types';

interface CLIOptions {
  config: string;
  output?: string;
  help?: boolean;
}

function parseArgs(): CLIOptions {
  const args = process.argv.slice(2);
  const options: CLIOptions = { config: '' };
  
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

function showHelp(): void {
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

async function loadConfig(configPath: string): Promise<GeneratorConfig> {
  try {
    const configContent = await fs.promises.readFile(configPath, 'utf8');
    return JSON.parse(configContent);
  } catch (error) {
    throw new Error(`Failed to load configuration file '${configPath}': ${error}`);
  }
}

async function main(): Promise<void> {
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
    
    const generator = new MockDataGenerator();
    await generator.generate(config);
    
    console.log('\n🎉 Generation completed successfully!');
    
  } catch (error) {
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
