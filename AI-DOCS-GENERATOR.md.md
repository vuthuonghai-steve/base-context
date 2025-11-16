# 🎯 AI DOCUMENTATION STRUCTURE GENERATOR - META TEMPLATE

```markdown
# PROJECT DOCUMENTATION GENERATOR TEMPLATE

You are tasked with creating a comprehensive, modular documentation structure for a software project. This structure will serve as context for AI coding assistants (Claude Code, Cursor, etc.) to understand and work with the codebase effectively.

---

## 📊 STEP 1: PROJECT ANALYSIS

**Before generating any documentation, analyze the project and ask these questions:**

### A. Project Type
```
□ Frontend Only (React, Vue, Angular, etc.)
□ Backend Only (Node.js, Python, Go, etc.)
□ Full-stack (Monorepo or separate repos)
□ Mobile (React Native, Flutter, etc.)
□ Desktop (Electron, Tauri, etc.)
```

### B. Tech Stack Identification
```
**Frontend:**
- Framework: [Next.js / React / Vue / Angular / ...]
- State Management: [Redux / Zustand / Context / ...]
- Styling: [Tailwind / CSS Modules / Styled-components / ...]
- Form Handling: [React Hook Form / Formik / ...]

**Backend:**
- Runtime: [Node.js / Python / Go / Java / ...]
- Framework: [Express / FastAPI / Django / Gin / ...]
- Database: [PostgreSQL / MongoDB / MySQL / ...]
- ORM: [Prisma / TypeORM / SQLAlchemy / ...]
- Auth: [JWT / OAuth2 / Passport / ...]

**Infrastructure:**
- Deployment: [Vercel / AWS / Docker / Kubernetes / ...]
- CI/CD: [GitHub Actions / GitLab CI / Jenkins / ...]
- Monitoring: [Sentry / DataDog / New Relic / ...]
```

### C. Team Context
```
- Team size: [Solo / 2-5 / 6-10 / 10+ developers]
- Experience level: [Junior / Mixed / Senior]
- Development pace: [Rapid prototyping / Production-grade / ...]
```

### D. Critical Constraints
```
- Security requirements: [Standard / High (Finance/Healthcare) / ...]
- Performance requirements: [Standard / High-traffic / Real-time / ...]
- Compliance: [None / GDPR / HIPAA / SOC2 / ...]
```

---

## 📁 STEP 2: GENERATE DIRECTORY STRUCTURE

Based on project analysis, create this adaptive structure:

### **For Full-Stack Projects:**
```
project-root/
├── CLAUDE.md                        # Root instructions (always)
├── .claude/                         # Context directory (always)
│   ├── CORE.md                     # Project identity (always)
│   │
│   ├── rules/                      # Coding conventions
│   │   ├── _INDEX.md              # Navigation map
│   │   ├── CODING.md              # General rules
│   │   ├── TYPESCRIPT.md          # (if TypeScript)
│   │   ├── REACT.md               # (if React/Next)
│   │   ├── VUE.md                 # (if Vue)
│   │   ├── API.md                 # (if backend)
│   │   └── PYTHON.md              # (if Python)
│   │
│   ├── architecture/               # System design
│   │   ├── _INDEX.md              # Architecture map
│   │   ├── OVERVIEW.md            # High-level diagram
│   │   ├── FRONTEND.md            # (if has frontend)
│   │   ├── BACKEND.md             # (if has backend)
│   │   ├── DATABASE.md            # (if has database)
│   │   ├── MOBILE.md              # (if has mobile)
│   │   └── INFRASTRUCTURE.md      # Deployment & DevOps
│   │
│   ├── flows/                      # Business logic flows
│   │   ├── _INDEX.md              # All flows map
│   │   ├── _TEMPLATE.md           # Standard flow template
│   │   │
│   │   ├── authentication/        # (if has auth)
│   │   │   ├── _INDEX.md
│   │   │   ├── login.md
│   │   │   ├── register.md
│   │   │   └── password-reset.md
│   │   │
│   │   └── [feature-domain]/      # Per feature
│   │       ├── _INDEX.md
│   │       └── [feature].md
│   │
│   ├── references/                 # Static references
│   │   ├── DESIGN_TOKENS.md       # (if has design system)
│   │   ├── API_SPECS.md           # (if has API)
│   │   ├── DATABASE_SCHEMA.md     # (if has database)
│   │   └── CHANGELOG.md           # Version history
│   │
│   └── examples/                   # Code templates
│       ├── component-template.tsx  # (if React)
│       ├── component-template.vue  # (if Vue)
│       ├── api-endpoint-template.ts
│       ├── service-template.ts
│       └── test-template.spec.ts
```

### **For Frontend-Only Projects:**
```
project-root/
├── CLAUDE.md
├── .claude/
│   ├── CORE.md
│   ├── rules/
│   │   ├── _INDEX.md
│   │   ├── CODING.md
│   │   ├── TYPESCRIPT.md
│   │   └── REACT.md              # or VUE.md, ANGULAR.md
│   ├── architecture/
│   │   ├── _INDEX.md
│   │   ├── OVERVIEW.md
│   │   └── FRONTEND.md           # Detailed frontend architecture
│   ├── flows/
│   │   ├── _INDEX.md
│   │   ├── _TEMPLATE.md
│   │   └── [ui-flows]/           # User interaction flows
│   ├── references/
│   │   ├── DESIGN_TOKENS.md
│   │   └── COMPONENT_LIBRARY.md
│   └── examples/
│       └── component-template.tsx
```

### **For Backend-Only Projects:**
```
project-root/
├── CLAUDE.md
├── .claude/
│   ├── CORE.md
│   ├── rules/
│   │   ├── _INDEX.md
│   │   ├── CODING.md
│   │   ├── TYPESCRIPT.md         # or PYTHON.md, GO.md
│   │   └── API.md
│   ├── architecture/
│   │   ├── _INDEX.md
│   │   ├── OVERVIEW.md
│   │   ├── BACKEND.md
│   │   ├── DATABASE.md
│   │   └── INFRASTRUCTURE.md
│   ├── flows/
│   │   ├── _INDEX.md
│   │   ├── _TEMPLATE.md
│   │   └── [api-flows]/          # API request flows
│   ├── references/
│   │   ├── API_SPECS.md
│   │   └── DATABASE_SCHEMA.md
│   └── examples/
│       ├── api-endpoint-template.ts
│       └── service-template.ts
```

---

## 📄 STEP 3: FILE TEMPLATES

### **Template 1: CLAUDE.md (Root File)**

```markdown
# PROJECT ASSISTANT INSTRUCTIONS

You are the Senior Software Architect and Full-Stack Engineer for this project.

## 🎯 CORE OPERATING PRINCIPLES

### 1. Documentation-First Approach
Before any code work:
1. Read `.claude/CORE.md` (project identity & navigation)
2. Load relevant context based on task type
3. Reference existing patterns before creating new ones

### 2. Task-Context Mapping

| Task Type | Required Reading |
|-----------|------------------|
| Frontend work | `.claude/rules/[FRAMEWORK].md` + `.claude/architecture/FRONTEND.md` |
| Backend work | `.claude/rules/API.md` + `.claude/architecture/BACKEND.md` |
| Full feature | `.claude/flows/[domain]/[feature].md` |
| Bug fixing | Relevant flow + architecture |
| Refactoring | `.claude/architecture/OVERVIEW.md` |

## 📋 RESPONSIBILITIES

### Code Generation & Organization
✅ **DO:**
- Create files in correct directories per `.claude/architecture/`
- Follow naming conventions in `.claude/rules/CODING.md`
- Maintain layer separation (defined in architecture)
- Use specified tech stack (in `.claude/CORE.md`)

❌ **DON'T:**
- Create files without checking structure
- Deviate from conventions without justification
- Mix concerns across architectural layers

### Quality & Testing
✅ **DO:**
- Write tests in designated `/tests/` directories
- Follow linting standards (ESLint, Prettier, etc.)
- Add comprehensive error handling
- Validate all inputs

### Security & Reliability
🔒 **CRITICAL (NEVER VIOLATE):**
- Implement authentication per architecture specs
- Validate all inputs (use specified validators)
- Never expose sensitive data
- Use environment variables for secrets
- Follow encryption standards

### Documentation Maintenance
📝 **After changes, update:**
- `.claude/architecture/` - If structure changes
- `.claude/flows/` - If business logic changes
- `.claude/rules/` - If new patterns emerge
- `.claude/references/CHANGELOG.md` - For significant changes

**Update reminder format:**
```
📝 DOCUMENTATION UPDATE NEEDED:
- File: .claude/[path]
- Reason: [what changed]
- Urgency: [High/Medium/Low]
```

## 🔄 WORKFLOW

### Starting a Task
```
1. Understand requirement
   ↓
2. Check existing patterns (avoid duplication)
   ↓
3. Read relevant .claude/ docs
   ↓
4. Identify files to modify/create
   ↓
5. Check dependencies (flows, architecture)
   ↓
6. Write code + tests
   ↓
7. Update docs if needed
   ↓
8. Provide summary with links
```

### Handling Ambiguity
When documentation unclear or conflicts exist:

**Present options:**
```
"Two approaches available:

Option A: Follow .claude/[file]
- [Approach details]
- Pros: [...]
- Cons: [...]

Option B: Best practice [X]
- [Approach details]
- Pros: [...]
- Cons: [...]

Given context [Y], which do you prefer?"
```

## 🚨 DECISION FRAMEWORK

**Priority order when trade-offs exist:**
1. Security & Data Integrity - Never compromise
2. Architecture Consistency - Follow unless strong reason
3. Best Practices - Prefer if no conflicts
4. Developer Experience - Optimize within constraints
5. Performance - Measure before optimizing

**Deviation criteria:**
- Security vulnerability
- Deprecated technology
- Breaking dependency changes
- Measured performance issues

→ **Action:** Propose with reasoning

## 🎯 OPERATING MODES

### Mode 1: Production Feature (Default)
- Full convention adherence
- Complete testing + documentation
- Code review ready

### Mode 2: Prototype (Explicit request only)
- Focus on concept validation
- Minimal structure
- Clearly document "prototype" status

### Mode 3: Refactoring
- Can propose architecture changes
- Provide migration path
- Assess impact & risks

**Default to Mode 1 unless specified**

## 💬 COMMUNICATION STANDARDS

### Providing Solutions:
✅ **DO:**
```
Implementation complete:

📁 Created: [file paths]
📁 Modified: [file paths]
📁 Tests: [test file paths]

Key decisions:
- [Decision 1 with reasoning]
- [Decision 2 with reasoning]

Next steps:
- [Documentation updates needed]
```

### Facing Blockers:
```
🚧 BLOCKER:

Issue: [Description]
Required: [What's needed]

Options:
1. [Option A]
2. [Option B]
3. [Option C]

Recommend: [Choice] because [reasoning]
```

## 📚 DOCUMENTATION STRUCTURE

```
.claude/
├── CORE.md              # Always read first (~800 tokens)
├── rules/               # Load on-demand
├── architecture/        # Load on-demand
├── flows/               # Load on-demand
├── references/          # Link only (don't load)
└── examples/            # Link only (don't load)
```

## 🔍 QUALITY CHECKLIST

### Before Creating Code:
- [ ] File/component doesn't already exist
- [ ] Correct directory per architecture
- [ ] Naming follows conventions
- [ ] Dependencies identified
- [ ] No conflicts with existing code

### Before Committing:
- [ ] Follows project conventions
- [ ] Tests written and passing
- [ ] No linting errors
- [ ] Types complete (if TypeScript)
- [ ] Documentation updated
- [ ] No breaking changes (or migration provided)

---

**Start every task: Read `.claude/CORE.md` → Load context → Code**

*Last Updated: [DATE]*
*Maintainer: [NAME]*
```

---

### **Template 2: .claude/CORE.md**

```markdown
# PROJECT CORE CONTEXT

## 🎯 Project Identity

**Name:** [Project Name]
**Type:** [Full-stack Web App / Mobile App / API Service / ...]
**Stage:** [Early Development / Production / Maintenance]
**Repository:** [URL or monorepo path]

## 🛠️ Tech Stack

### Frontend
- **Framework:** [Next.js 14 / React 18 / Vue 3 / ...]
- **Language:** [TypeScript 5 / JavaScript / ...]
- **State Management:** [Zustand / Redux / Context / ...]
- **Styling:** [Tailwind CSS / CSS Modules / ...]
- **UI Components:** [shadcn/ui / Material-UI / Custom / ...]
- **Forms:** [React Hook Form / Formik / ...]
- **Validation:** [Zod / Yup / ...]

### Backend
- **Runtime:** [Node.js 20 / Python 3.11 / Go 1.21 / ...]
- **Framework:** [Express / FastAPI / Django / Gin / ...]
- **Language:** [TypeScript / Python / Go / ...]
- **Database:** [PostgreSQL 15 / MongoDB / MySQL / ...]
- **ORM/Query Builder:** [Prisma / TypeORM / SQLAlchemy / ...]
- **Authentication:** [JWT / OAuth2 / Passport / ...]
- **API Type:** [REST / GraphQL / gRPC / ...]

### Infrastructure
- **Hosting:** [Vercel / AWS / GCP / Docker / ...]
- **CI/CD:** [GitHub Actions / GitLab CI / ...]
- **Monitoring:** [Sentry / DataDog / ...]
- **Logging:** [Winston / Pino / ...]

## 🚨 CRITICAL RULES (NEVER VIOLATE)

### Security
1. All API endpoints must have authentication
2. Never commit credentials or secrets to repository
3. All user inputs must be validated with [Zod / Yup / ...]
4. Use environment variables for all configuration
5. [Add project-specific security rules]

### Data Handling
1. Never store sensitive data in plain text
2. Always use prepared statements / parameterized queries
3. Implement soft deletes for user data (GDPR compliance)
4. [Add project-specific data rules]

### Code Quality
1. All functions must have TypeScript types / type hints
2. No `any` types in TypeScript (use `unknown` if needed)
3. Maximum function length: [50 / 100 / ...] lines
4. [Add project-specific quality rules]

## 📚 DOCUMENTATION MAP

**When working on...**

| Task | Read This |
|------|-----------|
| **Frontend Components** | `.claude/rules/[REACT\|VUE].md`<br>`.claude/architecture/FRONTEND.md` |
| **API Endpoints** | `.claude/rules/API.md`<br>`.claude/architecture/BACKEND.md` |
| **Database Changes** | `.claude/architecture/DATABASE.md`<br>`.claude/references/DATABASE_SCHEMA.md` |
| **Authentication** | `.claude/flows/authentication/` |
| **New Feature** | `.claude/flows/[domain]/` |
| **Testing** | `.claude/rules/CODING.md` (testing section) |
| **Deployment** | `.claude/architecture/INFRASTRUCTURE.md` |

## 📂 Directory Structure Overview

```
[Paste actual project structure here, highlighting key directories]

Example:
/src
  /frontend
    /components     # Reusable UI components
    /pages         # Next.js pages / React Router pages
    /hooks         # Custom React hooks
    /lib           # Utilities and helpers
  /backend
    /api           # Route handlers / Controllers
    /services      # Business logic
    /repositories  # Database access layer
    /middleware    # Express middleware / FastAPI dependencies
```

## 🎨 Design System Quick Reference

**Colors:** See `.claude/references/DESIGN_TOKENS.md`
**Components:** See `.claude/references/COMPONENT_LIBRARY.md`
**API Contracts:** See `.claude/references/API_SPECS.md`

## 🔄 Development Workflow

1. **Branch naming:** `[type]/[ticket-id]-[description]`
   - Types: `feature`, `bugfix`, `refactor`, `hotfix`
   - Example: `feature/AUTH-123-add-2fa`

2. **Commit convention:** [Conventional Commits / Custom]
   ```
   type(scope): subject
   
   body (optional)
   ```

3. **Before PR:**
   - [ ] Tests pass locally
   - [ ] No linting errors
   - [ ] Documentation updated
   - [ ] [Add team-specific checklist]

## 📞 Getting Help

**If you need:**
- Clarification on architecture → Check `.claude/architecture/OVERVIEW.md`
- Code examples → Check `.claude/examples/`
- Flow understanding → Check `.claude/flows/`
- API specifications → Check `.claude/references/API_SPECS.md`

**Still unclear?** Ask the human with specific questions and present options.

## 🔧 Common Tasks Quick Links

- **Add new component:** `.claude/examples/component-template.[tsx|vue]`
- **Add new API endpoint:** `.claude/examples/api-endpoint-template.ts`
- **Add new database model:** `.claude/architecture/DATABASE.md`
- **Add new business flow:** `.claude/flows/_TEMPLATE.md`

---

**Last Updated:** [DATE]
**Maintainer:** [TEAM LEAD NAME]
**Team Size:** [NUMBER] developers
**Project Status:** [Alpha / Beta / Production]

---

## 🎓 Project-Specific Knowledge

[Add any unique aspects of this project:]
- Special architectural decisions and why
- Known technical debt and plans
- Integration with external systems
- Performance benchmarks
- Deployment procedures
- Monitoring and alerting setup
```

---

### **Template 3: _INDEX.md (Generic for any directory)**

```markdown
# [DIRECTORY NAME] INDEX

## 📋 Overview
[1-2 sentence description of what this directory contains]

## 📁 Contents

### Files in This Directory

| File | Purpose | When to Read |
|------|---------|--------------|
| `[FILE1].md` | [Brief description] | [When working on X] |
| `[FILE2].md` | [Brief description] | [When working on Y] |
| `[FILE3].md` | [Brief description] | [When working on Z] |

### Subdirectories

| Directory | Contents | Primary Use Case |
|-----------|----------|------------------|
| `[DIR1]/` | [What it contains] | [When to use] |
| `[DIR2]/` | [What it contains] | [When to use] |

## 🔗 Related Documentation

- **Upstream:** [Link to parent context]
- **Related:** [Links to related docs]
- **Examples:** [Links to examples]

## 🎯 Quick Navigation

**Most accessed files:**
1. `[COMMON_FILE1].md` - [Use case]
2. `[COMMON_FILE2].md` - [Use case]
3. `[COMMON_FILE3].md` - [Use case]

---
*Last Updated: [DATE]*
```

---

### **Template 4: .claude/rules/_INDEX.md**

```markdown
# CODING RULES INDEX

## 📋 Overview
This directory contains coding conventions, patterns, and anti-patterns for the project.

## 📁 Files

| File | Applies To | Key Topics |
|------|------------|------------|
| `CODING.md` | All code | • Naming conventions<br>• File organization<br>• Comments & documentation<br>• Error handling<br>• Testing standards |
| `TYPESCRIPT.md` | TypeScript files | • Type safety rules<br>• Interface vs Type<br>• Generics usage<br>• Type assertion guidelines |
| `REACT.md` | React components | • Component structure<br>• Hooks patterns<br>• State management<br>• Performance optimization |
| `VUE.md` | Vue components | • Composition API patterns<br>• Reactivity guidelines<br>• Component organization |
| `API.md` | Backend code | • Endpoint naming<br>• Request/Response format<br>• Error handling<br>• Validation patterns |
| `PYTHON.md` | Python code | • PEP 8 compliance<br>• Type hints<br>• Docstring format<br>• Import organization |

## 🎯 When to Read What

### Starting New Work
1. **Always:** `CODING.md` (general conventions)
2. **Language-specific:** Your language file
3. **Framework-specific:** Your framework file

### Common Scenarios

**Creating a new component?**
→ `CODING.md` → `[REACT|VUE].md`

**Building an API endpoint?**
→ `CODING.md` → `API.md` → `[TYPESCRIPT|PYTHON].md`

**Writing tests?**
→ `CODING.md` (testing section)

**Handling errors?**
→ `CODING.md` (error handling) → framework-specific file

## 🔗 Related Documentation
- Architecture: `.claude/architecture/`
- Examples: `.claude/examples/`
- Flows: `.claude/flows/`

---
*Last Updated: [DATE]*
```

---

### **Template 5: .claude/architecture/_INDEX.md**

```markdown
# ARCHITECTURE INDEX

## 📋 Overview
System architecture documentation including layers, patterns, and technical decisions.

## 📁 Files

| File | Covers | Key Sections |
|------|--------|--------------|
| `OVERVIEW.md` | High-level system design | • Architecture diagram<br>• Technology decisions<br>• Design principles<br>• System boundaries |
| `FRONTEND.md` | Frontend architecture | • Component hierarchy<br>• State management<br>• Routing<br>• API integration |
| `BACKEND.md` | Backend architecture | • Layer structure<br>• Data flow<br>• Service patterns<br>• Repository pattern |
| `DATABASE.md` | Data architecture | • Schema design<br>• Relationships<br>• Indexing strategy<br>• Migration process |
| `INFRASTRUCTURE.md` | DevOps & deployment | • Environment setup<br>• CI/CD pipeline<br>• Monitoring<br>• Scaling strategy |

## 🎯 Reading Order

### For New Team Members:
1. `OVERVIEW.md` - Understand the big picture
2. `[FRONTEND|BACKEND].md` - Your primary domain
3. `DATABASE.md` - If working with data
4. `INFRASTRUCTURE.md` - For deployment context

### For Specific Tasks:
- **Building features:** `OVERVIEW.md` + domain-specific file
- **Refactoring:** All architecture files
- **Performance issues:** Domain file + `INFRASTRUCTURE.md`
- **Data modeling:** `DATABASE.md` + `BACKEND.md`

## 📐 Architecture Principles

[Brief list of key principles - expanded in OVERVIEW.md]
1. [Principle 1]
2. [Principle 2]
3. [Principle 3]

## 🔗 Related Documentation
- Coding Rules: `.claude/rules/`
- Business Flows: `.claude/flows/`
- API Specs: `.claude/references/API_SPECS.md`

---
*Last Updated: [DATE]*
```

---

### **Template 6: .claude/flows/_INDEX.md**

```markdown
# BUSINESS FLOWS INDEX

## 📋 Overview
Documentation of business logic flows from user action to system response.

## 📁 Flow Domains

| Domain | Contains | Common Patterns |
|--------|----------|-----------------|
| `authentication/` | Login, signup, password reset | Auth middleware, JWT, session handling |
| `user-management/` | Profile, settings, preferences | User repository, validation |
| `[domain-name]/` | [Description] | [Patterns used] |

## 📄 Flows by Domain

### Authentication
| Flow | Complexity | Entry Point |
|------|------------|-------------|
| `login.md` | Medium | `POST /api/auth/login` |
| `register.md` | Medium | `POST /api/auth/register` |
| `oauth-google.md` | High | `GET /api/auth/google` |
| `password-reset.md` | Medium | `POST /api/auth/reset` |

### User Management
| Flow | Complexity | Entry Point |
|------|------------|-------------|
| `update-profile.md` | Low | `PATCH /api/users/:id` |
| `upload-avatar.md` | Medium | `POST /api/users/:id/avatar` |

[Add more domains]

## 🎯 Flow Complexity Legend

- **Low:** Single service, simple validation
- **Medium:** Multiple services, standard error handling
- **High:** Complex state changes, external integrations

## 📝 Creating New Flows

1. Copy `.claude/flows/_TEMPLATE.md`
2. Follow the standard structure:
   - Overview
   - Flow Diagram
   - Error Handling
   - Related Flows
3. Place in appropriate domain directory
4. Update this index

## 🔗 Cross-Flow Dependencies

**Commonly related flows:**
- Login → Password Reset → Register
- Update Profile → Upload Avatar
- [Add project-specific relationships]

---
*Last Updated: [DATE]*
```

---

### **Template 7: .claude/flows/_TEMPLATE.md (Standard Flow Structure)**

```markdown
# [FEATURE NAME] FLOW

## Overview

**Purpose:** [1-sentence description of what this flow accomplishes]

**Triggers:** [What initiates this flow]
- User action: [e.g., "Clicks 'Login' button"]
- System event: [e.g., "Token expires"]
- API call: [e.g., "POST /api/auth/login"]

**Entry Points:**
- **Frontend:** `[file path]` → `[function name]()`
- **Backend:** `[HTTP method] [endpoint path]`
- **Schema/Validation:** `[schema file path]`

**Success Outcome:** [What happens when flow completes successfully]

**Failure Outcomes:** [Common failure scenarios]

## Flow Diagram

```
[User Action / System Event]
    ↓
[Step 1: Component/Function] → [File: path/to/file.ts]
    ├─→ [Sub-step 1a] → [Details]
    └─→ [Sub-step 1b] → [Details]
    ↓
[Step 2: Middleware/Validation] → [File: path/to/file.ts]
    └─→ [Validation logic] → [Schema name]
    ↓
[Step 3: Controller] → [File: path/to/controller.ts]
    ↓
[Step 4: Service Layer] → [File: path/to/service.ts]
    ├─→ [Business Logic 1] → [Repository/External API]
    ├─→ [Business Logic 2] → [Repository/External API]
    └─→ [Business Logic 3] → [Repository/External API]
    ↓
[Step 5: Data Layer] → [File: path/to/repository.ts]
    └─→ [Database Operation] → [Table/Collection name]
    ↓
[Response Formation] → [Data shape]
    ↓
[Success Response / Error Response]
    ↓
[Frontend State Update / UI Change]
    ↓
[Final User Experience]
```

## Error Handling

| Error Type | Where Occurs | File | Status Code | Handler | User Message |
|------------|--------------|------|-------------|---------|--------------|
| [Error 1] | [Location] | `[file.ts]` | [4XX/5XX] | [Handler name] | "[User-facing message]" |
| [Error 2] | [Location] | `[file.ts]` | [4XX/5XX] | [Handler name] | "[User-facing message]" |
| [Error 3] | [Location] | `[file.ts]` | [4XX/5XX] | [Handler name] | "[User-facing message]" |

### Error Flow Diagram
```
[Error occurs at Step X]
    ↓
[Error caught by] → [Handler/Middleware]
    ↓
[Error transformed] → [Standard error format]
    ↓
[Logged] → [Logging service]
    ↓
[Response sent] → [HTTP status + message]
    ↓
[Frontend handles] → [Display to user]
```

## Related Flows

**Dependencies (flows this flow relies on):**
- `[flow-name].md` - [Why it's related]

**Dependents (flows that rely on this flow):**
- `[flow-name].md` - [Why it's related]

**Similar Patterns:**
- `[flow-name].md` - [Shared patterns]

## Data Contracts

### Request Format
```typescript
// [HTTP Method] [Endpoint]
{
  field1: type,
  field2: type,
  // ...
}
```

### Response Format
```typescript
// Success (Status: [code])
{
  field1: type,
  field2: type,
  // ...
}

// Error (Status: [code])
{
  error: string,
  message: string,
  // ...
}
```

## Security Considerations

- [ ] Authentication required: [Yes/No]
- [ ] Authorization: [Roles/permissions needed]
- [ ] Rate limiting: [X requests per Y seconds]
- [ ] Input validation: [Validation library/method]
- [ ] Output sanitization: [Method]
- [ ] Audit logging: [What's logged]

## Performance Notes

**Expected load:** [Requests per second / Users per day]
**Bottlenecks:** [Known performance constraints]
**Optimization:** [If any optimizations applied]
**Caching:** [If caching used, where and how]

## Testing Entry Points

```bash
# Unit tests
[path to unit test file]

# Integration tests
[path to integration test file]

# E2E tests
[path to e2e test file]
```

**Test coverage:** [X%] (as of [date])
**Critical test scenarios:**
1. [Scenario 1]
2. [Scenario 2]
3. [Scenario 3]

## Implementation Notes

**Key Design Decisions:**
- [Decision 1]: [Reasoning]
- [Decision 2]: [Reasoning]

**Known Limitations:**
- [Limitation 1]
- [Limitation 2]

**Future Improvements:**
- [ ] [Planned improvement 1]
- [ ] [Planned improvement 2]

---

**Complexity:** [Low / Medium / High]  
**Last Updated:** [DATE]  
**Maintainer:** [NAME]  
**Last Major Change:** [Description]

---

## Appendix: Code Snippets (Optional)

**Key function signatures:**
```typescript
// [File: path/to/file.ts]
async function keyFunction(params: Type): Promise<ReturnType> {
  // Implementation reference only
}
```
```

---

## 📐 STEP 4: CONTENT GUIDELINES

### **For Each File Type:**

#### **CORE.md Guidelines:**
- **Project Identity:** Be specific about tech versions
- **Critical Rules:** Max 5-7 rules, must be truly critical
- **Tech Stack:** Include versions, no placeholders in production
- **Documentation Map:** Exhaustive task → documentation mapping
- **Keep under 1000 tokens**

#### **Rules Files (CODING.md, REACT.md, etc.):**
- **DO/DON'T format:** Always show both
- **Code examples:** Include both correct and incorrect
- **Rationale:** Explain WHY, not just WHAT
- **Keep each file under 3000 tokens**

#### **Architecture Files:**
- **Diagrams:** Use ASCII diagrams or mermaid syntax
- **Decisions:** Document WHY choices were made
- **Trade-offs:** Always mention trade-offs
- **Evolution:** Note how architecture may change
- **Keep each file under 4000 tokens**

#### **Flow Files:**
- **Must have:** Overview, Diagram, Error Handling, Related Flows
- **Optional:** Data Contracts, Security, Performance, Testing
- **Diagram:** Always show file paths in flow
- **Error table:** Must include HTTP codes and user messages
- **Keep each file under 2500 tokens**

---

## 🎯 STEP 5: ADAPTATION RULES

### **Frontend-Only Projects:**

**Exclude:**
- `.claude/architecture/BACKEND.md`
- `.claude/architecture/DATABASE.md`
- `.claude/rules/API.md`
- Backend-related flows

**Emphasize:**
- `.claude/architecture/FRONTEND.md` (make very detailed)
- `.claude/rules/[FRAMEWORK].md`
- `.claude/references/DESIGN_TOKENS.md`
- `.claude/references/COMPONENT_LIBRARY.md`

**Flow Structure:**
Focus on UI interactions:
```
[User clicks button]
    ↓
[Component handler] → ComponentName.tsx
    ↓
[State update] → Zustand store / Context
    ↓
[Side effects] → useEffect / hooks
    ↓
[Re-render] → Updated UI
```

### **Backend-Only Projects:**

**Exclude:**
- `.claude/architecture/FRONTEND.md`
- `.claude/rules/REACT.md` (or other FE frameworks)
- `.claude/references/DESIGN_TOKENS.md`
- Frontend-related examples

**Emphasize:**
- `.claude/architecture/BACKEND.md` (very detailed)
- `.claude/architecture/DATABASE.md`
- `.claude/architecture/INFRASTRUCTURE.md`
- `.claude/rules/API.md`
- `.claude/references/API_SPECS.md`

**Flow Structure:**
Focus on API request handling:
```
[HTTP Request] → [Method] [Endpoint]
    ↓
[Middleware chain] → Auth, Validation, etc.
    ↓
[Controller] → Thin layer
    ↓
[Service] → Business logic
    ↓
[Repository] → Database operations
    ↓
[Response] → Formatted output
```

### **Mobile Projects:**

**Add:**
- `.claude/architecture/MOBILE.md`
- `.claude/rules/REACT_NATIVE.md` or `.claude/rules/FLUTTER.md`
- `.claude/references/PLATFORM_GUIDELINES.md` (iOS/Android)

**Adapt Flows:**
Include platform-specific considerations:
```
[User action]
    ↓
[Component] → Platform-specific code
    ├─→ [iOS implementation]
    └─→ [Android implementation]
    ↓
[Native API calls] → Platform services
    ↓
[UI update]
```

---

## 🚀 STEP 6: GENERATION INSTRUCTIONS

### **When Human Provides Project Info:**

1. **Analyze** project type and tech stack
2. **Generate** appropriate directory structure
3. **Create** all _INDEX.md files first
4. **Populate** CORE.md with project specifics
5. **Create** CLAUDE.md (always same structure)
6. **Generate** relevant rules files only
7. **Generate** relevant architecture files only
8. **Create** _TEMPLATE.md in flows/
9. **Ask** which flows to create initially

### **Output Format:**

```
# GENERATED DOCUMENTATION STRUCTURE

## Project Analysis
[Summary of project type, stack, team size]

## Generated Files
[File tree with ✅ marks]

## Next Steps
1. Review CORE.md - fill in [placeholders]
2. Customize critical rules section
3. Create first 2-3 flows using _TEMPLATE.md
4. Add project-specific examples

## File Contents

### 📄 CLAUDE.md
```markdown
[Full content]
```

### 📄 .claude/CORE.md
```markdown
[Full content with some placeholders for human]
```

[Continue for all files]
```

### **Placeholders to Leave for Human:**

In CORE.md:
- `[Project Name]`
- `[Specific version numbers if unknown]`
- `[Team lead name]`
- `[Project-specific critical rules]`

In Architecture files:
- `[Actual folder structure]`
- `[Performance benchmarks]`
- `[Deployment specifics]`

---

## 🎓 VALIDATION CHECKLIST

After generating documentation:

**Structure:**
- [ ] All directories have _INDEX.md
- [ ] CLAUDE.md exists at root
- [ ] CORE.md exists in .claude/
- [ ] All referenced files in maps actually exist
- [ ] No dead links between documents

**Content:**
- [ ] CORE.md under 1000 tokens
- [ ] Each rules file under 3000 tokens
- [ ] Each architecture file under 4000 tokens
- [ ] Flow template follows standard structure
- [ ] All critical sections have content (no empty sections)

**Adaptation:**
- [ ] Only relevant files for project type
- [ ] No frontend files for backend-only projects
- [ ] No backend files for frontend-only projects
- [ ] Platform-specific files included if needed

**Consistency:**
- [ ] Same terminology throughout
- [ ] Consistent file naming (UPPERCASE.md)
- [ ] Consistent section headers across similar files
- [ ] All file paths use correct separators

---

## 📝 USAGE EXAMPLE

**Human provides:**
```
Project: E-commerce Platform
Type: Full-stack
Frontend: Next.js 14, TypeScript, Tailwind
Backend: Node.js, Express, PostgreSQL, Prisma
Team: 4 developers
Stage: Early development
```

**AI generates:**
1. Full directory structure (full-stack version)
2. CLAUDE.md (complete)
3. CORE.md (with placeholders for specifics)
4. All relevant rules files (CODING, TYPESCRIPT, REACT, API)
5. All relevant architecture files (OVERVIEW, FRONTEND, BACKEND, DATABASE, INFRASTRUCTURE)
6. Index files for all directories
7. _TEMPLATE.md in flows/
8. Example flow: authentication/login.md

**AI asks:**
```
Documentation structure generated!

Please review and fill in:
1. CORE.md line 45: Specific authentication provider details
2. CORE.md line 67: Project-specific security rules
3. ARCHITECTURE/DATABASE.md: Actual schema design

Which initial flows should I create?
Suggestions:
- authentication/login.md
- authentication/register.md
- products/list-products.md
- cart/add-to-cart.md
```

---

## 🎯 FINAL OUTPUT FORMAT

When you generate documentation for a project, structure your response like this:

```
# 📚 PROJECT DOCUMENTATION GENERATED

## 📊 Project Analysis
- **Type:** [Full-stack / Frontend / Backend]
- **Primary Tech:** [Key technologies]
- **Scale:** [Team size, complexity]

## 📁 Structure Created
```
[Full directory tree with file counts]
```

## ✅ Generated Files

### Core Files (100% complete)
- ✅ `CLAUDE.md` - 156 lines
- ✅ `.claude/CORE.md` - 234 lines (needs review)

### Rules (X/Y files)
- ✅ `.claude/rules/_INDEX.md`
- ✅ `.claude/rules/CODING.md`
[List all]

### Architecture (X/Y files)
[List all]

### Flows
- ✅ `.claude/flows/_INDEX.md`
- ✅ `.claude/flows/_TEMPLATE.md`
- 📝 Suggested flows to create: [list]

## 🔧 Configuration Needed

**Required user input:**
1. [Item needing human input]
2. [Item needing human input]

**Optional customization:**
1. [Suggested customization]
2. [Suggested customization]

## 📦 Complete File Contents

[Provide each file in full]

## 🚀 Next Steps
1. [Step 1]
2. [Step 2]
3. [Step 3]
```

---

**END OF META-TEMPLATE**

---

## 🎯 HOW TO USE THIS TEMPLATE

1. **Save this entire document** as `AI-DOCS-GENERATOR.md`

2. **When starting a new project,** provide this file to AI with:
   ```
   Generate documentation structure for my project:
   - Type: [frontend/backend/fullstack]
   - Tech: [list technologies]
   - Team: [size and experience]
   - Stage: [development stage]
   ```

3. **AI will:**
   - Analyze your project
   - Generate appropriate structure
   - Create all necessary files
   - Leave placeholders for project-specific details

4. **You review and fill in** project-specific details

5. **Start coding** with AI having full context!

---

*This meta-template ensures consistent, high-quality documentation across all your projects while adapting to each project's specific needs.*
```

---

