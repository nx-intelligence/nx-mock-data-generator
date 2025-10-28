import { GeneratorConfig, GeneratedRecord, GenerationResult } from '../types';
export declare class MockDataGenerator {
    private poolManager;
    private dependencyResolver;
    private fieldGenerator;
    private fileWriter;
    private generatedCollections;
    constructor();
    /**
     * Generate mock data based on configuration
     */
    generate(config: GeneratorConfig): Promise<GenerationResult>;
    /**
     * Generate records for a single collection
     */
    private generateCollection;
    /**
     * Validate configuration before generation
     */
    private validateConfig;
    /**
     * Get generated collections (for testing/debugging)
     */
    getGeneratedCollections(): Map<string, GeneratedRecord[]>;
    /**
     * Clear all generated data (for testing)
     */
    clear(): void;
}
//# sourceMappingURL=MockDataGenerator.d.ts.map