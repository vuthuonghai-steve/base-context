# API Rules

## REST API Design

### 1. Resource Naming
Sử dụng nouns, không phải verbs. Plural cho collections.

**DO:**
```
GET    /api/users           # Get all users
GET    /api/users/:id       # Get specific user
POST   /api/users           # Create user
PUT    /api/users/:id       # Update user
PATCH  /api/users/:id       # Partial update
DELETE /api/users/:id       # Delete user

GET    /api/users/:id/posts # Get user's posts
POST   /api/users/:id/posts # Create post for user
```

**DON'T:**
```
GET  /api/getUsers
POST /api/createUser
GET  /api/user_posts/:id
```

### 2. HTTP Methods
Sử dụng đúng HTTP methods.

| Method | Purpose | Idempotent | Safe |
|--------|---------|------------|------|
| GET | Retrieve resource | Yes | Yes |
| POST | Create resource | No | No |
| PUT | Replace resource | Yes | No |
| PATCH | Update resource | No | No |
| DELETE | Delete resource | Yes | No |

### 3. Status Codes
Sử dụng appropriate HTTP status codes.

**Success Codes:**
```typescript
// 200 OK - Successful GET, PUT, PATCH, DELETE
res.status(200).json({ data: user });

// 201 Created - Successful POST
res.status(201).json({ data: newUser });

// 204 No Content - Successful DELETE with no response body
res.status(204).send();
```

**Client Error Codes:**
```typescript
// 400 Bad Request - Invalid request data
res.status(400).json({ 
  error: 'Validation failed',
  details: validationErrors 
});

// 401 Unauthorized - Authentication required
res.status(401).json({ error: 'Authentication required' });

// 403 Forbidden - Authenticated but not authorized
res.status(403).json({ error: 'Insufficient permissions' });

// 404 Not Found - Resource doesn't exist
res.status(404).json({ error: 'User not found' });

// 409 Conflict - Resource conflict (e.g., duplicate email)
res.status(409).json({ error: 'Email already exists' });

// 422 Unprocessable Entity - Validation error
res.status(422).json({ 
  error: 'Validation failed',
  fields: { email: 'Invalid email format' }
});
```

**Server Error Codes:**
```typescript
// 500 Internal Server Error - Unexpected server error
res.status(500).json({ error: 'Internal server error' });

// 503 Service Unavailable - Service temporarily unavailable
res.status(503).json({ error: 'Service temporarily unavailable' });
```

## Request/Response Format

### 1. Request Body
Sử dụng JSON format.

**DO:**
```typescript
// POST /api/users
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30
}

// PATCH /api/users/:id
{
  "name": "Jane Doe"
}
```

### 2. Response Format
Consistent response structure.

**DO:**
```typescript
// Success response
interface SuccessResponse<T> {
  data: T;
  meta?: {
    page?: number;
    totalPages?: number;
    totalItems?: number;
  };
}

// GET /api/users/:id
{
  "data": {
    "id": "123",
    "name": "John Doe",
    "email": "john@example.com"
  }
}

// GET /api/users (paginated)
{
  "data": [
    { "id": "123", "name": "John" },
    { "id": "456", "name": "Jane" }
  ],
  "meta": {
    "page": 1,
    "totalPages": 10,
    "totalItems": 100
  }
}
```

**Error Response:**
```typescript
interface ErrorResponse {
  error: string;
  message?: string;
  details?: Record<string, string>;
  code?: string;
}

// 400 Bad Request
{
  "error": "Validation failed",
  "details": {
    "email": "Invalid email format",
    "age": "Must be at least 18"
  }
}

// 404 Not Found
{
  "error": "Resource not found",
  "message": "User with id '123' not found"
}
```

## Validation

### 1. Input Validation
Validate tất cả inputs.

**DO:**
```typescript
import { z } from 'zod';

const createUserSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  age: z.number().int().min(18).max(120),
  role: z.enum(['user', 'admin'])
});

async function createUser(req: Request, res: Response) {
  try {
    const validatedData = createUserSchema.parse(req.body);
    const user = await userService.create(validatedData);
    res.status(201).json({ data: user });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(422).json({
        error: 'Validation failed',
        details: error.errors
      });
    }
  }
}
```

### 2. Sanitization
Sanitize inputs để prevent injection attacks.

**DO:**
```typescript
import validator from 'validator';

function sanitizeInput(input: string): string {
  return validator.escape(validator.trim(input));
}

const sanitizedName = sanitizeInput(req.body.name);
```

## Authentication & Authorization

### 1. JWT Authentication
Sử dụng JWT tokens.

**DO:**
```typescript
// Login endpoint
async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  
  const user = await userService.findByEmail(email);
  if (!user || !await bcrypt.compare(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  const token = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET!,
    { expiresIn: '24h' }
  );
  
  res.json({
    data: {
      token,
      user: { id: user.id, name: user.name, email: user.email }
    }
  });
}

// Auth middleware
function authenticate(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
}
```

### 2. Authorization
Check permissions.

**DO:**
```typescript
function authorize(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    
    next();
  };
}

// Usage
router.delete('/api/users/:id', 
  authenticate, 
  authorize('admin'), 
  deleteUser
);
```

## Error Handling

### 1. Global Error Handler
Centralized error handling.

**DO:**
```typescript
class ApiError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public details?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Error handler middleware
function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      error: err.message,
      details: err.details
    });
  }
  
  // Log unexpected errors
  logger.error('Unexpected error:', err);
  
  res.status(500).json({
    error: 'Internal server error'
  });
}

app.use(errorHandler);
```

### 2. Async Error Handling
Wrap async handlers.

**DO:**
```typescript
function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

// Usage
router.get('/api/users/:id', asyncHandler(async (req, res) => {
  const user = await userService.findById(req.params.id);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }
  res.json({ data: user });
}));
```

## Pagination

**DO:**
```typescript
interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

async function getUsers(req: Request, res: Response) {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  const sortBy = req.query.sortBy as string || 'createdAt';
  const sortOrder = req.query.sortOrder as 'asc' | 'desc' || 'desc';
  
  const { users, total } = await userService.findAll({
    page,
    limit,
    sortBy,
    sortOrder
  });
  
  res.json({
    data: users,
    meta: {
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      totalItems: total
    }
  });
}
```

## Filtering & Searching

**DO:**
```typescript
// GET /api/users?search=john&role=admin&status=active
async function getUsers(req: Request, res: Response) {
  const filters = {
    search: req.query.search as string,
    role: req.query.role as string,
    status: req.query.status as string
  };
  
  const users = await userService.findAll(filters);
  res.json({ data: users });
}
```

## Rate Limiting

**DO:**
```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Max 100 requests per window
  message: 'Too many requests, please try again later'
});

app.use('/api/', limiter);

// Stricter limit for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many login attempts'
});

app.use('/api/auth/login', authLimiter);
```

## CORS

**DO:**
```typescript
import cors from 'cors';

const corsOptions = {
  origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
```

## Logging

**DO:**
```typescript
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

// Request logging middleware
function requestLogger(req: Request, res: Response, next: NextFunction) {
  logger.info({
    method: req.method,
    path: req.path,
    ip: req.ip,
    userId: req.user?.id
  });
  next();
}

app.use(requestLogger);
```

## API Versioning

**DO:**
```typescript
// URL versioning
app.use('/api/v1', v1Router);
app.use('/api/v2', v2Router);

// Or header versioning
function versionMiddleware(req: Request, res: Response, next: NextFunction) {
  const version = req.headers['api-version'] || 'v1';
  req.apiVersion = version;
  next();
}
```

## Documentation

Document APIs với OpenAPI/Swagger.

**DO:**
```typescript
/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number
 *     responses:
 *       200:
 *         description: List of users
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 */
```

---
*Token count: ~[TODO: TOKEN_COUNT] (target: <3000)*
