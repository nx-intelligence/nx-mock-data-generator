import { 
  FieldDefinition, 
  ForeignKeyOptions, 
  EntityNameOptions, 
  NumberOptions, 
  StringOptions, 
  DateOptions 
} from '../types';
import { IDPoolManager } from '../core/IDPoolManager';
import { EntityNameGenerator } from './EntityNameGenerator';
import { 
  generateUUID, 
  randomInt, 
  randomFloat, 
  randomBoolean, 
  randomString, 
  randomDate 
} from '../utils/uuid';

export class FieldGenerator {
  private poolManager: IDPoolManager;
  private entityNameGenerator: EntityNameGenerator;
  
  constructor(poolManager: IDPoolManager) {
    this.poolManager = poolManager;
    this.entityNameGenerator = new EntityNameGenerator();
  }
  
  /**
   * Generate a field value based on field definition
   */
  generateField(fieldDef: FieldDefinition, recordIndex?: number): any {
    switch (fieldDef.type) {
      case 'uuid':
      case 'id':
        return this.generateUUID();
        
      case 'entityName':
        return this.generateEntityName(fieldDef.options as EntityNameOptions, recordIndex);
        
      case 'foreignKey':
        return this.generateForeignKey(fieldDef.options as ForeignKeyOptions);
        
      case 'number':
        return this.generateNumber(fieldDef.options as NumberOptions);
        
      case 'string':
        return this.generateString(fieldDef.options as StringOptions);
        
      case 'boolean':
        return this.generateBoolean();
        
      case 'date':
        return this.generateDate(fieldDef.options as DateOptions);
        
      default:
        throw new Error(`Unsupported field type: ${fieldDef.type}`);
    }
  }
  
  private generateUUID(): string {
    return generateUUID();
  }
  
  private generateEntityName(options: EntityNameOptions, recordIndex?: number): string {
    return this.entityNameGenerator.generateEntityName(options, recordIndex);
  }
  
  private generateForeignKey(options: ForeignKeyOptions): any {
    const { references, field = '_id', nullable = false, nullProbability = 0 } = options;
    
    // Handle nullable foreign keys
    if (nullable && Math.random() < nullProbability) {
      return null;
    }
    
    // Check if referenced collection exists
    if (!this.poolManager.hasCollection(references)) {
      throw new Error(`Referenced collection '${references}' not found. Make sure it's generated before being referenced.`);
    }
    
    // Get a valid ID from the referenced collection
    return this.poolManager.getRandomId(references);
  }
  
  private generateNumber(options: NumberOptions = {}): number {
    const { min = 0, max = 100, decimal = false } = options;
    
    if (decimal) {
      return randomFloat(min, max);
    } else {
      return randomInt(min, max);
    }
  }
  
  private generateString(options: StringOptions = {}): string {
    const { length = 10, pattern } = options;
    
    if (pattern) {
      // Simple pattern matching - could be enhanced
      return pattern.replace(/[xX]/g, () => randomString(1));
    }
    
    return randomString(length);
  }
  
  private generateBoolean(): boolean {
    return randomBoolean();
  }
  
  private generateDate(options: DateOptions = {}): Date {
    const { startDate, endDate } = options;
    return randomDate(startDate, endDate);
  }
}
