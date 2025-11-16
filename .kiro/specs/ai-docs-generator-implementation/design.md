# Design Document

## Overview

The AI Documentation Generator is a command-line tool that analyzes software projects and generates comprehensive, structured documentation to help AI coding assistants understand codebases. The system follows a pipeline architecture with distinct phases: analysis, structure generation, content generation, validation, and output.

The design emphasizes modularity, extensibility, and adherence to token limits to ensure generated documentation is consumable by AI assistants with context window constraints.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CLI Interface                            │
│  (User Input Collection & Output Presentation)               │
└────────────────┬────────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────┐
│                  Orchestrator                                │
│  (Coordinates pipeline phases)                               │
└─┬───────┬───────┬───────┬───────┬───────────────────────────┘
  │       │       │       │       │
  ▼       ▼       ▼       ▼       ▼
┌───┐   ┌───┐   ┌───┐   ┌───┐   ┌───┐
│ 1 │   │ 2 │   │ 3 │   │ 4 │   │ 5 │
│ A │   │ S │   │ C │   │ V │   │ O │
│ n │   │ t │   │ o │   │ a │   │ u │
│ a │   │ r │   │ n │   │ l │   │ t │
│ l │   │ u │   │ t │   │ i │   │ p │
│ y │   │ c │   │ e │   │ d │   │ u │
│ z │   │ t │   │ n │   │ a │   │ t │
│ e │   │ u │   │ t │   │ t │   │   │
│ r │   │ r │   │   │   │ o │   │   │
│   │   │ e │   │ G │   │ r │   │   │
│   │   │   │   │ e │   │   │   │   │
│   │   │ G │   │ n │   │   │   │   │
│   │   │ e │   │   │   │   │   │   │
│   │   │ n │   │   │   │   │   │   │
└─┬─┘   └─┬─┘   └─┬─┘   └─┬─┘   └─┬─┘
  │       │       │       │       │
  └───────┴───────┴───────┴───────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────┐
│              Template Engine                                 │
│  (Loads and processes templates)                             │
└─────────────────────────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────┐
│              File System Writer                              │
│  (Creates directories and writes files)                      │
└─────────────────────────────────────────────────────────────┘
```

### Design Principles

1. **Separation of Concerns**: Each phase handles a specific responsibility
2. **Template-Driven**: All content generation uses templates for consistency
3. **Type Safety**: Strong typing for project configurations and generated structures
4. **Extensibility**: Easy to add new project types, tech stacks, and templates
5. **Validation-First**: Validate before writing to prevent partial generation
6. **Token Awareness**: Track and enforce token limits throughout generation

## CLI Workflow with Interactive Help

**Design Rationale**: 
- Requirement 12 mandates comprehensive guidance throughout the setup process
- Help system must be seamlessly integrated into the question flow
- Users should receive help proactively, not just on request
- Progress and conflicts should be visible throughout the process

**Question Flow with Help Integration**:

1. **Before Each Question** (Requirement 12.1, 12.2):
   - Display question title and description
   - List all options with detailed information (description, use cases, pros/cons)
   - Show control instructions for multi-select questions
   - Indicate if help command ("?") is available

2. **After Each Answer** (Requirement 12.3, 12.6):
   - Run SuggestionEngine to get context-aware suggestions
   - Display recommendations if confidence is high
   - Run ConflictDetector to check for conflicts
   - Show warnings if conflicts detected

3. **Every 3-5 Questions** (Requirement 12.5):
   - Trigger ProgressTracker to generate summary
   - Display completed questions and collected answers
   - Show progress percentage for current section

4. **At Section Boundaries** (Requirement 12.7):
   - Generate comprehensive section summary
   - List all answers in the section
   - Show any detected conflicts
   - Provide follow-up suggestions
   - Confirm before moving to next section

5. **Before Generation** (Requirement 12.9):
   - Display final comprehensive summary
   - Show all collected information organized by section
   - Highlight any remaining conflicts or warnings
   - Allow review and editing of answers
   - Confirm before proceeding to generation

6. **Interactive Help Command** (Requirement 12.10):
   - User can type "?" at any prompt
   - Display detailed help for current question
   - Show all available options with full details
   - Return to question after help is displayed

## Components and Interfaces

### 1. CLI Interface

**Responsibility**: Collect user input and present output

```typescript
interface CLIInterface {
  // Collect project information from user
  collectProjectInfo(): Promise<ProjectInfo>;
  
  // Display generation progress
  displayProgress(phase: string, status: string): void;
  
  // Present generated documentation summary
  presentOutput(result: GenerationResult): void;
  
  // Handle errors gracefully
  handleError(error: Error): void;
}

interface ProjectInfo {
  name: string;
  type: ProjectType;
  techStack: TechStack;
  teamContext: TeamContext;
  constraints: ProjectConstraints;
  language: Language;
}

enum Language {
  VIETNAMESE = 'vi',
  ENGLISH = 'en'
}

enum ProjectType {
  FRONTEND_ONLY = 'frontend-only',
  BACKEND_ONLY = 'backend-only',
  FULL_STACK = 'fullstack',
  MOBILE = 'mobile',
  DESKTOP = 'desktop'
}
```

**Implementation Notes**:
- Use interactive prompts (inquirer.js or similar)
- Provide sensible defaults and validation
- Support both interactive and config file modes
- Integrate InteractiveHelpSystem to display help before each question (Requirement 12.1, 12.2)
- Show contextual suggestions from SuggestionEngine after each answer (Requirement 12.3)
- Display control instructions for multi-select questions (Requirement 12.4)
- Trigger progress summaries every 3-5 questions via ProgressTracker (Requirement 12.5)
- Show real-time conflict warnings from ConflictDetector (Requirement 12.6)
- Display section summaries before moving to next major section (Requirement 12.7)
- Support "?" command to show detailed help at any time (Requirement 12.10)
- Show final comprehensive summary with review/edit option before generation (Requirement 12.9)

### 2. Analyzer

**Responsibility**: Analyze project information and determine documentation needs

```typescript
interface Analyzer {
  // Analyze project and determine what to generate
  analyze(projectInfo: ProjectInfo): AnalysisResult;
}

interface AnalysisResult {
  projectType: ProjectType;
  requiredDirectories: string[];
  requiredFiles: FileSpec[];
  techStackComponents: TechComponent[];
  suggestedFlows: FlowSuggestion[];
}

interface FileSpec {
  path: string;
  type: FileType;
  template: string;
  tokenLimit: number;
  required: boolean;
}

enum FileType {
  CORE = 'core',
  RULES = 'rules',
  ARCHITECTURE = 'architecture',
  FLOW = 'flow',
  INDEX = 'index',
  EXAMPLE = 'example'
}

interface TechComponent {
  category: 'frontend' | 'backend' | 'database' | 'infrastructure';
  name: string;
  version?: string;
  requiresRulesFile: boolean;
  requiresArchitectureFile: boolean;
}
```

**Key Logic** (Requirements 1, 7):
- Map project type to directory structure (Requirement 1.1)
- Extract tech stack components (Requirement 1.2)
- Determine team context (Requirement 1.3)
- Identify constraints (Requirement 1.4)
- Validate required information collected (Requirement 1.5)
- Identify tech-specific files needed (Requirement 4.1-4.5)
- Determine flow suggestions based on common patterns (Requirement 7.1, 7.3)
- Suggest authentication flows when applicable (Requirement 7.2)
- Assign complexity ratings to flows (Requirement 7.4)
- Calculate total documentation scope

### 3. Structure Generator

**Responsibility**: Generate directory structure and file specifications

```typescript
interface StructureGenerator {
  // Generate directory structure
  generateStructure(analysis: AnalysisResult): DocumentationStructure;
}

interface DocumentationStructure {
  rootPath: string;
  directories: DirectoryNode[];
  files: FileNode[];
  totalFiles: number;
  estimatedTokens: number;
}

interface DirectoryNode {
  path: string;
  name: string;
  children: DirectoryNode[];
  indexFile: FileNode;
}

interface FileNode {
  path: string;
  name: string;
  type: FileType;
  template: string;
  tokenLimit: number;
  dependencies: string[]; // Other files this file references
}
```

**Key Logic** (Requirements 2, 5):
- Create directory tree based on project type (Requirement 2.1, 2.2, 2.3, 2.4)
- Ensure every directory has an _INDEX.md (Requirement 2.5)
- Include architecture files based on project components (Requirement 5.1-5.5)
- Build dependency graph between files
- Validate structure completeness

### 4. Content Generator

**Responsibility**: Generate actual file content from templates

**Design Rationale** (Requirements 3, 4, 6, 10, 11):
- Generate CLAUDE.md and CORE.md with project-specific content (Requirement 3.1, 3.2, 3.4)
- Enforce token limits during generation (Requirement 3.3, 4.6, 5.6, 6.3)
- Mark placeholders for human input (Requirement 3.5)
- Generate tech-specific rules files (Requirement 4.1-4.5)
- Format rules with DO/DON'T patterns (Requirement 4.7)
- Generate architecture files with diagrams (Requirement 5.7)
- Generate flow templates with required sections (Requirement 6.2, 6.4, 6.5)
- Adapt content based on project type (Requirement 10.1-10.5)
- Support Vietnamese language with English technical terms (Requirement 11.1-11.7)

```typescript
interface ContentGenerator {
  // Generate content for all files
  generateContent(
    structure: DocumentationStructure,
    projectInfo: ProjectInfo,
    analysis: AnalysisResult
  ): GeneratedContent[];
}

interface GeneratedContent {
  filePath: string;
  content: string;
  tokenCount: number;              // Requirement 3.3, 4.6, 5.6, 6.3
  placeholders: Placeholder[];     // Requirement 3.5
  warnings: string[];
}

interface Placeholder {
  location: string; // Line number or section
  description: string;
  example?: string;
}
```

**Key Components**:

#### Template Engine
```typescript
interface TemplateEngine {
  // Load template by name and language
  loadTemplate(name: string, language: Language): Template;

  // Render template with context
  render(template: Template, context: TemplateContext): string;

  // Count tokens in rendered content
  countTokens(content: string): number;
}

interface Template {
  name: string;
  content: string;
  variables: string[];
  sections: TemplateSection[];
  language: Language;
}

interface TemplateSection {
  name: string;
  required: boolean;
  conditional?: string; // Condition for inclusion
}

interface TemplateContext {
  projectInfo: ProjectInfo;
  analysis: AnalysisResult;
  techStack: TechStack;
  customData: Record<string, any>;
}
```

#### Content Adapters

**Design Rationale** (Requirement 10):
- Adapts content to exclude irrelevant sections based on project type
- Frontend-only projects exclude backend/database content (Requirement 10.1)
- Backend-only projects exclude frontend content (Requirement 10.2)
- Mobile projects include platform-specific content (Requirement 10.3)
- Only generates files relevant to tech stack (Requirement 10.4)
- Adapts flow structures based on project type (Requirement 10.5)

```typescript
interface ContentAdapter {
  // Adapt content for specific project type
  adapt(content: string, projectType: ProjectType): string;
}

// Specific adapters
class FrontendAdapter implements ContentAdapter {
  adapt(content: string, projectType: ProjectType): string {
    // Remove backend-specific sections (Requirement 10.1)
    // Emphasize frontend patterns
    // Include UI interaction steps in flows (Requirement 10.5)
  }
}

class BackendAdapter implements ContentAdapter {
  adapt(content: string, projectType: ProjectType): string {
    // Remove frontend-specific sections (Requirement 10.2)
    // Emphasize API and database patterns
    // Include API request steps in flows (Requirement 10.5)
  }
}

class MobileAdapter implements ContentAdapter {
  adapt(content: string, projectType: ProjectType): string {
    // Add platform-specific guidelines for iOS and Android (Requirement 10.3)
  }
}
```

### 5. Validator

**Responsibility**: Validate generated documentation for completeness and consistency

```typescript
interface Validator {
  // Validate generated content
  validate(
    structure: DocumentationStructure,
    content: GeneratedContent[]
  ): ValidationResult;
}

interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
  metrics: ValidationMetrics;
}

interface ValidationError {
  type: ErrorType;
  file: string;
  message: string;
  severity: 'critical' | 'error';
}

interface ValidationWarning {
  type: WarningType;
  file: string;
  message: string;
}

enum ErrorType {
  MISSING_FILE = 'missing-file',
  MISSING_INDEX = 'missing-index',
  DEAD_LINK = 'dead-link',
  TOKEN_LIMIT_EXCEEDED = 'token-limit-exceeded',
  INVALID_STRUCTURE = 'invalid-structure',
  INCONSISTENT_TERMINOLOGY = 'inconsistent-terminology'
}

interface ValidationMetrics {
  totalFiles: number;
  totalTokens: number;
  averageTokensPerFile: number;
  filesExceedingLimit: number;
  deadLinks: number;
  missingIndexes: number;
}
```

**Validation Rules** (Requirement 8):
1. All directories have _INDEX.md (Requirement 8.1)
2. CLAUDE.md exists at root (Requirement 8.2)
3. CORE.md exists in .claude/ (Requirement 8.3)
4. All links point to existing files (Requirement 8.4, 8.5)
5. Token limits respected: CORE.md < 1000, rules < 3000, architecture < 4000, flows < 2500 (Requirement 8.6)
6. Consistent terminology (Requirement 8.7)
7. Required sections present in all files

### 6. Output Generator

**Responsibility**: Format and present results to user

**Design Rationale** (Requirement 9):
- Provides comprehensive summary of generation results (Requirement 9.1)
- Identifies sections requiring human input (Requirement 9.2)
- Suggests optional customizations (Requirement 9.3)
- Includes complete file contents (Requirement 9.4)
- Provides numbered next steps (Requirement 9.5)

```typescript
interface OutputGenerator {
  // Generate human-readable output
  generateOutput(
    structure: DocumentationStructure,
    content: GeneratedContent[],
    validation: ValidationResult
  ): GenerationResult;
}

interface GenerationResult {
  summary: GenerationSummary;
  files: GeneratedFile[];
  nextSteps: NextStep[];
  validation: ValidationResult;
}

interface GenerationSummary {
  projectName: string;
  projectType: ProjectType;
  filesGenerated: number;
  totalLines: number;              // Requirement 9.1
  totalTokens: number;
  directoriesCreated: number;
}

interface GeneratedFile {
  path: string;
  lines: number;                   // Requirement 9.1
  tokens: number;
  status: 'complete' | 'needs-review' | 'has-placeholders';  // Requirement 9.2
  content: string;                 // Requirement 9.4
}

interface NextStep {
  order: number;                   // Requirement 9.5
  description: string;
  file?: string;
  priority: 'required' | 'recommended' | 'optional';  // Requirement 9.2, 9.3
}
```

### 7. File System Writer

**Responsibility**: Write generated files to disk

```typescript
interface FileSystemWriter {
  // Write all files to disk
  writeFiles(
    basePath: string,
    content: GeneratedContent[]
  ): Promise<WriteResult>;
  
  // Create directory structure
  createDirectories(
    basePath: string,
    structure: DocumentationStructure
  ): Promise<void>;
}

interface WriteResult {
  success: boolean;
  filesWritten: string[];
  errors: WriteError[];
}

interface WriteError {
  file: string;
  error: Error;
}
```

### 8. Interactive Help System

**Responsibility**: Provide contextual guidance, suggestions, and conflict detection during project setup

**Design Rationale**: 
- Requirement 12 mandates comprehensive guidance for developers unfamiliar with technologies
- Help system must be context-aware to provide relevant suggestions based on previous answers
- Conflict detection prevents incompatible technology combinations early in the setup process
- Progress tracking helps users understand where they are in the setup flow
- All guidance must support Vietnamese language while keeping technical terms in English

```typescript
interface InteractiveHelpSystem {
  // Get help content for a specific question
  getQuestionHelp(questionId: string, language: Language): QuestionHelp;

  // Get contextual suggestions based on current project context
  getContextualSuggestions(
    questionId: string,
    context: ProjectContext
  ): Suggestion[];

  // Validate answer and detect conflicts
  validateAnswer(
    questionId: string,
    answer: any,
    context: ProjectContext
  ): ValidationResult;

  // Generate progress summary for completed section
  generateProgressSummary(
    context: ProjectContext,
    section: SetupSection
  ): ProgressSummary;
  
  // Support interactive help command during setup
  showDetailedHelp(questionId: string, language: Language): void;
}

interface QuestionHelp {
  title: string;              // Question title
  description: string;        // Purpose explanation (1-2 sentences per Requirement 12.1)
  options: OptionHelp[];      // Detailed option information
  controls?: ControlGuide;    // Instructions for multi-select (Requirement 12.4)
  examples?: string[];        // Usage examples
}

interface OptionHelp {
  value: string;              // Option value
  label: string;              // Display label
  description: string;        // Detailed description (1-2 sentences per Requirement 12.2)
  useCases: string[];         // Suitable use cases (Requirement 12.2)
  pros?: string[];            // Advantages (Requirement 12.2)
  cons?: string[];            // Disadvantages (Requirement 12.2)
  relatedChoices?: RelatedChoice[];  // Suggestions for next questions (Requirement 12.3)
  tags?: string[];            // Category tags (e.g., "popular", "beginner-friendly")
}

interface RelatedChoice {
  questionId: string;         // Related question ID
  suggestedValue: string;     // Suggested value
  reason: string;             // Explanation for suggestion
  confidence: number;         // 0-1, how confident this suggestion is
}

interface ControlGuide {
  select: string;             // "Press <space> to select"
  toggleAll: string;          // "Press <a> to toggle all"
  invert: string;             // "Press <i> to invert selection"
  proceed: string;            // "Press <enter> to proceed"
}

interface Suggestion {
  type: 'recommendation' | 'warning' | 'info';
  message: string;
  suggestedValue?: string;
  reason: string;              // Explanation for suggestion (Requirement 12.3)
  priority: 'high' | 'medium' | 'low';
}

interface ProjectContext {
  projectType?: ProjectType;
  answers: Map<string, any>;  // Question ID -> Answer
  techStack: Partial<TechStack>;
}

enum SetupSection {
  PROJECT_INFO = 'project-info',
  FRONTEND = 'frontend',
  BACKEND = 'backend',
  DATABASE = 'database',
  INFRASTRUCTURE = 'infrastructure',
  TEAM_CONTEXT = 'team-context'
}

interface ProgressSummary {
  section: SetupSection;
  sectionName: string;        // Human-readable section name
  completed: number;          // Number of questions answered (Requirement 12.5)
  total: number;              // Total questions in section
  answers: Record<string, any>;  // Collected answers (Requirement 12.5)
  conflicts: Conflict[];      // Any conflicts detected (Requirement 12.6)
  suggestions: string[];      // Follow-up suggestions (Requirement 12.7)
}

interface Conflict {
  question1Id: string;
  question1Label: string;
  answer1: any;
  question2Id: string;
  question2Label: string;
  answer2: any;
  issue: string;              // Description of the conflict (Requirement 12.6)
  severity: 'error' | 'warning' | 'info';
  suggestion: string;         // How to resolve (Requirement 12.6)
}
```

**Key Components**:

#### Suggestion Engine

**Design Rationale**: 
- Implements Requirement 12.3 for context-aware suggestions based on technology compatibility
- Uses rule-based system to encode common technology pairings (e.g., Next.js → Vercel, MongoDB → Mongoose)
- Confidence scores help prioritize suggestions when multiple options are viable
- Supports multi-level suggestions (if A and B, then suggest C)

```typescript
interface SuggestionEngine {
  // Generate suggestions based on context
  getSuggestions(
    questionId: string,
    context: ProjectContext
  ): Suggestion[];

  // Calculate confidence score for a suggestion
  calculateConfidence(
    suggestion: RelatedChoice,
    context: ProjectContext
  ): number;
}

// Example suggestion rules
const SUGGESTION_RULES = {
  'nextjs-vercel': {
    if: (ctx) => ctx.answers.get('frontend-framework') === 'Next.js',
    then: {
      questionId: 'hosting',
      suggestedValue: 'Vercel',
      reason: 'Vercel is built by Next.js team, optimized for Next.js apps',
      confidence: 0.9
    }
  },
  'mongodb-mongoose': {
    if: (ctx) => ctx.answers.get('database') === 'MongoDB',
    then: {
      questionId: 'orm',
      suggestedValue: 'Mongoose',
      reason: 'Mongoose is the standard ODM for MongoDB',
      confidence: 0.95
    }
  },
  'postgresql-prisma': {
    if: (ctx) => ctx.answers.get('database') === 'PostgreSQL',
    then: {
      questionId: 'orm',
      suggestedValue: 'Prisma',
      reason: 'Prisma works excellently with PostgreSQL',
      confidence: 0.85
    }
  }
};
```

#### Conflict Detector

**Design Rationale**: 
- Implements Requirement 12.6 for detecting and warning about conflicting technology choices
- Prevents incompatible combinations early (e.g., MongoDB + Prisma, ORM without database)
- Three severity levels: error (blocking), warning (suboptimal), info (FYI)
- Provides actionable suggestions for resolving each conflict
- Runs both real-time (per answer) and batch (section completion) validation

```typescript
interface ConflictDetector {
  // Detect conflicts in current context
  detectConflicts(context: ProjectContext): Conflict[];

  // Check specific answer for conflicts
  checkAnswer(
    questionId: string,
    answer: any,
    context: ProjectContext
  ): Conflict[];
}

// Example conflict rules
const CONFLICT_RULES = {
  'mongodb-prisma': {
    check: (ctx) =>
      ctx.answers.get('database') === 'MongoDB' &&
      ctx.answers.get('orm') === 'Prisma',
    conflict: {
      severity: 'warning' as const,
      issue: 'Prisma primarily supports SQL databases, limited MongoDB support',
      suggestion: 'Consider using Mongoose for MongoDB or switch to PostgreSQL/MySQL for Prisma'
    }
  },
  'no-database-with-orm': {
    check: (ctx) =>
      !ctx.answers.get('database') &&
      ctx.answers.get('orm'),
    conflict: {
      severity: 'error' as const,
      issue: 'ORM/ODM selected without a database',
      suggestion: 'Please select a database first or remove the ORM/ODM selection'
    }
  }
};
```

#### Progress Tracker

**Design Rationale**: 
- Implements Requirement 12.5 for displaying progress summaries every 3-5 questions
- Implements Requirement 12.7 for section summaries before moving to next major section
- Tracks completion percentage to give users sense of progress
- Groups questions into logical sections (Project Info, Frontend, Backend, Database, Infrastructure, Team Context)
- Summaries include collected answers, detected conflicts, and follow-up suggestions

```typescript
interface ProgressTracker {
  // Track question completion
  trackAnswer(questionId: string, answer: any, section: SetupSection): void;

  // Get current progress
  getProgress(section: SetupSection): SectionProgress;

  // Generate section summary
  generateSummary(section: SetupSection, context: ProjectContext): ProgressSummary;
}

interface SectionProgress {
  section: SetupSection;
  totalQuestions: number;
  answeredQuestions: number;
  percentage: number;
  isComplete: boolean;
}

// Section question mapping
const SECTION_QUESTIONS: Record<SetupSection, string[]> = {
  [SetupSection.PROJECT_INFO]: ['project-name', 'project-type', 'language'],
  [SetupSection.FRONTEND]: [
    'frontend-framework',
    'frontend-version',
    'frontend-language',
    'state-management',
    'styling',
    'ui-library'
  ],
  [SetupSection.BACKEND]: [
    'backend-runtime',
    'backend-version',
    'backend-framework',
    'backend-language',
    'api-type'
  ],
  [SetupSection.DATABASE]: [
    'database-type',
    'database-version',
    'orm'
  ],
  [SetupSection.INFRASTRUCTURE]: [
    'hosting',
    'cicd',
    'monitoring',
    'logging'
  ],
  [SetupSection.TEAM_CONTEXT]: [
    'team-size',
    'experience-level',
    'development-pace',
    'security-requirements',
    'performance-requirements',
    'compliance'
  ]
};
```

#### Help Content Structure

**Design Rationale**: 
- Requirement 12.2 mandates detailed option information including descriptions, use cases, pros/cons
- Help content must be comprehensive enough for developers unfamiliar with technologies
- Each option needs 1-2 sentence description, 2-4 use cases, and 2-3 pros/cons where applicable
- Content organized by question ID for easy lookup and maintenance
- Separate files per language (help-content.en.ts, help-content.vi.ts) for maintainability

**Content Requirements per Option**:
- Clear, concise name and label
- 1-2 sentence description explaining what it is
- 2-4 suitable use cases showing when to use it
- 2-3 advantages (pros) where applicable
- 2-3 disadvantages (cons) where applicable
- Related choice suggestions with confidence scores
- Category tags (e.g., "popular", "beginner-friendly", "enterprise")
- Examples where helpful (e.g., example projects using that technology)

**Example Help Content Structure**:
```typescript
const HELP_CONTENT: Record<string, QuestionHelp> = {
  'frontend-framework': {
    title: 'Frontend Framework',
    description: 'Choose the primary framework for building your user interface',
    options: [
      {
        value: 'nextjs',
        label: 'Next.js',
        description: 'React framework with server-side rendering, static generation, and API routes built-in',
        useCases: [
          'SEO-critical applications',
          'E-commerce sites',
          'Marketing websites',
          'Full-stack applications'
        ],
        pros: [
          'Excellent SEO support',
          'Built-in routing and API',
          'Great developer experience'
        ],
        cons: [
          'Steeper learning curve',
          'Opinionated structure'
        ],
        relatedChoices: [
          {
            questionId: 'hosting',
            suggestedValue: 'vercel',
            reason: 'Vercel is built by Next.js team, optimized for Next.js apps',
            confidence: 0.9
          }
        ],
        tags: ['popular', 'full-stack', 'seo-friendly']
      }
      // ... more options
    ]
  }
  // ... more questions
};
```

**Implementation Notes**:
- Help content stored in separate language-specific files (help-content.en.ts, help-content.vi.ts) per Requirement 12.8
- Suggestion engine runs after each answer to provide real-time feedback per Requirement 12.3
- Conflict detector validates entire context after major sections per Requirement 12.6
- Progress tracker triggers summaries every 3-5 questions per Requirement 12.5
- Section summaries displayed before moving to next major section per Requirement 12.7
- All guidance text supports i18n with Vietnamese as primary language per Requirement 12.8
- Interactive help command ("?") available at any time per Requirement 12.10
- Final comprehensive summary with review/edit option before generation per Requirement 12.9

## Data Models

### Core Data Structures

```typescript
interface TechStack {
  frontend?: FrontendStack;
  backend?: BackendStack;
  database?: DatabaseStack;
  infrastructure?: InfrastructureStack;
}

interface FrontendStack {
  framework: string; // 'Next.js', 'React', 'Vue', etc.
  version?: string;
  language: string; // 'TypeScript', 'JavaScript'
  stateManagement?: string;
  styling: string;
  uiComponents?: string;
  formHandling?: string;
  validation?: string;
}

interface BackendStack {
  runtime: string; // 'Node.js', 'Python', 'Go', etc.
  version?: string;
  framework: string; // 'Express', 'FastAPI', 'Django', etc.
  language: string;
  database: string;
  orm?: string;
  authentication: string;
  apiType: 'REST' | 'GraphQL' | 'gRPC';
}

interface DatabaseStack {
  type: string; // 'PostgreSQL', 'MongoDB', 'MySQL', etc.
  version?: string;
  orm?: string;
}

interface InfrastructureStack {
  hosting: string;
  cicd?: string;
  monitoring?: string;
  logging?: string;
}

interface TeamContext {
  size: TeamSize;
  experienceLevel: ExperienceLevel;
  developmentPace: DevelopmentPace;
}

enum TeamSize {
  SOLO = 'solo',
  SMALL = '2-5',
  MEDIUM = '6-10',
  LARGE = '10+'
}

enum ExperienceLevel {
  JUNIOR = 'junior',
  MIXED = 'mixed',
  SENIOR = 'senior'
}

enum DevelopmentPace {
  RAPID_PROTOTYPE = 'rapid-prototyping',
  PRODUCTION_GRADE = 'production-grade',
  MAINTENANCE = 'maintenance'
}

interface ProjectConstraints {
  security: SecurityLevel;
  performance: PerformanceLevel;
  compliance: ComplianceRequirement[];
}

enum SecurityLevel {
  STANDARD = 'standard',
  HIGH = 'high'
}

enum PerformanceLevel {
  STANDARD = 'standard',
  HIGH_TRAFFIC = 'high-traffic',
  REAL_TIME = 'real-time'
}

enum ComplianceRequirement {
  NONE = 'none',
  GDPR = 'gdpr',
  HIPAA = 'hipaa',
  SOC2 = 'soc2'
}

interface FlowSuggestion {
  name: string;
  domain: string;
  complexity: 'Low' | 'Medium' | 'High';
  description: string;
  priority: number;
}
```

## Error Handling

### Error Categories

1. **Input Validation Errors**: Invalid project information
2. **Template Errors**: Missing or malformed templates
3. **Generation Errors**: Failures during content generation
4. **Validation Errors**: Generated content doesn't meet requirements
5. **File System Errors**: Cannot write files

### Error Handling Strategy

```typescript
class DocumentationGeneratorError extends Error {
  constructor(
    message: string,
    public category: ErrorCategory,
    public recoverable: boolean,
    public context?: any
  ) {
    super(message);
  }
}

enum ErrorCategory {
  INPUT_VALIDATION = 'input-validation',
  TEMPLATE = 'template',
  GENERATION = 'generation',
  VALIDATION = 'validation',
  FILE_SYSTEM = 'file-system'
}

// Error handling in orchestrator
class Orchestrator {
  async generate(projectInfo: ProjectInfo): Promise<GenerationResult> {
    try {
      // Phase 1: Analyze
      const analysis = await this.analyzer.analyze(projectInfo);
      
      // Phase 2: Generate Structure
      const structure = await this.structureGenerator.generateStructure(analysis);
      
      // Phase 3: Generate Content
      const content = await this.contentGenerator.generateContent(
        structure,
        projectInfo,
        analysis
      );
      
      // Phase 4: Validate
      const validation = await this.validator.validate(structure, content);
      
      if (!validation.valid && validation.errors.some(e => e.severity === 'critical')) {
        throw new DocumentationGeneratorError(
          'Critical validation errors found',
          ErrorCategory.VALIDATION,
          false,
          validation
        );
      }
      
      // Phase 5: Write Files (only if validation passes)
      await this.fileSystemWriter.writeFiles(projectInfo.name, content);
      
      // Phase 6: Generate Output
      return this.outputGenerator.generateOutput(structure, content, validation);
      
    } catch (error) {
      if (error instanceof DocumentationGeneratorError) {
        if (error.recoverable) {
          // Log and continue with partial results
          this.logger.warn(error.message, error.context);
        } else {
          // Fatal error, cleanup and exit
          await this.cleanup();
          throw error;
        }
      }
      throw error;
    }
  }
}
```

## Testing Strategy

### Unit Tests

**Components to Test**:
1. Analyzer - project type detection, tech stack parsing
2. Structure Generator - directory tree creation, file specifications
3. Content Generator - template rendering, token counting
4. Validator - all validation rules
5. Content Adapters - project-type-specific adaptations

**Test Approach**:
- Test each component in isolation with mocked dependencies
- Use fixture data for project configurations
- Verify token limits are enforced
- Test edge cases (empty tech stack, unknown project type)

### Integration Tests

**Scenarios to Test**:
1. Full-stack project generation end-to-end
2. Frontend-only project generation
3. Backend-only project generation
4. Mobile project generation
5. Project with minimal information
6. Project with complete information

**Test Approach**:
- Generate documentation for sample projects
- Validate structure and content
- Verify all files are created
- Check token limits
- Validate links and references

### Validation Tests

**Rules to Test**:
1. All directories have _INDEX.md
2. No dead links
3. Token limits respected
4. Required sections present
5. Consistent terminology
6. Proper EARS pattern compliance

## Performance Considerations

### Token Counting

- Use approximate token counting (words * 1.3) for speed
- Cache token counts for templates
- Warn when approaching limits

### Template Caching

- Load templates once at startup
- Cache rendered sections that don't change
- Reuse common content blocks

### Parallel Generation

- Generate independent files in parallel
- Use worker threads for large projects
- Stream output for large files

### Memory Management

- Generate and write files incrementally
- Don't hold all content in memory
- Clean up after each phase

## Security Considerations

### Input Validation

- Sanitize all user inputs
- Validate file paths to prevent directory traversal
- Limit project name length and characters

### File System Safety

- Check write permissions before starting
- Don't overwrite existing files without confirmation
- Create backup of existing documentation

### Template Security

- Templates are read-only
- No code execution in templates
- Validate template syntax before use

## Extensibility Points

### Adding New Project Types

1. Add enum value to `ProjectType`
2. Create adapter class implementing `ContentAdapter`
3. Add templates for new type
4. Update analyzer logic
5. Add validation rules

### Adding New Tech Stacks

1. Update `TechStack` interface
2. Add templates for new technologies
3. Update analyzer to detect new tech
4. Add rules files for new tech

### Adding New Templates

1. Create template file following naming convention
2. Define template variables and sections
3. Register template in template engine
4. Add to appropriate file specifications

### Custom Validators

```typescript
interface CustomValidator {
  name: string;
  validate(content: GeneratedContent): ValidationError[];
}

// Register custom validators
validatorRegistry.register(new MyCustomValidator());
```

## Packaging & Distribution

### Distribution Strategy

**Design Rationale** (Requirement 13):
- Package must be easy to install and use across different projects
- Support both global and local installation patterns
- Enable zero-install usage for convenience
- Bundle all necessary templates and assets
- Provide clear versioning and upgrade paths

### Package Structure

```
@your-org/ai-docs-generator/
├── package.json              # NPM package manifest (Requirement 13.1, 13.6)
├── bin/
│   └── ai-docs-gen          # CLI entry point with shebang (Requirement 13.5)
├── dist/                     # Compiled JavaScript from TypeScript
│   ├── index.js             # Main entry point
│   ├── index.d.ts           # TypeScript definitions
│   ├── cli/
│   │   └── index.js         # CLI implementation
│   ├── components/
│   │   ├── analyzer/
│   │   ├── generator/
│   │   ├── validator/
│   │   └── help/
│   └── types/
│       └── index.d.ts
├── templates/                # Documentation templates (Requirement 13.6)
│   ├── en/
│   │   ├── CLAUDE.md
│   │   ├── CORE.md
│   │   ├── rules/
│   │   ├── architecture/
│   │   └── flows/
│   └── vi/
│       └── ... (same structure)
├── .npmignore               # Files to exclude from package
├── README.md                # Usage documentation (Requirement 13.10)
├── CHANGELOG.md             # Version history (Requirement 13.7)
├── LICENSE
└── examples/                # Example configurations
    ├── fullstack-config.json
    ├── frontend-config.json
    └── backend-config.json
```

### Package Configuration

**package.json:**
```json
{
  "name": "@your-org/ai-docs-generator",
  "version": "1.0.0",
  "description": "AI Documentation Generator for software projects - generates comprehensive, structured documentation for AI coding assistants",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "bin": {
    "ai-docs-gen": "./bin/ai-docs-gen"
  },
  "files": [
    "dist/",
    "templates/",
    "bin/",
    "README.md",
    "LICENSE"
  ],
  "scripts": {
    "build": "tsc",
    "test": "jest",
    "prepublishOnly": "npm run build && npm test",
    "postpublish": "git tag v$npm_package_version && git push origin v$npm_package_version"
  },
  "keywords": [
    "documentation",
    "ai",
    "generator",
    "claude",
    "assistant",
    "codebase",
    "context"
  ],
  "engines": {
    "node": ">=16.0.0"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/your-org/ai-docs-generator"
  },
  "bugs": {
    "url": "https://github.com/your-org/ai-docs-generator/issues"
  },
  "homepage": "https://github.com/your-org/ai-docs-generator#readme",
  "license": "MIT"
}
```

**.npmignore:**
```
src/
tests/
*.test.ts
*.spec.ts
tsconfig.json
.github/
.vscode/
node_modules/
coverage/
.env
```

### CLI Interface Design

**bin/ai-docs-gen:**
```bash
#!/usr/bin/env node
require('../dist/cli/index.js');
```

**CLI Commands** (Requirement 13.3):

```typescript
interface CLICommand {
  name: string;
  description: string;
  options: CLIOption[];
  action: (args: any) => Promise<void>;
}

const CLI_COMMANDS: CLICommand[] = [
  {
    name: 'init',
    description: 'Initialize documentation for a new project (interactive)',
    options: [
      { flag: '-l, --language <lang>', description: 'Language (en|vi)', default: 'vi' },
      { flag: '-o, --output <dir>', description: 'Output directory', default: '.claude' },
      { flag: '--config <file>', description: 'Use existing config file' }
    ],
    action: async (args) => { /* ... */ }
  },
  {
    name: 'generate',
    description: 'Generate documentation from config file',
    options: [
      { flag: '-c, --config <file>', description: 'Config file path', required: true },
      { flag: '-o, --output <dir>', description: 'Output directory', default: '.claude' },
      { flag: '--dry-run', description: 'Preview without writing files' }
    ],
    action: async (args) => { /* ... */ }
  },
  {
    name: 'validate',
    description: 'Validate existing documentation',
    options: [
      { flag: '-d, --docs <dir>', description: 'Documentation directory', default: '.claude' }
    ],
    action: async (args) => { /* ... */ }
  },
  {
    name: 'update',
    description: 'Update documentation to latest template version',
    options: [
      { flag: '-d, --docs <dir>', description: 'Documentation directory', default: '.claude' },
      { flag: '--dry-run', description: 'Preview changes without applying' },
      { flag: '--preserve', description: 'Preserve custom modifications' }
    ],
    action: async (args) => { /* ... */ }
  }
];
```

### Configuration File Support

**Design Rationale** (Requirement 13.4):
- Enable non-interactive usage for automation and CI/CD
- Support both JSON (simple) and JS (programmatic) formats
- Provide defaults for all optional fields
- Validate configuration before generation

**ai-docs.config.json** (Simple configuration):
```json
{
  "$schema": "https://ai-docs-generator.com/schema.json",
  "version": "1.0",
  "language": "vi",
  "projectInfo": {
    "name": "my-project",
    "type": "fullstack"
  },
  "techStack": {
    "frontend": {
      "framework": "Next.js",
      "version": "14.0.0",
      "language": "TypeScript",
      "stateManagement": "Redux",
      "styling": "Tailwind CSS",
      "uiComponents": "shadcn"
    },
    "backend": {
      "runtime": "Node.js",
      "framework": "Express",
      "language": "TypeScript",
      "database": "PostgreSQL",
      "orm": "Prisma",
      "authentication": "NextAuth.js",
      "apiType": "REST"
    }
  },
  "output": {
    "path": ".claude",
    "templatesPath": null
  }
}
```

**ai-docs.config.js** (Advanced configuration):
```javascript
module.exports = {
  language: process.env.DOCS_LANGUAGE || 'vi',
  projectInfo: {
    name: require('./package.json').name,
    type: 'fullstack'
  },
  techStack: {
    // ... tech stack config
  },
  output: {
    path: '.claude',
    templatesPath: './custom-templates'  // Requirement 13.9
  },
  hooks: {
    beforeGenerate: async (context) => {
      console.log(`Generating docs for ${context.projectName}...`);
    },
    afterGenerate: async (result) => {
      console.log(`✓ Generated ${result.files.length} files`);
    }
  }
};
```

### Custom Templates Support

**Design Rationale** (Requirement 13.9):
- Allow project-specific template customization
- Preserve customizations across updates
- Fall back to default templates when custom not found

```typescript
interface TemplateLoader {
  // Load template with custom override support
  loadTemplate(
    name: string,
    language: Language,
    customPath?: string
  ): Promise<Template>;
}

class CustomizableTemplateLoader implements TemplateLoader {
  async loadTemplate(name: string, language: Language, customPath?: string): Promise<Template> {
    // 1. Try custom template path first
    if (customPath) {
      const customTemplatePath = path.join(customPath, language, name);
      if (await fs.pathExists(customTemplatePath)) {
        return this.parseTemplate(customTemplatePath);
      }
    }

    // 2. Fall back to bundled template
    const defaultTemplatePath = path.join(__dirname, '../templates', language, name);
    return this.parseTemplate(defaultTemplatePath);
  }
}
```

### Migration System

**Design Rationale** (Requirement 13.8):
- Provide smooth upgrade path for breaking changes
- Preserve user customizations during migration
- Clear migration documentation

```typescript
interface MigrationTool {
  // Migrate from one version to another
  migrate(
    fromVersion: string,
    toVersion: string,
    docsPath: string,
    options: MigrationOptions
  ): Promise<MigrationResult>;
}

interface MigrationOptions {
  dryRun: boolean;           // Preview changes
  preserveCustom: boolean;   // Keep customizations
  backupPath?: string;       // Backup location
}

interface MigrationResult {
  success: boolean;
  filesModified: string[];
  filesAdded: string[];
  filesRemoved: string[];
  customizationsPreserved: string[];
  warnings: string[];
}

// Migration registry
const MIGRATIONS: Record<string, Migration> = {
  '1.0.0-to-2.0.0': {
    description: 'Update CORE.md structure and add new architecture sections',
    migrate: async (docsPath, options) => {
      // Migration logic
    }
  }
};
```

### Versioning Strategy

**Semantic Versioning** (Requirement 13.7):

```
MAJOR.MINOR.PATCH

MAJOR: Breaking changes (config format, CLI interface, template structure)
  Example: v1.0.0 → v2.0.0
  - Changed config file schema
  - Migration required

MINOR: New features (backward compatible)
  Example: v1.0.0 → v1.1.0
  - Added new template sections
  - Added new CLI commands
  - No migration needed

PATCH: Bug fixes (backward compatible)
  Example: v1.0.0 → v1.0.1
  - Fixed template typos
  - Fixed validation bugs
  - No migration needed
```

### Distribution Workflow

**Build Process:**
```bash
# 1. Clean previous build
npm run clean

# 2. Compile TypeScript
npm run build

# 3. Run tests
npm test

# 4. Verify package contents
npm pack --dry-run

# 5. Test locally
npm link
cd test-project
ai-docs-gen init  # Test CLI
cd ..
npm unlink
```

**Publishing Process:**
```bash
# 1. Update version
npm version patch  # or minor, major

# 2. Publish to npm
npm publish --access public

# 3. Tag is auto-created via postpublish script
# git tag v1.0.1 && git push origin v1.0.1

# 4. Create GitHub release (manual or automated)
gh release create v1.0.1 --notes "Bug fixes and improvements"
```

### Installation Methods

**1. Global Installation** (Requirement 13.1, 13.5):
```bash
npm install -g @your-org/ai-docs-generator
ai-docs-gen init
```

**2. Local Installation** (Requirement 13.1):
```bash
npm install --save-dev @your-org/ai-docs-generator
npx ai-docs-gen init

# Or via package.json scripts
{
  "scripts": {
    "docs:init": "ai-docs-gen init",
    "docs:validate": "ai-docs-gen validate"
  }
}
```

**3. Zero-Install (NPX)** (Requirement 13.2):
```bash
npx @your-org/ai-docs-generator init
```

### Usage Examples

**Interactive Setup:**
```bash
# New project
npx @your-org/ai-docs-generator init
# Follow wizard...
```

**Non-Interactive (CI/CD):**
```bash
# Generate from config
npx @your-org/ai-docs-generator generate \
  --config ai-docs.config.json \
  --output .claude
```

**Validation in CI:**
```yaml
# .github/workflows/validate-docs.yml
name: Validate Documentation
on: [push, pull_request]
jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - name: Validate docs
        run: npx @your-org/ai-docs-generator validate
```

## Internationalization (i18n)

### Language Support Strategy

The system supports multiple languages for generated documentation, with Vietnamese as the primary target language.

### Implementation Approach

```typescript
interface LanguageConfig {
  code: Language;
  name: string;
  templatePath: string;
  encoding: string;
}

const SUPPORTED_LANGUAGES: LanguageConfig[] = [
  {
    code: Language.VIETNAMESE,
    name: 'Tiếng Việt',
    templatePath: 'templates/vi/',
    encoding: 'utf-8'
  },
  {
    code: Language.ENGLISH,
    name: 'English',
    templatePath: 'templates/en/',
    encoding: 'utf-8'
  }
];
```

### Template Organization

```
templates/
├── vi/                          # Vietnamese templates
│   ├── CLAUDE.md
│   ├── CORE.md
│   ├── rules/
│   │   ├── CODING.md
│   │   ├── TYPESCRIPT.md
│   │   └── REACT.md
│   └── architecture/
│       ├── OVERVIEW.md
│       └── FRONTEND.md
└── en/                          # English templates
    ├── CLAUDE.md
    ├── CORE.md
    └── ...
```

### Language Guidelines

**Vietnamese Documentation**:
- All section headings, descriptions, and explanatory text in Vietnamese
- Technical terms remain in English (e.g., "component", "API", "database")
- Code examples with Vietnamese comments
- Flow diagrams with Vietnamese labels
- Error messages and validation warnings in Vietnamese

**English as Fallback**:
- If Vietnamese template not available, fall back to English
- Log warning when using fallback language

### File Encoding

- All generated files use UTF-8 encoding
- BOM (Byte Order Mark) not included
- Line endings: LF (Unix-style)

## Migration and Versioning

### Template Versioning

- Templates include version number
- Support multiple template versions
- Provide migration path for old documentation

### Documentation Updates

- Track documentation schema version
- Provide update command to refresh old documentation
- Preserve custom modifications during updates

## Requirements Traceability Matrix

This section maps each requirement to the design components that address it.

### Requirement 1: Project Analysis
- **Component**: Analyzer
- **Acceptance Criteria Coverage**:
  - 1.1: Analyzer.analyze() identifies project type
  - 1.2: Analyzer extracts tech stack components via TechComponent interface
  - 1.3: Analyzer determines team context via TeamContext interface
  - 1.4: Analyzer identifies constraints via ProjectConstraints interface
  - 1.5: CLI validates required information before proceeding

### Requirement 2: Directory Structure Generation
- **Component**: Structure Generator
- **Acceptance Criteria Coverage**:
  - 2.1: generateStructure() creates complete directory tree for full-stack
  - 2.2: Content adapters exclude backend files for frontend-only
  - 2.3: Content adapters exclude frontend files for backend-only
  - 2.4: MobileAdapter includes platform-specific documentation
  - 2.5: Every DirectoryNode includes indexFile (_INDEX.md)

### Requirement 3: Core Documentation Files
- **Component**: Content Generator, Template Engine
- **Acceptance Criteria Coverage**:
  - 3.1: Template Engine loads CLAUDE.md template
  - 3.2: Template Engine loads CORE.md template with required sections
  - 3.3: countTokens() enforces 1000 token limit for CORE.md
  - 3.4: render() populates templates with ProjectInfo
  - 3.5: Placeholder interface marks sections requiring human input

### Requirement 4: Coding Rules Documentation
- **Component**: Content Generator, Template Engine
- **Acceptance Criteria Coverage**:
  - 4.1-4.5: Analyzer determines required rules files based on tech stack
  - 4.6: countTokens() enforces 3000 token limit for rules files
  - 4.7: Templates formatted with DO/DON'T patterns

### Requirement 5: Architecture Documentation
- **Component**: Content Generator, Template Engine
- **Acceptance Criteria Coverage**:
  - 5.1-5.5: Analyzer determines required architecture files
  - 5.6: countTokens() enforces 4000 token limit for architecture files
  - 5.7: Templates include ASCII diagrams and Mermaid syntax

### Requirement 6: Flow Documentation Templates
- **Component**: Content Generator, Template Engine
- **Acceptance Criteria Coverage**:
  - 6.1: Template Engine creates _TEMPLATE.md for flows
  - 6.2: Template includes all required sections
  - 6.3: countTokens() enforces 2500 token limit
  - 6.4: Template includes file paths in diagrams
  - 6.5: Template includes error handling tables

### Requirement 7: Flow Suggestions
- **Component**: Analyzer, Output Generator
- **Acceptance Criteria Coverage**:
  - 7.1: Analyzer suggests 3-5 initial flows via FlowSuggestion interface
  - 7.2: Analyzer suggests authentication flows when applicable
  - 7.3: Analyzer prioritizes core business functionality
  - 7.4: FlowSuggestion includes complexity ratings

### Requirement 8: Validation
- **Component**: Validator
- **Acceptance Criteria Coverage**:
  - 8.1: Validator checks all directories have _INDEX.md
  - 8.2: Validator checks CLAUDE.md exists at root
  - 8.3: Validator checks CORE.md exists in .claude/
  - 8.4-8.5: Validator checks all file references and links
  - 8.6: Validator enforces token limits for all file types
  - 8.7: Validator checks consistent terminology

### Requirement 9: Output and Next Steps
- **Component**: Output Generator
- **Acceptance Criteria Coverage**:
  - 9.1: GenerationSummary includes file counts and line counts
  - 9.2: GeneratedFile status indicates sections needing review
  - 9.3: NextStep includes optional customizations
  - 9.4: GeneratedFile includes complete content
  - 9.5: NextStep includes numbered priorities

### Requirement 10: Project-Specific Adaptation
- **Component**: Content Adapters (FrontendAdapter, BackendAdapter, MobileAdapter)
- **Acceptance Criteria Coverage**:
  - 10.1: FrontendAdapter excludes backend/database content
  - 10.2: BackendAdapter excludes frontend content
  - 10.3: MobileAdapter includes platform-specific guidelines
  - 10.4: Analyzer only generates files relevant to tech stack
  - 10.5: Adapters modify flow structures based on project type

### Requirement 11: Vietnamese Language Support
- **Component**: Template Engine, Language Config
- **Acceptance Criteria Coverage**:
  - 11.1-11.2: Language.VIETNAMESE generates Vietnamese content
  - 11.3: Technical terms remain in English
  - 11.4: Code comments in Vietnamese
  - 11.5: UTF-8 encoding for all files
  - 11.6: Flow diagrams use Vietnamese labels
  - 11.7: Error messages and warnings in Vietnamese

### Requirement 12: Interactive Help System
- **Component**: InteractiveHelpSystem, SuggestionEngine, ConflictDetector, ProgressTracker
- **Acceptance Criteria Coverage**:
  - 12.1: QuestionHelp displays concise descriptions
  - 12.2: OptionHelp includes detailed descriptions, use cases, pros/cons
  - 12.3: SuggestionEngine provides context-aware suggestions
  - 12.4: ControlGuide displays multi-select instructions
  - 12.5: ProgressTracker displays summaries every 3-5 questions
  - 12.6: ConflictDetector warns about conflicts
  - 12.7: ProgressTracker displays section summaries
  - 12.8: Help content supports Vietnamese language
  - 12.9: Final comprehensive summary with review/edit option
  - 12.10: showDetailedHelp() supports interactive help command

---

**Design Status**: Updated
**Last Updated**: 2025-11-16
**Reviewers**: Pending
**Requirements Coverage**: 12/12 requirements fully addressed

</content>
</file>
