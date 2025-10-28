# Strategy Explanation: Mock Data Generation with Valid Relationships

Let me break down the key strategies for generating interconnected mock data with valid foreign key relationships.

---

## 1. **Generation Order Strategy**

### The Problem
If `orders` collection has a `userId` foreign key pointing to `users` collection, you can't generate orders before users exist.

### The Solution: Dependency Graph

```typescript
// Step 1: Analyze Dependencies
const dependencies = {
  users: [],                    // No dependencies
  products: [],                 // No dependencies
  orders: ['users'],            // Depends on users
  orderItems: ['orders', 'products']  // Depends on both
};

// Step 2: Topological Sort (generate in correct order)
const generationOrder = [
  'users',      // Generate first (no dependencies)
  'products',   // Generate second (no dependencies)
  'orders',     // Generate third (needs users)
  'orderItems'  // Generate last (needs orders + products)
];
```

### Manual Override
```typescript
// User can also explicitly set order:
{
  name: 'users',
  generateOrder: 1  // Generate first
},
{
  name: 'orders',
  generateOrder: 3  // Generate third
}
```

---

## 2. **ID Pool Management Strategy**

### The Core Concept
Keep a "pool" of all valid IDs from each collection that can be referenced.

```typescript
class IDPoolManager {
  private pools: Map<string, any[]> = new Map();
  
  // After generating a collection, store all IDs
  registerCollection(collectionName: string, records: any[]) {
    const ids = records.map(record => record._id);
    this.pools.set(collectionName, ids);
  }
  
  // When generating foreign key, pick random ID from pool
  getRandomId(collectionName: string): any {
    const pool = this.pools.get(collectionName);
    if (!pool || pool.length === 0) {
      throw new Error(`No IDs available for ${collectionName}`);
    }
    const randomIndex = Math.floor(Math.random() * pool.length);
    return pool[randomIndex];
  }
}
```

### Example Usage

```typescript
// Step 1: Generate users
const users = [
  { _id: 'user-001', name: 'User 1' },
  { _id: 'user-002', name: 'User 2' },
  { _id: 'user-003', name: 'User 3' }
];
poolManager.registerCollection('users', users);

// Step 2: Generate orders with valid userId foreign keys
const orders = [];
for (let i = 0; i < 10; i++) {
  orders.push({
    _id: `order-${i}`,
    userId: poolManager.getRandomId('users'), // Gets random user ID
    total: Math.random() * 1000
  });
}
// Result: Every order.userId will be one of: 'user-001', 'user-002', 'user-003'
```

---

## 3. **Step-by-Step Generation Flow**

Here's the complete flow with a concrete example:

### Example Configuration
```typescript
const config = {
  collections: [
    {
      name: 'users',
      count: 5,
      fields: [
        { name: '_id', type: 'uuid' },
        { name: 'username', type: 'entityName', options: { entityType: 'User' } }
      ]
    },
    {
      name: 'orders',
      count: 20,
      fields: [
        { name: '_id', type: 'uuid' },
        { name: 'orderNumber', type: 'entityName', options: { entityType: 'Order' } },
        { 
          name: 'userId', 
          type: 'foreignKey',
          options: { references: 'users', field: '_id' }
        }
      ]
    }
  ]
};
```

### Execution Steps

```typescript
class MockDataGenerator {
  private poolManager = new IDPoolManager();
  private generatedCollections = new Map();
  
  async generate() {
    // STEP 1: Sort collections by dependencies
    const sorted = this.sortByDependencies(config.collections);
    // Result: ['users', 'orders']
    
    // STEP 2: Generate each collection in order
    for (const collectionDef of sorted) {
      const records = await this.generateCollection(collectionDef);
      this.generatedCollections.set(collectionDef.name, records);
      
      // STEP 3: Register IDs in pool for future foreign keys
      this.poolManager.registerCollection(collectionDef.name, records);
      
      // STEP 4: Write to file
      await this.writeJsonFile(collectionDef.name, records);
    }
  }
  
  generateCollection(collectionDef: CollectionDefinition) {
    const records = [];
    
    for (let i = 0; i < collectionDef.count; i++) {
      const record = {};
      
      // Generate each field
      for (const fieldDef of collectionDef.fields) {
        record[fieldDef.name] = this.generateField(fieldDef);
      }
      
      records.push(record);
    }
    
    return records;
  }
  
  generateField(fieldDef: FieldDefinition) {
    switch (fieldDef.type) {
      case 'id':
      case 'uuid':
        return this.generateUUID();
        
      case 'entityName':
        return this.generateEntityName(fieldDef.options);
        
      case 'foreignKey':
        // THIS IS THE KEY PART!
        return this.generateForeignKey(fieldDef.options);
        
      case 'number':
        return this.generateNumber(fieldDef.options);
        
      // ... other types
    }
  }
  
  generateForeignKey(options: ForeignKeyOptions) {
    const { references, field = '_id', nullable, nullProbability } = options;
    
    // Handle nullable foreign keys
    if (nullable && Math.random() < (nullProbability || 0)) {
      return null;
    }
    
    // Get a valid ID from the referenced collection
    return this.poolManager.getRandomId(references);
  }
}
```

---

## 4. **Entity Name Generation Strategy**

### Sequential Entity Names
```typescript
generateEntityName(options: EntityNameOptions, index: number) {
  const { entityType, numberFormat, separator = ' ' } = options;
  
  if (numberFormat === 'sequential') {
    return `${entityType}${separator}${index + 1}`;
  }
  // Examples:
  // "User 1", "User 2", "User 3", ...
}
```

### Random Entity Names
```typescript
generateEntityName(options: EntityNameOptions) {
  const { entityType, numberFormat, numberRange } = options;
  
  if (numberFormat === 'random') {
    const randomNum = randomInRange(numberRange.min, numberRange.max);
    return `${entityType}${separator}${randomNum}`;
  }
  // Examples:
  // "Product 4827", "Product 1923", "Product 8461", ...
}
```

---

## 5. **Relationship Distribution Strategy**

### Problem: Realistic Data Distribution
In real systems, relationships aren't uniformly distributed. Some users have many orders, some have none.

### Solution: Weighted Selection

```typescript
class WeightedIDPool {
  // Some users should get more orders than others
  selectWithDistribution(collectionName: string, distribution: 'uniform' | 'normal' | 'power-law') {
    const pool = this.pools.get(collectionName);
    
    switch (distribution) {
      case 'uniform':
        // Every ID has equal chance
        return pool[Math.floor(Math.random() * pool.length)];
        
      case 'normal':
        // Most IDs selected normally, some rarely
        // Use Box-Muller transform or similar
        
      case 'power-law':
        // Few IDs selected very often (like real user activity)
        // 20% of users generate 80% of orders
    }
  }
}
```

---

## 6. **Complete Example with Real Output**

Let me show you what actually gets generated:

### Input Configuration
```typescript
{
  collections: [
    {
      name: 'users',
      count: 3,
      fields: [
        { name: '_id', type: 'uuid' },
        { name: 'username', type: 'entityName', options: { entityType: 'User' } }
      ]
    },
    {
      name: 'orders',
      count: 8,
      fields: [
        { name: '_id', type: 'uuid' },
        { name: 'orderNumber', type: 'entityName', options: { entityType: 'Order' } },
        { name: 'userId', type: 'foreignKey', options: { references: 'users' } },
        { name: 'amount', type: 'number', options: { min: 10, max: 1000 } }
      ]
    }
  ]
}
```

### Generated: `users.json`
```json
[
  { "_id": "a1b2c3d4", "username": "User 1" },
  { "_id": "e5f6g7h8", "username": "User 2" },
  { "_id": "i9j0k1l2", "username": "User 3" }
]
```

### Generated: `orders.json`
```json
[
  { "_id": "m3n4o5p6", "orderNumber": "Order 1", "userId": "e5f6g7h8", "amount": 245.67 },
  { "_id": "q7r8s9t0", "orderNumber": "Order 2", "userId": "a1b2c3d4", "amount": 89.32 },
  { "_id": "u1v2w3x4", "orderNumber": "Order 3", "userId": "e5f6g7h8", "amount": 654.21 },
  { "_id": "y5z6a7b8", "orderNumber": "Order 4", "userId": "i9j0k1l2", "amount": 123.45 },
  { "_id": "c9d0e1f2", "orderNumber": "Order 5", "userId": "a1b2c3d4", "amount": 892.11 },
  { "_id": "g3h4i5j6", "orderNumber": "Order 6", "userId": "e5f6g7h8", "amount": 45.99 },
  { "_id": "k7l8m9n0", "orderNumber": "Order 7", "userId": "i9j0k1l2", "amount": 567.88 },
  { "_id": "o1p2q3r4", "orderNumber": "Order 8", "userId": "a1b2c3d4", "amount": 234.56 }
]
```

**Notice**: Every `userId` in orders is one of the three valid user IDs!

---

## 7. **Handling Complex Scenarios**

### Many-to-Many Relationships
```typescript
// Products: 100 items
// Orders: 50 items
// OrderItems: 200 items (linking orders to products)

// Each order can have multiple products
// Each product can be in multiple orders

for (let i = 0; i < 200; i++) {
  orderItems.push({
    _id: generateUUID(),
    orderId: poolManager.getRandomId('orders'),    // Random order
    productId: poolManager.getRandomId('products'), // Random product
    quantity: randomInt(1, 10)
  });
}
```

### Ensuring Each Order Has Items
```typescript
// Strategy: Generate at least 1-5 items per order first
orders.forEach(order => {
  const itemCount = randomInt(1, 5);
  for (let i = 0; i < itemCount; i++) {
    orderItems.push({
      _id: generateUUID(),
      orderId: order._id,  // Specific order
      productId: poolManager.getRandomId('products'),
      quantity: randomInt(1, 10)
    });
  }
});

// Then generate additional random items
for (let i = 0; i < 50; i++) {
  orderItems.push({
    _id: generateUUID(),
    orderId: poolManager.getRandomId('orders'),
    productId: poolManager.getRandomId('products'),
    quantity: randomInt(1, 10)
  });
}
```

---

## Key Takeaways

1. **Generate in correct order** - Collections with no dependencies first
2. **Store IDs in pools** - Keep track of all valid IDs for referencing
3. **Pick from pools** - When generating foreign keys, randomly select from the pool
4. **Validate configuration** - Check for circular dependencies before starting
5. **Write incrementally** - Write each collection to file as it's generated

This ensures **100% referential integrity** - every foreign key points to a real record!