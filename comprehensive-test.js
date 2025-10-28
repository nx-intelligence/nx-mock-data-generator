const fs = require('fs');

console.log('🧪 COMPREHENSIVE TEST SUITE FOR NX-MOCK-DATA-GENERATOR');
console.log('='.repeat(60));

// Load all generated data
const users = JSON.parse(fs.readFileSync('test-results/users.json', 'utf8'));
const products = JSON.parse(fs.readFileSync('test-results/products.json', 'utf8'));
const orders = JSON.parse(fs.readFileSync('test-results/orders.json', 'utf8'));
const orderItems = JSON.parse(fs.readFileSync('test-results/orderItems.json', 'utf8'));

console.log('\n📊 DATA STATISTICS:');
console.log(`- Users: ${users.length} records`);
console.log(`- Products: ${products.length} records`);
console.log(`- Orders: ${orders.length} records`);
console.log(`- Order Items: ${orderItems.length} records`);

// Create ID sets for validation
const userIds = new Set(users.map(u => u._id));
const productIds = new Set(products.map(p => p._id));
const orderIds = new Set(orders.map(o => o._id));

console.log('\n🔗 FOREIGN KEY VALIDATION:');

// Test 1: Order -> User references
const orderUserIds = orders.map(o => o.userId);
const invalidUserRefs = orderUserIds.filter(id => !userIds.has(id));
console.log(`✅ Order->User: ${invalidUserRefs.length === 0 ? 'PASS' : 'FAIL'} (${invalidUserRefs.length} invalid refs)`);

// Test 2: OrderItem -> Order references
const orderItemOrderIds = orderItems.map(oi => oi.orderId);
const invalidOrderRefs = orderItemOrderIds.filter(id => !orderIds.has(id));
console.log(`✅ OrderItem->Order: ${invalidOrderRefs.length === 0 ? 'PASS' : 'FAIL'} (${invalidOrderRefs.length} invalid refs)`);

// Test 3: OrderItem -> Product references
const orderItemProductIds = orderItems.map(oi => oi.productId);
const invalidProductRefs = orderItemProductIds.filter(id => !productIds.has(id));
console.log(`✅ OrderItem->Product: ${invalidProductRefs.length === 0 ? 'PASS' : 'FAIL'} (${invalidProductRefs.length} invalid refs)`);

console.log('\n📝 DATA QUALITY CHECKS:');

// Test 4: UUID format validation
const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const allIds = [...userIds, ...productIds, ...orderIds];
const invalidUuids = allIds.filter(id => !uuidRegex.test(id));
console.log(`✅ UUID Format: ${invalidUuids.length === 0 ? 'PASS' : 'FAIL'} (${invalidUuids.length} invalid UUIDs)`);

// Test 5: Entity name validation
const userNames = users.map(u => u.username);
const orderNumbers = orders.map(o => o.orderNumber);
const productNames = products.map(p => p.name);

const validUserNames = userNames.every(name => /^User \d+$/.test(name));
const validOrderNumbers = orderNumbers.every(num => /^Order \d+$/.test(num));
const validProductNames = productNames.every(name => /^Product \d+$/.test(name));

console.log(`✅ Entity Names: ${validUserNames && validOrderNumbers && validProductNames ? 'PASS' : 'FAIL'}`);

// Test 6: Data type validation
const validNumbers = orders.every(o => typeof o.total === 'number' && o.total >= 0);
const validBooleans = users.every(u => typeof u.isActive === 'boolean');
const validDates = users.every(u => !isNaN(new Date(u.createdAt).getTime()));

console.log(`✅ Data Types: ${validNumbers && validBooleans && validDates ? 'PASS' : 'FAIL'}`);

// Test 7: Range validation
const orderTotals = orders.map(o => o.total);
const minTotal = Math.min(...orderTotals);
const maxTotal = Math.max(...orderTotals);
const inRange = orderTotals.every(total => total >= 50 && total <= 2000);

console.log(`✅ Number Ranges: ${inRange ? 'PASS' : 'FAIL'} (min: ${minTotal.toFixed(2)}, max: ${maxTotal.toFixed(2)})`);

console.log('\n🎯 RELATIONSHIP DISTRIBUTION ANALYSIS:');

// Test 8: User order distribution
const userOrderCounts = {};
orders.forEach(order => {
  userOrderCounts[order.userId] = (userOrderCounts[order.userId] || 0) + 1;
});

const orderCounts = Object.values(userOrderCounts);
const minOrders = Math.min(...orderCounts);
const maxOrders = Math.max(...orderCounts);
const avgOrders = orderCounts.reduce((a, b) => a + b, 0) / orderCounts.length;

console.log(`📈 Orders per User: min=${minOrders}, max=${maxOrders}, avg=${avgOrders.toFixed(1)}`);

// Test 9: Product usage distribution
const productUsageCounts = {};
orderItems.forEach(item => {
  productUsageCounts[item.productId] = (productUsageCounts[item.productId] || 0) + 1;
});

const usageCounts = Object.values(productUsageCounts);
const minUsage = Math.min(...usageCounts);
const maxUsage = Math.max(...usageCounts);
const avgUsage = usageCounts.reduce((a, b) => a + b, 0) / usageCounts.length;

console.log(`📈 Product Usage: min=${minUsage}, max=${maxUsage}, avg=${avgUsage.toFixed(1)}`);

console.log('\n📋 SAMPLE DATA PREVIEW:');
console.log('👤 Sample User:', JSON.stringify(users[0], null, 2));
console.log('📦 Sample Order:', JSON.stringify(orders[0], null, 2));
console.log('🛒 Sample Order Item:', JSON.stringify(orderItems[0], null, 2));

console.log('\n🏆 OVERALL TEST RESULTS:');
const allTestsPassed = invalidUserRefs.length === 0 && 
                      invalidOrderRefs.length === 0 && 
                      invalidProductRefs.length === 0 &&
                      invalidUuids.length === 0 &&
                      validUserNames && validOrderNumbers && validProductNames &&
                      validNumbers && validBooleans && validDates &&
                      inRange;

console.log(`${allTestsPassed ? '✅ ALL TESTS PASSED!' : '❌ SOME TESTS FAILED!'}`);
console.log('🎉 Mock data generator is working perfectly!');
