/**
 * Core type definitions for the AI Documentation Generator
 */

// ============================================================================
// Project Types
// ============================================================================

export enum ProjectType {
  FRONTEND_ONLY = 'frontend-only',
  BACKEND_ONLY = 'backend-only',
  FULL_STACK = 'fullstack',
  MOBILE = 'mobile',
  DESKTOP = 'desktop'
}

export enum Language {
  VIETNAMESE = 'vi',
  ENGLISH = 'en'
}

export interface ProjectInfo {
  name: string;
  type: ProjectType;
  techStack: TechStack;
  teamContext: TeamContext;
  constraints: ProjectConstraints;
  language: Language;
}

// ============================================================================
// Tech Stack Types
// ============================================================================

export interface TechStack {
  frontend?: FrontendStack;
  backend?: BackendStack;
  database?: DatabaseStack;
  infrastructure?: InfrastructureStack;
}

export interface FrontendStack {
  framework: string; // 'Next.js', 'React', 'Vue', etc.
  version?: string;
  language: string; // 'TypeScript', 'JavaScript'
  stateManagement?: string;
  styling: string;
  uiComponents?: string;
  formHandling?: string;
  validation?: string;
}

export interface BackendStack {
  runtime: string; // 'Node.js', 'Python', 'Go', etc.
  version?: string;
  framework: string; // 'Express', 'FastAPI', 'Django', etc.
  language: string;
  database: string;
  orm?: string;
  authentication: string;
  apiType: 'REST' | 'GraphQL' | 'gRPC';
}

export interface DatabaseStack {
  type: string; // 'PostgreSQL', 'MongoDB', 'MySQL', etc.
  version?: string;
  orm?: string;
}

export interface InfrastructureStack {
  hosting: string;
  cicd?: string;
  monitoring?: string;
  logging?: string;
}

// ============================================================================
// Team Context Types
// ============================================================================

export interface TeamContext {
  size: TeamSize;
  experienceLevel: ExperienceLevel;
  developmentPace: DevelopmentPace;
}

export enum TeamSize {
  SOLO = 'solo',
  SMALL = '2-5',
  MEDIUM = '6-10',
  LARGE = '10+'
}

export enum ExperienceLevel {
  JUNIOR = 'junior',
  MIXED = 'mixed',
  SENIOR = 'senior'
}

export enum DevelopmentPace {
  RAPID_PROTOTYPE = 'rapid-prototyping',
  PRODUCTION_GRADE = 'production-grade',
  MAINTENANCE = 'maintenance'
}

// ============================================================================
// Project Constraints Types
// ============================================================================

export interface ProjectConstraints {
  security: SecurityLevel;
  performance: PerformanceLevel;
  compliance: ComplianceRequirement[];
}

export enum SecurityLevel {
  STANDARD = 'standard',
  HIGH = 'high'
}

export enum PerformanceLevel {
  STANDARD = 'standard',
  HIGH_TRAFFIC = 'high-traffic',
  REAL_TIME = 'real-time'
}

export enum ComplianceRequirement {
  NONE = 'none',
  GDPR = 'gdpr',
  HIPAA = 'hipaa',
  SOC2 = 'soc2'
}

// ============================================================================
// Analysis Types
// ============================================================================

export interface AnalysisResult {
  projectType: ProjectType;
  requiredDirectories: string[];
  requiredFiles: FileSpec[];
  techStackComponents: TechComponent[];
  suggestedFlows: FlowSuggestion[];
}

export interface FileSpec {
  path: string;
  type: FileType;
  template: string;
  tokenLimit: number;
  required: boolean;
}

export enum FileType {
  CORE = 'core',
  RULES = 'rules',
  ARCHITECTURE = 'architecture',
  FLOW = 'flow',
  INDEX = 'index',
  EXAMPLE = 'example'
}

export interface TechComponent {
  category: 'frontend' | 'backend' | 'database' | 'infrastructure';
  name: string;
  version?: string;
  requiresRulesFile: boolean;
  requiresArchitectureFile: boolean;
}

export interface FlowSuggestion {
  name: string;
  domain: string;
  complexity: 'Low' | 'Medium' | 'High';
  description: string;
  priority: number;
}

// ============================================================================
// Structure Types
// ============================================================================

export interface DocumentationStructure {
  rootPath: string;
  directories: DirectoryNode[];
  files: FileNode[];
  totalFiles: number;
  estimatedTokens: number;
}

export interface DirectoryNode {
  path: string;
  name: string;
  children: DirectoryNode[];
  indexFile: FileNode;
}

export interface FileNode {
  path: string;
  name: string;
  type: FileType;
  template: string;
  tokenLimit: number;
  dependencies: string[]; // Other files this file references
}

// ============================================================================
// Content Generation Types
// ============================================================================

export interface GeneratedContent {
  filePath: string;
  content: string;
  tokenCount: number;
  placeholders: Placeholder[];
  warnings: string[];
}

export interface Placeholder {
  location: string; // Line number or section
  description: string;
  example?: string;
}

// ============================================================================
// Template Types
// ============================================================================

export interface Template {
  name: string;
  content: string;
  variables: string[];
  sections: TemplateSection[];
  language: Language;
}

export interface TemplateSection {
  name: string;
  required: boolean;
  conditional?: string; // Condition for inclusion
}

export interface TemplateContext {
  projectInfo: ProjectInfo;
  analysis: AnalysisResult;
  techStack: TechStack;
  customData: Record<string, any>;
}

// ============================================================================
// Validation Types
// ============================================================================

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
  metrics: ValidationMetrics;
}

export interface ValidationError {
  type: ErrorType;
  file: string;
  message: string;
  severity: 'critical' | 'error';
}

export interface ValidationWarning {
  type: WarningType;
  file: string;
  message: string;
}

export enum ErrorType {
  MISSING_FILE = 'missing-file',
  MISSING_INDEX = 'missing-index',
  DEAD_LINK = 'dead-link',
  TOKEN_LIMIT_EXCEEDED = 'token-limit-exceeded',
  INVALID_STRUCTURE = 'invalid-structure',
  INCONSISTENT_TERMINOLOGY = 'inconsistent-terminology'
}

export enum WarningType {
  APPROACHING_TOKEN_LIMIT = 'approaching-token-limit',
  MISSING_OPTIONAL_FILE = 'missing-optional-file',
  PLACEHOLDER_PRESENT = 'placeholder-present'
}

export interface ValidationMetrics {
  totalFiles: number;
  totalTokens: number;
  averageTokensPerFile: number;
  filesExceedingLimit: number;
  deadLinks: number;
  missingIndexes: number;
}

// ============================================================================
// Output Types
// ============================================================================

export interface GenerationResult {
  summary: GenerationSummary;
  files: GeneratedFile[];
  nextSteps: NextStep[];
  validation: ValidationResult;
}

export interface GenerationSummary {
  projectName: string;
  projectType: ProjectType;
  filesGenerated: number;
  totalLines: number;
  totalTokens: number;
  directoriesCreated: number;
}

export interface GeneratedFile {
  path: string;
  lines: number;
  tokens: number;
  status: 'complete' | 'needs-review' | 'has-placeholders';
  content: string;
}

export interface NextStep {
  order: number;
  description: string;
  file?: string;
  priority: 'required' | 'recommended' | 'optional';
}

// ============================================================================
// File System Types
// ============================================================================

export interface WriteResult {
  success: boolean;
  filesWritten: string[];
  errors: WriteError[];
}

export interface WriteError {
  file: string;
  error: Error;
}

// ============================================================================
// Error Types
// ============================================================================

export enum ErrorCategory {
  INPUT_VALIDATION = 'input-validation',
  TEMPLATE = 'template',
  GENERATION = 'generation',
  VALIDATION = 'validation',
  FILE_SYSTEM = 'file-system'
}

export class DocumentationGeneratorError extends Error {
  constructor(
    message: string,
    public category: ErrorCategory,
    public recoverable: boolean,
    public context?: any
  ) {
    super(message);
    this.name = 'DocumentationGeneratorError';
  }
}

// ============================================================================
// Interactive Help System Types
// ============================================================================

export interface QuestionHelp {
  title: string;              // Question title
  description: string;        // Purpose explanation (1-2 sentences)
  options: OptionHelp[];      // Detailed option information
  controls?: ControlGuide;    // Instructions for multi-select
  examples?: string[];        // Usage examples
}

export interface OptionHelp {
  value: string;              // Option value
  label: string;              // Display label
  description: string;        // Detailed description (1-2 sentences)
  useCases: string[];         // Suitable use cases
  pros?: string[];            // Advantages
  cons?: string[];            // Disadvantages
  relatedChoices?: RelatedChoice[];  // Suggestions for next questions
  tags?: string[];            // Category tags (e.g., "popular", "beginner-friendly")
}

export interface RelatedChoice {
  questionId: string;         // Related question ID
  suggestedValue: string;     // Suggested value
  reason: string;             // Explanation for suggestion
  confidence: number;         // 0-1, how confident this suggestion is
}

export interface ControlGuide {
  select: string;             // "Press <space> to select"
  toggleAll: string;          // "Press <a> to toggle all"
  invert: string;             // "Press <i> to invert selection"
  proceed: string;            // "Press <enter> to proceed"
}

export interface Suggestion {
  type: 'recommendation' | 'warning' | 'info';
  message: string;
  suggestedValue?: string;
  reason: string;              // Explanation for suggestion
  priority: 'high' | 'medium' | 'low';
}

export interface ProjectContext {
  projectType?: ProjectType;
  answers: Map<string, any>;  // Question ID -> Answer
  techStack: Partial<TechStack>;
}

export enum SetupSection {
  PROJECT_INFO = 'project-info',
  FRONTEND = 'frontend',
  BACKEND = 'backend',
  DATABASE = 'database',
  INFRASTRUCTURE = 'infrastructure',
  TEAM_CONTEXT = 'team-context'
}

export interface ProgressSummary {
  section: SetupSection;
  sectionName: string;        // Human-readable section name
  completed: number;          // Number of questions answered
  total: number;              // Total questions in section
  answers: Record<string, any>;  // Collected answers
  conflicts: Conflict[];      // Any conflicts detected
  suggestions: string[];      // Follow-up suggestions
}

export interface Conflict {
  question1Id: string;
  question1Label: string;
  answer1: any;
  question2Id: string;
  question2Label: string;
  answer2: any;
  issue: string;              // Description of the conflict
  severity: 'error' | 'warning' | 'info';
  suggestion: string;         // How to resolve
}

export interface SectionProgress {
  section: SetupSection;
  totalQuestions: number;
  answeredQuestions: number;
  percentage: number;
  isComplete: boolean;
}

// ============================================================================
// Interactive Help System Interfaces
// ============================================================================

export interface SuggestionEngine {
  getSuggestions(questionId: string, context: ProjectContext): Suggestion[];
  calculateConfidence(suggestion: RelatedChoice, context: ProjectContext): number;
}

export interface ConflictDetector {
  detectConflicts(context: ProjectContext): Conflict[];
  checkAnswer(questionId: string, answer: any, context: ProjectContext): Conflict[];
}

export interface ProgressTracker {
  trackAnswer(questionId: string, answer: any, section: SetupSection): void;
  getProgress(section: SetupSection): SectionProgress;
  generateSummary(section: SetupSection, context: ProjectContext): ProgressSummary;
}

export interface InteractiveHelpSystem {
  getQuestionHelp(questionId: string, language: Language): QuestionHelp;
  getContextualSuggestions(questionId: string, context: ProjectContext): Suggestion[];
  validateAnswer(questionId: string, answer: any, context: ProjectContext): ValidationResult;
  generateProgressSummary(context: ProjectContext, section: SetupSection): ProgressSummary;
  showDetailedHelp(questionId: string, language: Language): void;
}
