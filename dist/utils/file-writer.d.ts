import { GeneratedRecord } from '../types';
export declare class FileWriter {
    /**
     * Write records to a JSON file
     */
    writeJsonFile(fileName: string, records: GeneratedRecord[], outputDir?: string): Promise<void>;
    /**
     * Ensure directory exists, create if it doesn't
     */
    private ensureDirectoryExists;
    /**
     * Check if a file exists
     */
    fileExists(filePath: string): Promise<boolean>;
    /**
     * Read a JSON file
     */
    readJsonFile<T>(filePath: string): Promise<T>;
}
//# sourceMappingURL=file-writer.d.ts.map