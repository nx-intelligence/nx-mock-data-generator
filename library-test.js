const { generateMockData } = require('./dist/index.js');

console.log('📚 TESTING LIBRARY FUNCTIONALITY');
console.log('='.repeat(40));

const config = {
  collections: [
    {
      name: 'customers',
      count: 3,
      fields: [
        { name: '_id', type: 'uuid' },
        { name: 'name', type: 'entityName', options: { entityType: 'Customer' } },
        { name: 'balance', type: 'number', options: { min: 100, max: 5000, decimal: true } }
      ]
    },
    {
      name: 'transactions',
      count: 8,
      fields: [
        { name: '_id', type: 'uuid' },
        { name: 'customerId', type: 'foreignKey', options: { references: 'customers' } },
        { name: 'amount', type: 'number', options: { min: 10, max: 1000, decimal: true } },
        { name: 'type', type: 'string', options: { length: 8 } }
      ]
    }
  ]
};

async function testLibrary() {
  try {
    console.log('🚀 Generating data using library...');
    const result = await generateMockData(config);
    
    console.log('✅ Library generation successful!');
    console.log(`📊 Generated ${Object.keys(result).length} collections:`);
    
    Object.entries(result).forEach(([name, records]) => {
      console.log(`  - ${name}: ${records.length} records`);
    });
    
    // Validate relationships
    const customers = result.customers;
    const transactions = result.transactions;
    const customerIds = new Set(customers.map(c => c._id));
    const transactionCustomerIds = transactions.map(t => t.customerId);
    const invalidRefs = transactionCustomerIds.filter(id => !customerIds.has(id));
    
    console.log(`🔗 Foreign key validation: ${invalidRefs.length === 0 ? 'PASS' : 'FAIL'}`);
    
    console.log('\n📋 Sample Library Data:');
    console.log('👤 Sample Customer:', JSON.stringify(customers[0], null, 2));
    console.log('💳 Sample Transaction:', JSON.stringify(transactions[0], null, 2));
    
  } catch (error) {
    console.error('❌ Library test failed:', error.message);
  }
}

testLibrary();
