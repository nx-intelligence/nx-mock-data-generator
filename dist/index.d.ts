export { MockDataGenerator } from './core/MockDataGenerator';
export { IDPoolManager } from './core/IDPoolManager';
export { DependencyResolver } from './core/DependencyResolver';
export { FieldGenerator } from './generators/FieldGenerator';
export { EntityNameGenerator } from './generators/EntityNameGenerator';
export { FileWriter } from './utils/file-writer';
export * from './types';
import { GeneratorConfig, GenerationResult } from './types';
/**
 * Generate mock data with a simple function call
 */
export declare function generateMockData(config: GeneratorConfig): Promise<GenerationResult>;
//# sourceMappingURL=index.d.ts.map