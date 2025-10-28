export interface FieldDefinition {
  name: string;
  type: FieldType;
  options?: FieldOptions;
}

export type FieldType = 
  | 'uuid'
  | 'id'
  | 'entityName'
  | 'foreignKey'
  | 'number'
  | 'string'
  | 'boolean'
  | 'date';

export interface FieldOptions {
  // For foreignKey
  references?: string;
  field?: string;
  nullable?: boolean;
  nullProbability?: number;
  
  // For entityName
  entityType?: string;
  numberFormat?: 'sequential' | 'random';
  separator?: string;
  numberRange?: {
    min: number;
    max: number;
  };
  
  // For number
  min?: number;
  max?: number;
  decimal?: boolean;
  
  // For string
  length?: number;
  pattern?: string;
  
  // For date
  startDate?: string;
  endDate?: string;
}

export interface CollectionDefinition {
  name: string;
  count: number;
  fields: FieldDefinition[];
  generateOrder?: number;
}

export interface GeneratorConfig {
  collections: CollectionDefinition[];
  outputDir?: string;
}

export interface GeneratedRecord {
  [key: string]: any;
}

export interface GenerationResult {
  [collectionName: string]: GeneratedRecord[];
}

export interface ForeignKeyOptions {
  references: string;
  field?: string;
  nullable?: boolean;
  nullProbability?: number;
}

export interface EntityNameOptions {
  entityType: string;
  numberFormat?: 'sequential' | 'random';
  separator?: string;
  numberRange?: {
    min: number;
    max: number;
  };
}

export interface NumberOptions {
  min?: number;
  max?: number;
  decimal?: boolean;
}

export interface StringOptions {
  length?: number;
  pattern?: string;
}

export interface DateOptions {
  startDate?: string;
  endDate?: string;
}
