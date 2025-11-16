# Coding Conventions

## Nguyên tắc chung

### 1. Code Readability
Code phải dễ đọc và dễ hiểu. Ưu tiên clarity hơn cleverness.

**DO:**
```javascript
function calculateTotalPrice(items, taxRate) {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * taxRate;
  return subtotal + tax;
}
```

**DON'T:**
```javascript
function calc(i, t) {
  return i.reduce((s, x) => s + x.p, 0) * (1 + t);
}
```

### 2. Naming Conventions

#### Variables và Functions
- Sử dụng camelCase
- Tên phải mô tả rõ ràng mục đích
- Boolean variables bắt đầu với is/has/should

**DO:**
```javascript
const userAge = 25;
const isAuthenticated = true;
const hasPermission = checkPermission(user);

function calculateDiscount(price, percentage) { }
```

**DON'T:**
```javascript
const a = 25;
const auth = true;
const x = checkPermission(user);

function calc(p, pct) { }
```

#### Constants
- Sử dụng UPPER_SNAKE_CASE cho constants
- Group related constants

**DO:**
```javascript
const MAX_RETRY_ATTEMPTS = 3;
const API_TIMEOUT_MS = 5000;
const DEFAULT_PAGE_SIZE = 20;
```

#### Classes và Interfaces
- Sử dụng PascalCase
- Tên phải là noun hoặc noun phrase

**DO:**
```javascript
class UserService { }
class PaymentProcessor { }
interface UserProfile { }
```

### 3. Function Design

#### Single Responsibility
Mỗi function chỉ làm một việc duy nhất.

**DO:**
```javascript
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function sendWelcomeEmail(email) {
  if (!validateEmail(email)) {
    throw new Error('Invalid email');
  }
  // Send email logic
}
```

**DON'T:**
```javascript
function processUser(email) {
  // Validates AND sends email - too many responsibilities
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new Error('Invalid email');
  }
  // Send email logic
}
```

#### Function Length
- Giữ functions ngắn gọn (< 50 lines)
- Extract logic phức tạp thành helper functions

#### Parameters
- Tối đa 3-4 parameters
- Sử dụng object parameter nếu cần nhiều hơn

**DO:**
```javascript
function createUser({ name, email, age, role }) {
  // Implementation
}
```

**DON'T:**
```javascript
function createUser(name, email, age, role, department, manager, startDate) {
  // Too many parameters
}
```

### 4. Error Handling

#### Always Handle Errors
Không bao giờ để errors bị silent.

**DO:**
```javascript
async function fetchUserData(userId) {
  try {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  } catch (error) {
    logger.error('Failed to fetch user data', { userId, error });
    throw new UserDataError('Unable to fetch user data', { cause: error });
  }
}
```

**DON'T:**
```javascript
async function fetchUserData(userId) {
  try {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  } catch (error) {
    // Silent failure
  }
}
```

#### Custom Error Classes
Tạo custom error classes cho các error types khác nhau.

**DO:**
```javascript
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

class NotFoundError extends Error {
  constructor(resource, id) {
    super(`${resource} with id ${id} not found`);
    this.name = 'NotFoundError';
    this.resource = resource;
    this.id = id;
  }
}
```

### 5. Comments và Documentation

#### When to Comment
- Comment WHY, không phải WHAT
- Giải thích business logic phức tạp
- Document assumptions và constraints

**DO:**
```javascript
// Apply discount only for orders above $100 to maintain profit margin
if (orderTotal > 100) {
  applyDiscount(order);
}

// Using exponential backoff to avoid overwhelming the API
// during high traffic periods
await retryWithBackoff(apiCall);
```

**DON'T:**
```javascript
// Check if order total is greater than 100
if (orderTotal > 100) {
  applyDiscount(order);
}

// Call the API
await apiCall();
```

#### JSDoc for Public APIs
Document public functions và classes với JSDoc.

**DO:**
```javascript
/**
 * Calculates the final price after applying discount and tax
 * @param {number} basePrice - The original price before any adjustments
 * @param {number} discountPercent - Discount percentage (0-100)
 * @param {number} taxRate - Tax rate as decimal (e.g., 0.1 for 10%)
 * @returns {number} The final price
 * @throws {ValidationError} If any parameter is invalid
 */
function calculateFinalPrice(basePrice, discountPercent, taxRate) {
  // Implementation
}
```

### 6. Code Organization

#### File Structure
- Một file không nên quá 300 lines
- Group related functionality
- Export ở cuối file (nếu có thể)

**DO:**
```javascript
// user.service.js

// Imports
import { db } from './database';
import { logger } from './logger';

// Constants
const MAX_LOGIN_ATTEMPTS = 5;

// Helper functions
function hashPassword(password) { }
function validateUserData(data) { }

// Main functions
export function createUser(userData) { }
export function updateUser(userId, updates) { }
export function deleteUser(userId) { }
```

#### Folder Structure
- Group by feature, không phải by type
- Keep related files together

**DO:**
```
src/
  features/
    auth/
      auth.service.js
      auth.controller.js
      auth.types.js
    users/
      user.service.js
      user.controller.js
      user.types.js
```

**DON'T:**
```
src/
  services/
    auth.service.js
    user.service.js
  controllers/
    auth.controller.js
    user.controller.js
```

### 7. Magic Numbers và Strings

Không sử dụng magic numbers/strings trực tiếp trong code.

**DO:**
```javascript
const HTTP_STATUS_OK = 200;
const HTTP_STATUS_NOT_FOUND = 404;
const DEFAULT_TIMEOUT_MS = 3000;

if (response.status === HTTP_STATUS_OK) {
  // Handle success
}
```

**DON'T:**
```javascript
if (response.status === 200) {
  // What does 200 mean?
}

setTimeout(callback, 3000); // Why 3000?
```

### 8. DRY Principle

Don't Repeat Yourself - Extract common logic.

**DO:**
```javascript
function formatCurrency(amount) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount);
}

const price1 = formatCurrency(100000);
const price2 = formatCurrency(250000);
```

**DON'T:**
```javascript
const price1 = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND'
}).format(100000);

const price2 = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND'
}).format(250000);
```

### 9. Immutability

Ưu tiên immutable data structures.

**DO:**
```javascript
const updatedUser = {
  ...user,
  name: newName
};

const newItems = [...items, newItem];
```

**DON'T:**
```javascript
user.name = newName; // Mutating original object

items.push(newItem); // Mutating original array
```

### 10. Early Returns

Sử dụng early returns để giảm nesting.

**DO:**
```javascript
function processOrder(order) {
  if (!order) {
    return null;
  }
  
  if (!order.items.length) {
    return null;
  }
  
  // Process order
  return processedOrder;
}
```

**DON'T:**
```javascript
function processOrder(order) {
  if (order) {
    if (order.items.length) {
      // Process order
      return processedOrder;
    }
  }
  return null;
}
```

---
*Token count: ~[TODO: TOKEN_COUNT] (target: <3000)*
