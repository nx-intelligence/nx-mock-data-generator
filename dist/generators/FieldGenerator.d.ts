import { FieldDefinition } from '../types';
import { IDPoolManager } from '../core/IDPoolManager';
export declare class FieldGenerator {
    private poolManager;
    private entityNameGenerator;
    constructor(poolManager: IDPoolManager);
    /**
     * Generate a field value based on field definition
     */
    generateField(fieldDef: FieldDefinition, recordIndex?: number): any;
    private generateUUID;
    private generateEntityName;
    private generateForeignKey;
    private generateNumber;
    private generateString;
    private generateBoolean;
    private generateDate;
}
//# sourceMappingURL=FieldGenerator.d.ts.map