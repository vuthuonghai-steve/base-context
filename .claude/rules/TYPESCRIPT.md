# TypeScript Rules

## Type Safety

### 1. Explicit Types
Luôn khai báo types rõ ràng, tránh dùng `any`.

**DO:**
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  age: number;
}

function getUser(id: string): Promise<User> {
  return api.get<User>(`/users/${id}`);
}
```

**DON'T:**
```typescript
function getUser(id: any): Promise<any> {
  return api.get(`/users/${id}`);
}
```

### 2. Avoid `any`
Sử dụng `unknown` thay vì `any` khi type không rõ ràng.

**DO:**
```typescript
function processData(data: unknown): void {
  if (typeof data === 'string') {
    console.log(data.toUpperCase());
  } else if (typeof data === 'number') {
    console.log(data.toFixed(2));
  }
}
```

**DON'T:**
```typescript
function processData(data: any): void {
  console.log(data.toUpperCase()); // No type safety
}
```

### 3. Strict Null Checks
Luôn handle null/undefined cases.

**DO:**
```typescript
function getUserName(user: User | null): string {
  if (!user) {
    return 'Guest';
  }
  return user.name;
}

// Or use optional chaining
const userName = user?.name ?? 'Guest';
```

**DON'T:**
```typescript
function getUserName(user: User | null): string {
  return user.name; // Error if user is null
}
```

## Interfaces và Types

### 1. Interface vs Type
- Sử dụng `interface` cho object shapes
- Sử dụng `type` cho unions, intersections, primitives

**DO:**
```typescript
// Interface cho objects
interface User {
  id: string;
  name: string;
}

// Type cho unions
type Status = 'pending' | 'approved' | 'rejected';

// Type cho intersections
type AdminUser = User & {
  role: 'admin';
  permissions: string[];
};
```

### 2. Naming Conventions
- Interface và Type names: PascalCase
- Không prefix với `I` hoặc `T`

**DO:**
```typescript
interface UserProfile {
  name: string;
  bio: string;
}

type ApiResponse<T> = {
  data: T;
  status: number;
};
```

**DON'T:**
```typescript
interface IUserProfile { } // Don't prefix with I
type TApiResponse<T> = { }; // Don't prefix with T
```

### 3. Readonly Properties
Sử dụng `readonly` cho properties không nên thay đổi.

**DO:**
```typescript
interface Config {
  readonly apiUrl: string;
  readonly timeout: number;
}

const config: Config = {
  apiUrl: 'https://api.example.com',
  timeout: 5000
};

// config.apiUrl = 'new-url'; // Error: Cannot assign to readonly property
```

### 4. Optional Properties
Sử dụng `?` cho optional properties.

**DO:**
```typescript
interface CreateUserRequest {
  name: string;
  email: string;
  age?: number;
  bio?: string;
}
```

## Generics

### 1. Generic Functions
Sử dụng generics để tạo reusable functions.

**DO:**
```typescript
function getFirstItem<T>(items: T[]): T | undefined {
  return items[0];
}

const firstNumber = getFirstItem([1, 2, 3]); // number | undefined
const firstName = getFirstItem(['a', 'b']); // string | undefined
```

### 2. Generic Constraints
Sử dụng constraints để giới hạn generic types.

**DO:**
```typescript
interface HasId {
  id: string;
}

function findById<T extends HasId>(items: T[], id: string): T | undefined {
  return items.find(item => item.id === id);
}
```

### 3. Generic Interfaces
**DO:**
```typescript
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

interface PaginatedResponse<T> extends ApiResponse<T[]> {
  page: number;
  totalPages: number;
}
```

## Enums

### 1. String Enums
Ưu tiên string enums hơn numeric enums.

**DO:**
```typescript
enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  GUEST = 'guest'
}

enum OrderStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}
```

### 2. Const Enums
Sử dụng `const enum` để optimize bundle size.

**DO:**
```typescript
const enum Direction {
  UP = 'up',
  DOWN = 'down',
  LEFT = 'left',
  RIGHT = 'right'
}
```

## Union Types

### 1. Discriminated Unions
Sử dụng discriminated unions cho type-safe state management.

**DO:**
```typescript
type LoadingState = {
  status: 'loading';
};

type SuccessState<T> = {
  status: 'success';
  data: T;
};

type ErrorState = {
  status: 'error';
  error: Error;
};

type AsyncState<T> = LoadingState | SuccessState<T> | ErrorState;

function handleState<T>(state: AsyncState<T>) {
  switch (state.status) {
    case 'loading':
      console.log('Loading...');
      break;
    case 'success':
      console.log('Data:', state.data);
      break;
    case 'error':
      console.log('Error:', state.error.message);
      break;
  }
}
```

## Type Guards

### 1. Custom Type Guards
Tạo type guards để narrow types.

**DO:**
```typescript
interface Dog {
  type: 'dog';
  bark(): void;
}

interface Cat {
  type: 'cat';
  meow(): void;
}

type Pet = Dog | Cat;

function isDog(pet: Pet): pet is Dog {
  return pet.type === 'dog';
}

function handlePet(pet: Pet) {
  if (isDog(pet)) {
    pet.bark(); // TypeScript knows pet is Dog
  } else {
    pet.meow(); // TypeScript knows pet is Cat
  }
}
```

### 2. Built-in Type Guards
Sử dụng typeof, instanceof, in operators.

**DO:**
```typescript
function processValue(value: string | number) {
  if (typeof value === 'string') {
    return value.toUpperCase();
  }
  return value.toFixed(2);
}

function handleError(error: unknown) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}
```

## Utility Types

### 1. Built-in Utility Types
Sử dụng TypeScript utility types.

**DO:**
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

// Partial - all properties optional
type UserUpdate = Partial<User>;

// Pick - select specific properties
type UserPublic = Pick<User, 'id' | 'name' | 'email'>;

// Omit - exclude specific properties
type UserWithoutPassword = Omit<User, 'password'>;

// Required - all properties required
type UserRequired = Required<User>;

// Readonly - all properties readonly
type ImmutableUser = Readonly<User>;

// Record - create object type
type UserRoles = Record<string, User[]>;
```

### 2. Custom Utility Types
Tạo custom utility types khi cần.

**DO:**
```typescript
// Make specific properties optional
type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

interface User {
  id: string;
  name: string;
  email: string;
}

// Make only 'email' optional
type UserWithOptionalEmail = PartialBy<User, 'email'>;
```

## Async/Await

### 1. Promise Types
Luôn type Promise return values.

**DO:**
```typescript
async function fetchUser(id: string): Promise<User> {
  const response = await api.get<User>(`/users/${id}`);
  return response.data;
}

async function fetchUsers(): Promise<User[]> {
  const response = await api.get<User[]>('/users');
  return response.data;
}
```

### 2. Error Handling
Type errors properly.

**DO:**
```typescript
async function fetchData(): Promise<Data> {
  try {
    const response = await api.get<Data>('/data');
    return response.data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw new DataFetchError(error.message);
    }
    throw error;
  }
}
```

## Type Assertions

### 1. Avoid Type Assertions
Tránh sử dụng type assertions (`as`) khi có thể.

**DO:**
```typescript
function isUser(obj: unknown): obj is User {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    'name' in obj
  );
}

const data: unknown = await fetchData();
if (isUser(data)) {
  console.log(data.name); // Type-safe
}
```

**DON'T:**
```typescript
const data = await fetchData() as User; // Unsafe
console.log(data.name);
```

### 2. When to Use Assertions
Chỉ dùng khi bạn chắc chắn về type.

**DO:**
```typescript
// When working with DOM
const input = document.getElementById('email') as HTMLInputElement;
const value = input.value;

// When you have more information than TypeScript
const config = JSON.parse(configString) as Config;
```

## Best Practices

### 1. Enable Strict Mode
Luôn enable strict mode trong tsconfig.json.

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "strictPropertyInitialization": true
  }
}
```

### 2. Avoid Type Pollution
Không export types không cần thiết.

**DO:**
```typescript
// internal.types.ts
interface InternalConfig {
  // Only used internally
}

// public.types.ts
export interface PublicConfig {
  // Exported for external use
}
```

### 3. Use Type Inference
Để TypeScript infer types khi có thể.

**DO:**
```typescript
const numbers = [1, 2, 3]; // TypeScript infers number[]
const user = { name: 'John', age: 30 }; // TypeScript infers type

function add(a: number, b: number) {
  return a + b; // Return type inferred as number
}
```

---
*Token count: ~[TODO: TOKEN_COUNT] (target: <3000)*
