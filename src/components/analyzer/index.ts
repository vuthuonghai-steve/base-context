/**
 * Analyzer component - Analyzes project information and determines documentation needs
 */

import {
  ProjectInfo,
  AnalysisResult,
  ProjectType,
  FileSpec,
  FileType,
  TechComponent,
  FlowSuggestion,
  TechStack
} from '../../types';

export interface Analyzer {
  analyze(projectInfo: ProjectInfo): AnalysisResult;
}

export class ProjectAnalyzer implements Analyzer {
  /**
   * Analyzes project information and determines documentation needs
   */
  analyze(projectInfo: ProjectInfo): AnalysisResult {
    const projectType = projectInfo.type;
    const requiredDirectories = this.determineDirectories(projectType);
    const techStackComponents = this.extractTechStackComponents(projectInfo.techStack);
    const requiredFiles = this.determineRequiredFiles(projectType, techStackComponents);
    const suggestedFlows = this.suggestFlows(projectType, projectInfo.techStack);

    return {
      projectType,
      requiredDirectories,
      requiredFiles,
      techStackComponents,
      suggestedFlows
    };
  }

  /**
   * Determines required directories based on project type
   */
  private determineDirectories(projectType: ProjectType): string[] {
    const baseDirectories = [
      '.claude',
      '.claude/rules',
      '.claude/architecture',
      '.claude/flows',
      '.claude/references',
      '.claude/examples'
    ];

    // All project types get the same base structure
    return baseDirectories;
  }

  /**
   * Extracts tech stack components with categories
   */
  private extractTechStackComponents(techStack: TechStack): TechComponent[] {
    const components: TechComponent[] = [];

    // Frontend components
    if (techStack.frontend) {
      components.push({
        category: 'frontend',
        name: techStack.frontend.framework,
        version: techStack.frontend.version,
        requiresRulesFile: this.requiresFrontendRulesFile(techStack.frontend.framework),
        requiresArchitectureFile: true
      });

      if (techStack.frontend.language) {
        components.push({
          category: 'frontend',
          name: techStack.frontend.language,
          version: undefined,
          requiresRulesFile: techStack.frontend.language.toLowerCase() === 'typescript',
          requiresArchitectureFile: false
        });
      }

      if (techStack.frontend.stateManagement) {
        components.push({
          category: 'frontend',
          name: techStack.frontend.stateManagement,
          version: undefined,
          requiresRulesFile: false,
          requiresArchitectureFile: false
        });
      }
    }

    // Backend components
    if (techStack.backend) {
      components.push({
        category: 'backend',
        name: techStack.backend.framework,
        version: techStack.backend.version,
        requiresRulesFile: true,
        requiresArchitectureFile: true
      });

      if (techStack.backend.language) {
        components.push({
          category: 'backend',
          name: techStack.backend.language,
          version: undefined,
          requiresRulesFile: techStack.backend.language.toLowerCase() === 'typescript',
          requiresArchitectureFile: false
        });
      }
    }

    // Database components
    if (techStack.database) {
      components.push({
        category: 'database',
        name: techStack.database.type,
        version: techStack.database.version,
        requiresRulesFile: false,
        requiresArchitectureFile: true
      });
    }

    // Infrastructure components
    if (techStack.infrastructure) {
      components.push({
        category: 'infrastructure',
        name: techStack.infrastructure.hosting,
        version: undefined,
        requiresRulesFile: false,
        requiresArchitectureFile: true
      });
    }

    return components;
  }

  /**
   * Determines if a frontend framework requires a rules file
   */
  private requiresFrontendRulesFile(framework: string): boolean {
    const frameworksWithRules = ['react', 'vue', 'angular', 'svelte', 'next.js', 'nuxt'];
    return frameworksWithRules.some(f => framework.toLowerCase().includes(f));
  }

  /**
   * Determines required files based on project type and tech stack
   */
  private determineRequiredFiles(
    projectType: ProjectType,
    techComponents: TechComponent[]
  ): FileSpec[] {
    const files: FileSpec[] = [];

    // Core files - always required
    files.push({
      path: 'CLAUDE.md',
      type: FileType.CORE,
      template: 'CLAUDE.md',
      tokenLimit: 2000,
      required: true
    });

    files.push({
      path: '.claude/CORE.md',
      type: FileType.CORE,
      template: 'CORE.md',
      tokenLimit: 1000,
      required: true
    });

    // Rules files
    files.push({
      path: '.claude/rules/CODING.md',
      type: FileType.RULES,
      template: 'rules/CODING.md',
      tokenLimit: 3000,
      required: true
    });

    // Add tech-specific rules files
    const hasTypeScript = techComponents.some(
      c => c.name.toLowerCase() === 'typescript' && c.requiresRulesFile
    );
    if (hasTypeScript) {
      files.push({
        path: '.claude/rules/TYPESCRIPT.md',
        type: FileType.RULES,
        template: 'rules/TYPESCRIPT.md',
        tokenLimit: 3000,
        required: true
      });
    }

    const hasReact = techComponents.some(
      c => c.name.toLowerCase().includes('react') && c.requiresRulesFile
    );
    if (hasReact) {
      files.push({
        path: '.claude/rules/REACT.md',
        type: FileType.RULES,
        template: 'rules/REACT.md',
        tokenLimit: 3000,
        required: true
      });
    }

    const hasVue = techComponents.some(
      c => c.name.toLowerCase().includes('vue') && c.requiresRulesFile
    );
    if (hasVue) {
      files.push({
        path: '.claude/rules/VUE.md',
        type: FileType.RULES,
        template: 'rules/VUE.md',
        tokenLimit: 3000,
        required: true
      });
    }

    // API rules file for backend projects
    if (projectType !== ProjectType.FRONTEND_ONLY) {
      files.push({
        path: '.claude/rules/API.md',
        type: FileType.RULES,
        template: 'rules/API.md',
        tokenLimit: 3000,
        required: true
      });
    }

    // Architecture files
    files.push({
      path: '.claude/architecture/OVERVIEW.md',
      type: FileType.ARCHITECTURE,
      template: 'architecture/OVERVIEW.md',
      tokenLimit: 4000,
      required: true
    });

    // Frontend architecture
    if (projectType !== ProjectType.BACKEND_ONLY) {
      files.push({
        path: '.claude/architecture/FRONTEND.md',
        type: FileType.ARCHITECTURE,
        template: 'architecture/FRONTEND.md',
        tokenLimit: 4000,
        required: true
      });
    }

    // Backend architecture
    if (projectType !== ProjectType.FRONTEND_ONLY) {
      files.push({
        path: '.claude/architecture/BACKEND.md',
        type: FileType.ARCHITECTURE,
        template: 'architecture/BACKEND.md',
        tokenLimit: 4000,
        required: true
      });
    }

    // Database architecture
    const hasDatabase = techComponents.some(c => c.category === 'database');
    if (hasDatabase && projectType !== ProjectType.FRONTEND_ONLY) {
      files.push({
        path: '.claude/architecture/DATABASE.md',
        type: FileType.ARCHITECTURE,
        template: 'architecture/DATABASE.md',
        tokenLimit: 4000,
        required: true
      });
    }

    // Infrastructure architecture
    files.push({
      path: '.claude/architecture/INFRASTRUCTURE.md',
      type: FileType.ARCHITECTURE,
      template: 'architecture/INFRASTRUCTURE.md',
      tokenLimit: 4000,
      required: true
    });

    // Flow template
    files.push({
      path: '.claude/flows/_TEMPLATE.md',
      type: FileType.FLOW,
      template: 'flows/_TEMPLATE.md',
      tokenLimit: 2500,
      required: true
    });

    // Index files for each directory
    const directories = [
      '.claude/rules',
      '.claude/architecture',
      '.claude/flows',
      '.claude/references',
      '.claude/examples'
    ];

    directories.forEach(dir => {
      files.push({
        path: `${dir}/_INDEX.md`,
        type: FileType.INDEX,
        template: '_INDEX.md',
        tokenLimit: 500,
        required: true
      });
    });

    return files;
  }

  /**
   * Suggests initial flows based on project type and tech stack
   */
  private suggestFlows(projectType: ProjectType, techStack: TechStack): FlowSuggestion[] {
    const flows: FlowSuggestion[] = [];

    // Authentication flows (common for most projects)
    const hasAuth = techStack.backend?.authentication;
    if (hasAuth && projectType !== ProjectType.FRONTEND_ONLY) {
      flows.push({
        name: 'user-login',
        domain: 'authentication',
        complexity: 'Medium',
        description: 'User authentication flow from login form to authenticated session',
        priority: 1
      });

      flows.push({
        name: 'user-registration',
        domain: 'authentication',
        complexity: 'Medium',
        description: 'New user registration with validation and account creation',
        priority: 2
      });

      flows.push({
        name: 'password-reset',
        domain: 'authentication',
        complexity: 'Low',
        description: 'Password reset flow with email verification',
        priority: 3
      });
    }

    // Frontend-specific flows
    if (projectType === ProjectType.FRONTEND_ONLY || projectType === ProjectType.FULL_STACK) {
      flows.push({
        name: 'page-navigation',
        domain: 'ui',
        complexity: 'Low',
        description: 'User navigation between pages with state management',
        priority: 4
      });

      flows.push({
        name: 'form-submission',
        domain: 'ui',
        complexity: 'Medium',
        description: 'Form data collection, validation, and submission',
        priority: 5
      });
    }

    // Backend-specific flows
    if (projectType === ProjectType.BACKEND_ONLY || projectType === ProjectType.FULL_STACK) {
      flows.push({
        name: 'api-request-handling',
        domain: 'api',
        complexity: 'Medium',
        description: 'API request processing from endpoint to response',
        priority: flows.length > 0 ? 6 : 1
      });

      flows.push({
        name: 'data-persistence',
        domain: 'database',
        complexity: 'Medium',
        description: 'Data validation, transformation, and storage in database',
        priority: flows.length > 0 ? 7 : 2
      });
    }

    // Mobile-specific flows
    if (projectType === ProjectType.MOBILE) {
      flows.push({
        name: 'app-launch',
        domain: 'lifecycle',
        complexity: 'Low',
        description: 'Application initialization and startup sequence',
        priority: 1
      });

      flows.push({
        name: 'offline-sync',
        domain: 'data',
        complexity: 'High',
        description: 'Data synchronization when device goes offline/online',
        priority: 2
      });

      flows.push({
        name: 'push-notification',
        domain: 'notification',
        complexity: 'Medium',
        description: 'Receiving and handling push notifications',
        priority: 3
      });
    }

    // Return top 5 flows by priority
    return flows.sort((a, b) => a.priority - b.priority).slice(0, 5);
  }
}
