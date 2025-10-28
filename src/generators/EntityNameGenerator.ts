import { EntityNameOptions } from '../types';
import { randomInt } from '../utils/uuid';

export class EntityNameGenerator {
  /**
   * Generate entity name based on options
   */
  generateEntityName(options: EntityNameOptions, index?: number): string {
    const { 
      entityType, 
      numberFormat = 'sequential', 
      separator = ' ',
      numberRange 
    } = options;
    
    if (numberFormat === 'sequential') {
      if (index === undefined) {
        throw new Error('Index is required for sequential entity name generation');
      }
      return `${entityType}${separator}${index + 1}`;
    }
    
    if (numberFormat === 'random') {
      if (!numberRange) {
        throw new Error('numberRange is required for random entity name generation');
      }
      const randomNum = randomInt(numberRange.min, numberRange.max);
      return `${entityType}${separator}${randomNum}`;
    }
    
    throw new Error(`Unsupported numberFormat: ${numberFormat}`);
  }
}
