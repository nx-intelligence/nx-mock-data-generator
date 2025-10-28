// Main exports
export { MockDataGenerator } from './core/MockDataGenerator';
export { IDPoolManager } from './core/IDPoolManager';
export { DependencyResolver } from './core/DependencyResolver';
export { FieldGenerator } from './generators/FieldGenerator';
export { EntityNameGenerator } from './generators/EntityNameGenerator';
export { FileWriter } from './utils/file-writer';

// Type exports
export * from './types';

// Convenience function
import { MockDataGenerator } from './core/MockDataGenerator';
import { GeneratorConfig, GenerationResult } from './types';

/**
 * Generate mock data with a simple function call
 */
export async function generateMockData(config: GeneratorConfig): Promise<GenerationResult> {
  const generator = new MockDataGenerator();
  return await generator.generate(config);
}
