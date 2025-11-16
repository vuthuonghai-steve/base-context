# Frontend Architecture

## Overview

Frontend được xây dựng với **{{FRONTEND_FRAMEWORK}}**, sử dụng **{{FRONTEND_LANGUAGE}}** và **{{STATE_MANAGEMENT}}** cho state management.

## Component Hierarchy

```
{{COMPONENT_TREE}}
```

## Directory Structure

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Common components (Button, Input, etc.)
│   ├── layout/         # Layout components (Header, Footer, Sidebar)
│   └── features/       # Feature-specific components
├── pages/              # Page components / Route components
├── hooks/              # Custom React hooks / Vue composables
├── services/           # API services, external integrations
├── store/              # State management (Redux/Pinia/Zustand)
├── utils/              # Utility functions
├── types/              # TypeScript type definitions
├── styles/             # Global styles, theme
└── assets/             # Static assets (images, fonts)
```

## Component Design Patterns

### 1. Component Types

#### Presentational Components
- Chỉ nhận props và render UI
- Không có business logic
- Reusable và testable

```typescript
{{PRESENTATIONAL_COMPONENT_EXAMPLE}}
```

#### Container Components
- Kết nối với state management
- Chứa business logic
- Pass data xuống presentational components

```typescript
{{CONTAINER_COMPONENT_EXAMPLE}}
```

#### Page Components
- Top-level route components
- Compose nhiều components
- Handle page-level logic

```typescript
{{PAGE_COMPONENT_EXAMPLE}}
```

### 2. Component Composition

**DO:**
- Compose small, focused components
- Use props để customize behavior
- Extract reusable logic vào hooks/composables

**DON'T:**
- Tạo monolithic components
- Duplicate logic across components
- Tightly couple components

## State Management

### Architecture

```
{{STATE_MANAGEMENT_DIAGRAM}}
```

### State Organization

```typescript
{{STATE_STRUCTURE_EXAMPLE}}
```

### State Management Patterns

#### 1. Local State
Sử dụng cho component-specific state.

```typescript
{{LOCAL_STATE_EXAMPLE}}
```

#### 2. Global State
Sử dụng {{STATE_MANAGEMENT}} cho shared state.

```typescript
{{GLOBAL_STATE_EXAMPLE}}
```

#### 3. Server State
Sử dụng React Query / TanStack Query cho server data.

```typescript
{{SERVER_STATE_EXAMPLE}}
```

## Routing

### Route Structure

```typescript
{{ROUTE_STRUCTURE}}
```

### Route Guards

```typescript
{{ROUTE_GUARD_EXAMPLE}}
```

### Lazy Loading

```typescript
{{LAZY_LOADING_EXAMPLE}}
```

## API Integration

### API Service Layer

```typescript
{{API_SERVICE_EXAMPLE}}
```

### Error Handling

```typescript
{{API_ERROR_HANDLING_EXAMPLE}}
```

### Request/Response Interceptors

```typescript
{{INTERCEPTOR_EXAMPLE}}
```

## Form Handling

### Form Library
Sử dụng: {{FORM_LIBRARY}}

### Form Validation

```typescript
{{FORM_VALIDATION_EXAMPLE}}
```

### Form Submission

```typescript
{{FORM_SUBMISSION_EXAMPLE}}
```

## Styling Strategy

### Approach
Sử dụng: {{STYLING_SOLUTION}}

### Theme Configuration

```typescript
{{THEME_CONFIG_EXAMPLE}}
```

### Component Styling

```typescript
{{COMPONENT_STYLING_EXAMPLE}}
```

### Responsive Design

```typescript
{{RESPONSIVE_DESIGN_EXAMPLE}}
```

## Performance Optimization

### 1. Code Splitting
- Route-based splitting
- Component-based splitting
- Vendor bundle optimization

### 2. Lazy Loading
- Images lazy loading
- Component lazy loading
- Route lazy loading

### 3. Memoization
```typescript
{{MEMOIZATION_EXAMPLE}}
```

### 4. Virtual Scrolling
Cho large lists:
```typescript
{{VIRTUAL_SCROLL_EXAMPLE}}
```

### 5. Bundle Optimization
- Tree shaking
- Minification
- Compression (gzip/brotli)

## Error Handling

### Error Boundary

```typescript
{{ERROR_BOUNDARY_EXAMPLE}}
```

### Global Error Handler

```typescript
{{GLOBAL_ERROR_HANDLER_EXAMPLE}}
```

## Testing Strategy

### Unit Tests
- Test individual components
- Test custom hooks/composables
- Test utility functions

```typescript
{{UNIT_TEST_EXAMPLE}}
```

### Integration Tests
- Test component interactions
- Test API integration
- Test routing

```typescript
{{INTEGRATION_TEST_EXAMPLE}}
```

### E2E Tests
- Test critical user flows
- Test authentication
- Test main features

## Accessibility

### Guidelines
- Semantic HTML
- ARIA attributes
- Keyboard navigation
- Screen reader support

### Implementation

```typescript
{{ACCESSIBILITY_EXAMPLE}}
```

## Security

### XSS Prevention
- Sanitize user inputs
- Use framework's built-in escaping
- Content Security Policy

### CSRF Protection
- CSRF tokens
- SameSite cookies

### Authentication
- Secure token storage
- Token refresh mechanism
- Automatic logout on expiry

## Build & Deployment

### Build Process
```bash
{{BUILD_COMMANDS}}
```

### Environment Variables
```
{{ENV_VARIABLES}}
```

### Deployment Strategy
{{DEPLOYMENT_STRATEGY}}

## Best Practices

### 1. Component Design
- Keep components small and focused
- Use TypeScript for type safety
- Document complex components

### 2. State Management
- Minimize global state
- Use local state when possible
- Normalize state shape

### 3. Performance
- Avoid unnecessary re-renders
- Use production builds
- Monitor bundle size

### 4. Code Quality
- Follow coding conventions
- Write tests
- Use linting and formatting tools

---
*Token count: ~{{TOKEN_COUNT}} (target: <4000)*
