# Backend Architecture

## Overview

Backend được xây dựng với **{{BACKEND_FRAMEWORK}}** trên **{{BACKEND_RUNTIME}}**, sử dụng **{{API_TYPE}}** API và **{{DATABASE_TYPE}}** database.

## Layer Architecture

```
{{BACKEND_LAYERS_DIAGRAM}}
```

## Directory Structure

```
src/
├── controllers/        # Request handlers, route controllers
├── services/          # Business logic layer
├── repositories/      # Data access layer
├── models/            # Data models, entities
├── middleware/        # Express/Fastify middleware
├── routes/            # API route definitions
├── validators/        # Input validation schemas
├── utils/             # Utility functions
├── types/             # TypeScript type definitions
├── config/            # Configuration files
└── database/          # Database migrations, seeds
```

## Layers & Responsibilities

### 1. Controller Layer

**Responsibility**: Handle HTTP requests/responses

```typescript
{{CONTROLLER_EXAMPLE}}
```

**Rules:**
- Không chứa business logic
- Validate request data
- Call service layer
- Format response
- Handle HTTP-specific concerns

### 2. Service Layer

**Responsibility**: Business logic và orchestration

```typescript
{{SERVICE_EXAMPLE}}
```

**Rules:**
- Chứa tất cả business logic
- Orchestrate multiple repositories
- Handle transactions
- Không biết về HTTP/request/response
- Return domain objects, không phải HTTP responses

### 3. Repository Layer

**Responsibility**: Data access và persistence

```typescript
{{REPOSITORY_EXAMPLE}}
```

**Rules:**
- Chỉ interact với database
- CRUD operations
- Query building
- Không chứa business logic
- Return domain models

### 4. Model Layer

**Responsibility**: Data structures và validation

```typescript
{{MODEL_EXAMPLE}}
```

**Rules:**
- Define data structure
- Data validation rules
- Relationships
- No business logic

## API Design

### Route Organization

```typescript
{{ROUTE_STRUCTURE}}
```

### Middleware Stack

```typescript
{{MIDDLEWARE_STACK}}
```

### Request Flow

```
Request → Middleware → Controller → Service → Repository → Database
                                                              ↓
Response ← Controller ← Service ← Repository ← Database Result
```

## Authentication & Authorization

### Authentication Flow

```
{{AUTH_FLOW_DIAGRAM}}
```

### Implementation

```typescript
{{AUTH_IMPLEMENTATION}}
```

### Authorization Middleware

```typescript
{{AUTHORIZATION_MIDDLEWARE}}
```

## Database Design

### ORM/Query Builder
Sử dụng: {{ORM_SOLUTION}}

### Connection Management

```typescript
{{DB_CONNECTION_EXAMPLE}}
```

### Migrations

```typescript
{{MIGRATION_EXAMPLE}}
```

### Transactions

```typescript
{{TRANSACTION_EXAMPLE}}
```

## Error Handling

### Error Classes

```typescript
{{ERROR_CLASSES}}
```

### Error Handler Middleware

```typescript
{{ERROR_HANDLER_MIDDLEWARE}}
```

### Error Response Format

```typescript
{{ERROR_RESPONSE_FORMAT}}
```

## Validation

### Input Validation

```typescript
{{VALIDATION_EXAMPLE}}
```

### Validation Middleware

```typescript
{{VALIDATION_MIDDLEWARE}}
```

## Logging

### Logger Configuration

```typescript
{{LOGGER_CONFIG}}
```

### Logging Practices

```typescript
{{LOGGING_EXAMPLE}}
```

### Log Levels
- **error**: Errors và exceptions
- **warn**: Warnings và potential issues
- **info**: Important events (user login, API calls)
- **debug**: Detailed debugging information

## Caching

### Caching Strategy

```typescript
{{CACHING_EXAMPLE}}
```

### Cache Invalidation

```typescript
{{CACHE_INVALIDATION}}
```

## Background Jobs

### Job Queue
Sử dụng: {{JOB_QUEUE_SOLUTION}}

### Job Implementation

```typescript
{{JOB_EXAMPLE}}
```

### Job Processing

```typescript
{{JOB_PROCESSOR}}
```

## External Services Integration

### Service Clients

```typescript
{{EXTERNAL_SERVICE_CLIENT}}
```

### Error Handling

```typescript
{{EXTERNAL_SERVICE_ERROR_HANDLING}}
```

### Retry Logic

```typescript
{{RETRY_LOGIC}}
```

## Testing Strategy

### Unit Tests

```typescript
{{UNIT_TEST_EXAMPLE}}
```

### Integration Tests

```typescript
{{INTEGRATION_TEST_EXAMPLE}}
```

### E2E Tests

```typescript
{{E2E_TEST_EXAMPLE}}
```

## Security

### Input Sanitization

```typescript
{{SANITIZATION_EXAMPLE}}
```

### SQL Injection Prevention
- Sử dụng parameterized queries
- Use ORM properly
- Validate và sanitize inputs

### Rate Limiting

```typescript
{{RATE_LIMITING_EXAMPLE}}
```

### CORS Configuration

```typescript
{{CORS_CONFIG}}
```

### Security Headers

```typescript
{{SECURITY_HEADERS}}
```

## Performance

### Database Optimization
- Proper indexing
- Query optimization
- Connection pooling
- Prepared statements

### Caching Strategy
- Redis for session storage
- Cache frequently accessed data
- Cache invalidation strategy

### Async Processing
- Background jobs for heavy tasks
- Event-driven architecture
- Message queues

## Monitoring & Observability

### Health Checks

```typescript
{{HEALTH_CHECK_EXAMPLE}}
```

### Metrics

```typescript
{{METRICS_EXAMPLE}}
```

### APM Integration
{{APM_SOLUTION}}

## API Documentation

### OpenAPI/Swagger

```typescript
{{SWAGGER_CONFIG}}
```

### Documentation Standards
- Document all endpoints
- Include request/response examples
- Document error responses
- Keep documentation updated

## Environment Configuration

### Environment Variables

```
{{ENV_VARIABLES}}
```

### Configuration Management

```typescript
{{CONFIG_MANAGEMENT}}
```

## Deployment

### Build Process

```bash
{{BUILD_COMMANDS}}
```

### Docker Configuration

```dockerfile
{{DOCKERFILE}}
```

### Health & Readiness Probes

```typescript
{{PROBES_EXAMPLE}}
```

## Best Practices

### 1. Layer Separation
- Strict layer boundaries
- No layer skipping
- Clear responsibilities

### 2. Error Handling
- Centralized error handling
- Meaningful error messages
- Proper logging

### 3. Security
- Input validation
- Authentication/authorization
- Rate limiting
- Security headers

### 4. Performance
- Database optimization
- Caching
- Async processing
- Connection pooling

### 5. Code Quality
- Follow coding conventions
- Write tests
- Code reviews
- Documentation

---
*Token count: ~{{TOKEN_COUNT}} (target: <4000)*
