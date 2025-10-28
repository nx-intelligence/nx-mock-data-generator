const { MockDataGenerator } = require('./dist/index.js');

console.log('⚠️  TESTING ERROR HANDLING & EDGE CASES');
console.log('='.repeat(50));

const generator = new MockDataGenerator();

async function testErrorHandling() {
  console.log('\n🧪 Test 1: Circular Dependency Detection');
  try {
    const circularConfig = {
      collections: [
        {
          name: 'users',
          count: 2,
          fields: [
            { name: '_id', type: 'uuid' },
            { name: 'managerId', type: 'foreignKey', options: { references: 'users' } }
          ]
        }
      ]
    };
    
    await generator.generate(circularConfig);
    console.log('❌ FAIL: Should have detected circular dependency');
  } catch (error) {
    console.log(`✅ PASS: Detected circular dependency - "${error.message}"`);
  }
  
  console.log('\n🧪 Test 2: Missing Referenced Collection');
  try {
    const missingRefConfig = {
      collections: [
        {
          name: 'orders',
          count: 2,
          fields: [
            { name: '_id', type: 'uuid' },
            { name: 'userId', type: 'foreignKey', options: { references: 'nonexistent' } }
          ]
        }
      ]
    };
    
    await generator.generate(missingRefConfig);
    console.log('❌ FAIL: Should have detected missing reference');
  } catch (error) {
    console.log(`✅ PASS: Detected missing reference - "${error.message}"`);
  }
  
  console.log('\n🧪 Test 3: Invalid Configuration');
  try {
    const invalidConfig = {
      collections: [
        {
          name: '', // Empty name
          count: 2,
          fields: [
            { name: '_id', type: 'uuid' }
          ]
        }
      ]
    };
    
    await generator.generate(invalidConfig);
    console.log('❌ FAIL: Should have detected invalid config');
  } catch (error) {
    console.log(`✅ PASS: Detected invalid config - "${error.message}"`);
  }
  
  console.log('\n🧪 Test 4: Nullable Foreign Keys');
  try {
    const nullableConfig = {
      collections: [
        {
          name: 'categories',
          count: 3,
          fields: [
            { name: '_id', type: 'uuid' },
            { name: 'name', type: 'entityName', options: { entityType: 'Category' } }
          ]
        },
        {
          name: 'products',
          count: 5,
          fields: [
            { name: '_id', type: 'uuid' },
            { name: 'name', type: 'entityName', options: { entityType: 'Product' } },
            { 
              name: 'categoryId', 
              type: 'foreignKey', 
              options: { 
                references: 'categories', 
                nullable: true, 
                nullProbability: 0.5 
              } 
            }
          ]
        }
      ]
    };
    
    const result = await generator.generate(nullableConfig);
    const products = result.products;
    const nullCount = products.filter(p => p.categoryId === null).length;
    const validRefCount = products.filter(p => p.categoryId !== null).length;
    
    console.log(`✅ PASS: Nullable foreign keys working (${nullCount} nulls, ${validRefCount} valid refs)`);
    
  } catch (error) {
    console.log(`❌ FAIL: Nullable foreign keys test failed - "${error.message}"`);
  }
  
  console.log('\n🧪 Test 5: Empty Collections');
  try {
    const emptyConfig = {
      collections: [
        {
          name: 'empty',
          count: 0,
          fields: [
            { name: '_id', type: 'uuid' }
          ]
        }
      ]
    };
    
    const result = await generator.generate(emptyConfig);
    console.log(`✅ PASS: Empty collection handled (${result.empty.length} records)`);
    
  } catch (error) {
    console.log(`❌ FAIL: Empty collection test failed - "${error.message}"`);
  }
}

testErrorHandling();
