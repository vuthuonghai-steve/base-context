# {{PROJECT_NAME}} - Core Documentation

## Project Identity

**Project Name**: {{PROJECT_NAME}}
**Project Type**: {{PROJECT_TYPE}}
**Description**: {{PROJECT_DESCRIPTION}}

## Tech Stack

### Frontend
{{#if HAS_FRONTEND}}
- **Framework**: {{FRONTEND_FRAMEWORK}} {{FRONTEND_VERSION}}
- **Language**: {{FRONTEND_LANGUAGE}}
- **State Management**: {{STATE_MANAGEMENT}}
- **Styling**: {{STYLING_SOLUTION}}
- **UI Components**: {{UI_COMPONENTS}}
{{/if}}

### Backend
{{#if HAS_BACKEND}}
- **Runtime**: {{BACKEND_RUNTIME}} {{BACKEND_VERSION}}
- **Framework**: {{BACKEND_FRAMEWORK}}
- **Language**: {{BACKEND_LANGUAGE}}
- **API Type**: {{API_TYPE}}
- **Authentication**: {{AUTH_SOLUTION}}
{{/if}}

### Database
{{#if HAS_DATABASE}}
- **Type**: {{DATABASE_TYPE}} {{DATABASE_VERSION}}
- **ORM**: {{ORM_SOLUTION}}
{{/if}}

### Infrastructure
- **Hosting**: {{HOSTING_PLATFORM}}
- **CI/CD**: {{CICD_SOLUTION}}

## Critical Rules

### 1. Code Organization
{{CODE_ORGANIZATION_RULES}}

### 2. Naming Conventions
{{NAMING_CONVENTIONS}}

### 3. Error Handling
{{ERROR_HANDLING_RULES}}

### 4. Security
{{SECURITY_RULES}}

## Documentation Map

### Essential Reading
1. `CLAUDE.md` - Guidelines for AI assistant
2. `CORE.md` - This file, project overview

### Rules (`.claude/rules/`)
- `CODING.md` - General coding conventions
{{#if HAS_TYPESCRIPT}}
- `TYPESCRIPT.md` - TypeScript-specific rules
{{/if}}
{{#if HAS_REACT}}
- `REACT.md` - React patterns and conventions
{{/if}}
{{#if HAS_VUE}}
- `VUE.md` - Vue-specific guidelines
{{/if}}
{{#if HAS_BACKEND}}
- `API.md` - Backend API conventions
{{/if}}

### Architecture (`.claude/architecture/`)
- `OVERVIEW.md` - High-level system design
{{#if HAS_FRONTEND}}
- `FRONTEND.md` - Frontend architecture
{{/if}}
{{#if HAS_BACKEND}}
- `BACKEND.md` - Backend architecture
{{/if}}
{{#if HAS_DATABASE}}
- `DATABASE.md` - Database schema and relationships
{{/if}}
- `INFRASTRUCTURE.md` - DevOps and deployment

### Flows (`.claude/flows/`)
{{FLOW_SUGGESTIONS}}

## Directory Structure

```
{{DIRECTORY_STRUCTURE}}
```

## Team Context

- **Team Size**: {{TEAM_SIZE}}
- **Experience Level**: {{EXPERIENCE_LEVEL}}
- **Development Pace**: {{DEVELOPMENT_PACE}}

## Constraints

- **Security Level**: {{SECURITY_LEVEL}}
- **Performance Requirements**: {{PERFORMANCE_LEVEL}}
- **Compliance**: {{COMPLIANCE_REQUIREMENTS}}

---
*Token count: ~{{TOKEN_COUNT}} (target: <1000)*
