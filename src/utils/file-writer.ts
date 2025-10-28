import * as fs from 'fs';
import * as path from 'path';
import { GeneratedRecord } from '../types';

export class FileWriter {
  /**
   * Write records to a JSON file
   */
  async writeJsonFile(fileName: string, records: GeneratedRecord[], outputDir: string = './output'): Promise<void> {
    // Ensure output directory exists
    await this.ensureDirectoryExists(outputDir);
    
    const filePath = path.join(outputDir, `${fileName}.json`);
    const jsonContent = JSON.stringify(records, null, 2);
    
    try {
      await fs.promises.writeFile(filePath, jsonContent, 'utf8');
      console.log(`✓ Generated ${records.length} records in ${filePath}`);
    } catch (error) {
      throw new Error(`Failed to write file ${filePath}: ${error}`);
    }
  }
  
  /**
   * Ensure directory exists, create if it doesn't
   */
  private async ensureDirectoryExists(dirPath: string): Promise<void> {
    try {
      await fs.promises.access(dirPath);
    } catch {
      // Directory doesn't exist, create it
      await fs.promises.mkdir(dirPath, { recursive: true });
    }
  }
  
  /**
   * Check if a file exists
   */
  async fileExists(filePath: string): Promise<boolean> {
    try {
      await fs.promises.access(filePath);
      return true;
    } catch {
      return false;
    }
  }
  
  /**
   * Read a JSON file
   */
  async readJsonFile<T>(filePath: string): Promise<T> {
    try {
      const content = await fs.promises.readFile(filePath, 'utf8');
      return JSON.parse(content);
    } catch (error) {
      throw new Error(`Failed to read file ${filePath}: ${error}`);
    }
  }
}
