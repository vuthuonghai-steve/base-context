/**
 * CLI Interface - Collects user input and presents output
 */

import inquirer from 'inquirer';
import chalk from 'chalk';
import {
  ProjectInfo,
  GenerationResult,
  ProjectType,
  Language,
  TeamSize,
  ExperienceLevel,
  DevelopmentPace,
  SecurityLevel,
  PerformanceLevel,
  ComplianceRequirement,
  TechStack,
  FrontendStack,
  BackendStack,
  DatabaseStack,
  InfrastructureStack,
  DocumentationGeneratorError,
  ErrorCategory,
  SetupSection,
  ProjectContext,
  Conflict
} from '../../types';
import { helpSystem } from '../../help/InteractiveHelpSystem';
import { ProgressTracker } from '../../help/ProgressTracker';
import { ConflictDetector } from '../../help/ConflictDetector';

export interface CLIInterface {
  collectProjectInfo(): Promise<ProjectInfo>;
  displayProgress(phase: string, status: string): void;
  presentOutput(result: GenerationResult): void;
  handleError(error: Error): void;
}

export class CLI implements CLIInterface {
  private progressTracker: ProgressTracker;
  private conflictDetector: ConflictDetector;
  private projectContext: ProjectContext;

  constructor() {
    this.progressTracker = new ProgressTracker();
    this.conflictDetector = new ConflictDetector();
    this.projectContext = {
      answers: new Map(),
      techStack: {}
    };
  }

  /**
   * Collect project information through interactive prompts
   */
  async collectProjectInfo(): Promise<ProjectInfo> {
    console.log('\n' + chalk.bold.cyan('🚀 AI Documentation Generator') + '\n');
    console.log(chalk.gray('Let\'s gather information about your project...'));
    console.log(chalk.gray('Type "?" at any prompt for detailed help\n'));

    try {
      // Project name and type
      console.log(chalk.bold.yellow('\n📝 Project Information\n'));
      
      // Project name
      this.displayQuestionHelp('project-name', Language.VIETNAMESE);
      const { name } = await inquirer.prompt([
        {
          type: 'input',
          name: 'name',
          message: 'Project name:',
          validate: (input: string) => {
            if (!input || input.trim().length === 0) {
              return 'Project name is required';
            }
            if (input.length > 100) {
              return 'Project name must be less than 100 characters';
            }
            if (!/^[a-zA-Z0-9-_\s]+$/.test(input)) {
              return 'Project name can only contain letters, numbers, spaces, hyphens, and underscores';
            }
            return true;
          }
        }
      ]);
      this.trackAnswer('project-name', name, SetupSection.PROJECT_INFO);

      // Project type
      this.displayQuestionHelp('project-type', Language.VIETNAMESE);
      this.displaySuggestions('project-type');
      const { type } = await inquirer.prompt([
        {
          type: 'list',
          name: 'type',
          message: 'Project type:',
          choices: [
            { name: 'Full-stack (Frontend + Backend)', value: ProjectType.FULL_STACK },
            { name: 'Frontend only', value: ProjectType.FRONTEND_ONLY },
            { name: 'Backend only', value: ProjectType.BACKEND_ONLY },
            { name: 'Mobile application', value: ProjectType.MOBILE },
            { name: 'Desktop application', value: ProjectType.DESKTOP }
          ]
        }
      ]);
      this.trackAnswer('project-type', type, SetupSection.PROJECT_INFO);
      this.projectContext.projectType = type;

      // Documentation language
      this.displayQuestionHelp('language', Language.VIETNAMESE);
      const { language } = await inquirer.prompt([
        {
          type: 'list',
          name: 'language',
          message: 'Documentation language:',
          choices: [
            { name: 'Tiếng Việt (Vietnamese)', value: Language.VIETNAMESE },
            { name: 'English', value: Language.ENGLISH }
          ],
          default: Language.VIETNAMESE
        }
      ]);
      this.trackAnswer('language', language, SetupSection.PROJECT_INFO);

      // Show progress summary for project info section
      this.displayProgressSummary(SetupSection.PROJECT_INFO);

      const basicInfo = { name, type, language };

      // Collect tech stack based on project type
      const techStack = await this.collectTechStack(basicInfo.type);

      // Team context
      console.log(chalk.bold.yellow('\n👥 Team Context\n'));
      
      // Team size
      this.displayQuestionHelp('team-size', basicInfo.language);
      this.displaySuggestions('team-size');
      const { size } = await inquirer.prompt([
        {
          type: 'list',
          name: 'size',
          message: 'Team size:',
          choices: [
            { name: 'Solo developer', value: TeamSize.SOLO },
            { name: 'Small team (2-5)', value: TeamSize.SMALL },
            { name: 'Medium team (6-10)', value: TeamSize.MEDIUM },
            { name: 'Large team (10+)', value: TeamSize.LARGE }
          ]
        }
      ]);
      this.trackAnswer('team-size', size, SetupSection.TEAM_CONTEXT);

      // Experience level
      this.displayQuestionHelp('experience-level', basicInfo.language);
      this.displaySuggestions('experience-level');
      const { experienceLevel } = await inquirer.prompt([
        {
          type: 'list',
          name: 'experienceLevel',
          message: 'Team experience level:',
          choices: [
            { name: 'Junior developers', value: ExperienceLevel.JUNIOR },
            { name: 'Mixed experience', value: ExperienceLevel.MIXED },
            { name: 'Senior developers', value: ExperienceLevel.SENIOR }
          ]
        }
      ]);
      this.trackAnswer('experience-level', experienceLevel, SetupSection.TEAM_CONTEXT);

      // Development pace
      this.displayQuestionHelp('development-pace', basicInfo.language);
      this.displaySuggestions('development-pace');
      const { developmentPace } = await inquirer.prompt([
        {
          type: 'list',
          name: 'developmentPace',
          message: 'Development pace:',
          choices: [
            { name: 'Rapid prototyping', value: DevelopmentPace.RAPID_PROTOTYPE },
            { name: 'Production-grade development', value: DevelopmentPace.PRODUCTION_GRADE },
            { name: 'Maintenance mode', value: DevelopmentPace.MAINTENANCE }
          ]
        }
      ]);
      this.trackAnswer('development-pace', developmentPace, SetupSection.TEAM_CONTEXT);

      const teamContext = { size, experienceLevel, developmentPace };

      // Project constraints
      console.log(chalk.bold.yellow('\n🔒 Project Constraints\n'));
      
      // Security requirements
      this.displayQuestionHelp('security-requirements', basicInfo.language);
      this.displaySuggestions('security-requirements');
      const { security } = await inquirer.prompt([
        {
          type: 'list',
          name: 'security',
          message: 'Security requirements:',
          choices: [
            { name: 'Standard security', value: SecurityLevel.STANDARD },
            { name: 'High security', value: SecurityLevel.HIGH }
          ]
        }
      ]);
      this.trackAnswer('security-requirements', security, SetupSection.TEAM_CONTEXT);

      // Performance requirements
      this.displayQuestionHelp('performance-requirements', basicInfo.language);
      this.displaySuggestions('performance-requirements');
      const { performance } = await inquirer.prompt([
        {
          type: 'list',
          name: 'performance',
          message: 'Performance requirements:',
          choices: [
            { name: 'Standard performance', value: PerformanceLevel.STANDARD },
            { name: 'High traffic', value: PerformanceLevel.HIGH_TRAFFIC },
            { name: 'Real-time requirements', value: PerformanceLevel.REAL_TIME }
          ]
        }
      ]);
      this.trackAnswer('performance-requirements', performance, SetupSection.TEAM_CONTEXT);

      // Compliance requirements
      this.displayQuestionHelp('compliance', basicInfo.language);
      const { compliance } = await inquirer.prompt([
        {
          type: 'checkbox',
          name: 'compliance',
          message: 'Compliance requirements (select all that apply):',
          choices: [
            { name: 'None', value: ComplianceRequirement.NONE },
            { name: 'GDPR (EU data protection)', value: ComplianceRequirement.GDPR },
            { name: 'HIPAA (Healthcare)', value: ComplianceRequirement.HIPAA },
            { name: 'SOC2 (Security controls)', value: ComplianceRequirement.SOC2 }
          ]
        }
      ]);
      this.trackAnswer('compliance', compliance, SetupSection.TEAM_CONTEXT);

      // Show progress summary for team context section
      this.displayProgressSummary(SetupSection.TEAM_CONTEXT);

      const constraints = { security, performance, compliance };

      // Handle compliance - if NONE is selected, clear other selections
      let complianceList = constraints.compliance as ComplianceRequirement[];
      if (complianceList.includes(ComplianceRequirement.NONE)) {
        complianceList = [ComplianceRequirement.NONE];
      }

      // Display final comprehensive summary and get confirmation
      const confirmed = await this.displayFinalSummary();
      if (!confirmed) {
        // User wants to restart - recursively call collectProjectInfo
        return this.collectProjectInfo();
      }

      const projectInfo: ProjectInfo = {
        name: basicInfo.name.trim(),
        type: basicInfo.type,
        language: basicInfo.language,
        techStack,
        teamContext: {
          size: teamContext.size,
          experienceLevel: teamContext.experienceLevel,
          developmentPace: teamContext.developmentPace
        },
        constraints: {
          security: constraints.security,
          performance: constraints.performance,
          compliance: complianceList
        }
      };

      console.log('\n' + chalk.green('✅ Project information collected successfully!') + '\n');
      return projectInfo;

    } catch (error) {
      if (error instanceof Error) {
        throw new DocumentationGeneratorError(
          `Failed to collect project information: ${error.message}`,
          ErrorCategory.INPUT_VALIDATION,
          false,
          error
        );
      }
      throw error;
    }
  }

  /**
   * Display help for a question
   */
  private displayQuestionHelp(questionId: string, language: Language): void {
    const help = helpSystem.getQuestionHelp(questionId, language);
    
    console.log('\n' + chalk.bold.blue('❓ ' + help.title));
    console.log(chalk.gray(help.description) + '\n');

    if (help.options && help.options.length > 0) {
      console.log(chalk.bold('Available options:'));
      help.options.forEach(option => {
        console.log(chalk.cyan(`\n  ${option.label}:`));
        console.log(chalk.gray(`    ${option.description}`));
        
        if (option.useCases && option.useCases.length > 0) {
          console.log(chalk.gray('    Use cases: ' + option.useCases.join(', ')));
        }
        
        if (option.pros && option.pros.length > 0) {
          console.log(chalk.green('    ✓ ' + option.pros.join('\n    ✓ ')));
        }
        
        if (option.cons && option.cons.length > 0) {
          console.log(chalk.yellow('    ⚠ ' + option.cons.join('\n    ⚠ ')));
        }
      });
    }

    if (help.controls) {
      console.log('\n' + chalk.bold('Controls:'));
      console.log(chalk.gray(`  ${help.controls.select}`));
      console.log(chalk.gray(`  ${help.controls.toggleAll}`));
      console.log(chalk.gray(`  ${help.controls.invert}`));
      console.log(chalk.gray(`  ${help.controls.proceed}`));
    }

    console.log('');
  }

  /**
   * Display contextual suggestions
   */
  private displaySuggestions(questionId: string): void {
    const suggestions = helpSystem.getContextualSuggestions(questionId, this.projectContext);
    
    if (suggestions.length === 0) return;

    console.log(chalk.bold.cyan('\n💡 Suggestions:'));
    suggestions.forEach(suggestion => {
      const icon = suggestion.type === 'recommendation' ? '✓' : 
                   suggestion.type === 'warning' ? '⚠' : 'ℹ';
      const color = suggestion.type === 'recommendation' ? chalk.green :
                    suggestion.type === 'warning' ? chalk.yellow : chalk.blue;
      
      console.log(color(`  ${icon} ${suggestion.message}`));
      if (suggestion.reason) {
        console.log(chalk.gray(`     ${suggestion.reason}`));
      }
    });
    console.log('');
  }

  /**
   * Display conflicts
   */
  private displayConflicts(conflicts: Conflict[]): void {
    if (conflicts.length === 0) return;

    console.log(chalk.bold.red('\n⚠️  Conflicts Detected:'));
    conflicts.forEach(conflict => {
      const icon = conflict.severity === 'error' ? '❌' : 
                   conflict.severity === 'warning' ? '⚠️' : 'ℹ️';
      const color = conflict.severity === 'error' ? chalk.red :
                    conflict.severity === 'warning' ? chalk.yellow : chalk.blue;
      
      console.log(color(`  ${icon} ${conflict.issue}`));
      console.log(chalk.gray(`     ${conflict.question1Label}: ${conflict.answer1}`));
      console.log(chalk.gray(`     ${conflict.question2Label}: ${conflict.answer2}`));
      console.log(chalk.cyan(`     → ${conflict.suggestion}`));
    });
    console.log('');
  }

  /**
   * Display progress summary
   */
  private displayProgressSummary(section: SetupSection): void {
    const summary = this.progressTracker.generateSummary(section, this.projectContext);
    
    console.log('\n' + chalk.bold.cyan('═'.repeat(80)));
    console.log(chalk.bold.cyan(`📊 ${summary.sectionName} - Complete`));
    console.log(chalk.bold.cyan('═'.repeat(80)));
    
    console.log(chalk.gray(`\nProgress: ${summary.completed}/${summary.total} questions answered\n`));
    
    console.log(chalk.bold('Collected Information:'));
    Object.entries(summary.answers).forEach(([key, value]) => {
      const displayValue = Array.isArray(value) ? value.join(', ') : value;
      console.log(chalk.gray(`  • ${key}: `) + chalk.white(displayValue));
    });

    if (summary.conflicts.length > 0) {
      this.displayConflicts(summary.conflicts);
    }

    if (summary.suggestions.length > 0) {
      console.log(chalk.bold.cyan('\n💡 Recommendations:'));
      summary.suggestions.forEach(suggestion => {
        console.log(chalk.gray(`  • ${suggestion}`));
      });
    }

    console.log(chalk.bold.cyan('\n' + '═'.repeat(80) + '\n'));
  }

  /**
   * Display final comprehensive summary
   */
  private async displayFinalSummary(): Promise<boolean> {
    console.log('\n' + chalk.bold.cyan('═'.repeat(80)));
    console.log(chalk.bold.cyan('📋 Final Configuration Summary'));
    console.log(chalk.bold.cyan('═'.repeat(80) + '\n'));

    // Display all collected information
    console.log(chalk.bold('Project Information:'));
    this.projectContext.answers.forEach((value, key) => {
      const displayValue = Array.isArray(value) ? value.join(', ') : value;
      console.log(chalk.gray(`  • ${key}: `) + chalk.white(displayValue));
    });

    // Check for any remaining conflicts
    const allConflicts = this.conflictDetector.detectConflicts(this.projectContext);
    if (allConflicts.length > 0) {
      this.displayConflicts(allConflicts);
    }

    console.log(chalk.bold.cyan('\n' + '═'.repeat(80) + '\n'));

    // Ask for confirmation
    const { confirmed } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'confirmed',
        message: 'Does this configuration look correct?',
        default: true
      }
    ]);

    if (!confirmed) {
      const { action } = await inquirer.prompt([
        {
          type: 'list',
          name: 'action',
          message: 'What would you like to do?',
          choices: [
            { name: 'Start over', value: 'restart' },
            { name: 'Cancel', value: 'cancel' }
          ]
        }
      ]);

      if (action === 'restart') {
        this.projectContext.answers.clear();
        this.projectContext.techStack = {};
        return false;
      } else {
        throw new DocumentationGeneratorError(
          'Configuration cancelled by user',
          ErrorCategory.INPUT_VALIDATION,
          false
        );
      }
    }

    return true;
  }

  /**
   * Track answer and check for conflicts
   */
  private trackAnswer(questionId: string, answer: any, section: SetupSection): void {
    this.projectContext.answers.set(questionId, answer);
    this.progressTracker.trackAnswer(questionId, answer, section);

    // Check for real-time conflicts
    const conflicts = this.conflictDetector.checkAnswer(questionId, answer, this.projectContext);
    if (conflicts.length > 0) {
      this.displayConflicts(conflicts);
    }
  }

  /**
   * Collect tech stack information based on project type
   */
  private async collectTechStack(projectType: ProjectType): Promise<TechStack> {
    const techStack: TechStack = {};

    // Frontend stack (for frontend-only, full-stack, mobile, desktop)
    if (
      projectType === ProjectType.FRONTEND_ONLY ||
      projectType === ProjectType.FULL_STACK ||
      projectType === ProjectType.MOBILE ||
      projectType === ProjectType.DESKTOP
    ) {
      console.log(chalk.bold.yellow('\n🎨 Frontend Stack\n'));

      // Frontend framework
      this.displayQuestionHelp('frontend-framework', Language.VIETNAMESE);
      this.displaySuggestions('frontend-framework');
      const { framework } = await inquirer.prompt([
        {
          type: 'list',
          name: 'framework',
          message: 'Frontend framework:',
          choices: ['React', 'Vue', 'Angular', 'Next.js', 'Nuxt.js', 'Svelte', 'Other']
        }
      ]);
      this.trackAnswer('frontend-framework', framework, SetupSection.FRONTEND);
      this.projectContext.techStack.frontend = { ...this.projectContext.techStack.frontend, framework } as any;

      // Framework version
      const { version } = await inquirer.prompt([
        {
          type: 'input',
          name: 'version',
          message: 'Framework version (optional):',
          default: ''
        }
      ]);
      if (version) {
        this.trackAnswer('frontend-version', version, SetupSection.FRONTEND);
      }

      // Frontend language
      this.displayQuestionHelp('frontend-language', Language.VIETNAMESE);
      this.displaySuggestions('frontend-language');
      const { language } = await inquirer.prompt([
        {
          type: 'list',
          name: 'language',
          message: 'Frontend language:',
          choices: ['TypeScript', 'JavaScript']
        }
      ]);
      this.trackAnswer('frontend-language', language, SetupSection.FRONTEND);

      // State management
      this.displayQuestionHelp('state-management', Language.VIETNAMESE);
      this.displaySuggestions('state-management');
      const { stateManagement } = await inquirer.prompt([
        {
          type: 'input',
          name: 'stateManagement',
          message: 'State management (e.g., Redux, Zustand, Pinia):',
          default: ''
        }
      ]);
      if (stateManagement) {
        this.trackAnswer('state-management', stateManagement, SetupSection.FRONTEND);
      }

      // Styling approach
      this.displayQuestionHelp('styling', Language.VIETNAMESE);
      this.displaySuggestions('styling');
      const { styling } = await inquirer.prompt([
        {
          type: 'list',
          name: 'styling',
          message: 'Styling approach:',
          choices: ['CSS Modules', 'Tailwind CSS', 'Styled Components', 'SASS/SCSS', 'CSS-in-JS', 'Other']
        }
      ]);
      this.trackAnswer('styling', styling, SetupSection.FRONTEND);

      // UI component library
      const { uiComponents } = await inquirer.prompt([
        {
          type: 'input',
          name: 'uiComponents',
          message: 'UI component library (optional):',
          default: ''
        }
      ]);
      if (uiComponents) {
        this.trackAnswer('ui-library', uiComponents, SetupSection.FRONTEND);
      }

      // Show progress summary for frontend section
      this.displayProgressSummary(SetupSection.FRONTEND);

      techStack.frontend = {
        framework,
        version: version || undefined,
        language,
        stateManagement: stateManagement || undefined,
        styling,
        uiComponents: uiComponents || undefined
      };
    }

    // Backend stack (for backend-only, full-stack)
    if (
      projectType === ProjectType.BACKEND_ONLY ||
      projectType === ProjectType.FULL_STACK
    ) {
      console.log(chalk.bold.yellow('\n⚙️  Backend Stack\n'));

      // Backend runtime
      this.displayQuestionHelp('backend-runtime', Language.VIETNAMESE);
      this.displaySuggestions('backend-runtime');
      const { runtime } = await inquirer.prompt([
        {
          type: 'list',
          name: 'runtime',
          message: 'Backend runtime:',
          choices: ['Node.js', 'Python', 'Go', 'Java', 'Ruby', '.NET', 'PHP', 'Other']
        }
      ]);
      this.trackAnswer('backend-runtime', runtime, SetupSection.BACKEND);

      // Runtime version
      const { runtimeVersion } = await inquirer.prompt([
        {
          type: 'input',
          name: 'runtimeVersion',
          message: 'Runtime version (optional):',
          default: ''
        }
      ]);
      if (runtimeVersion) {
        this.trackAnswer('backend-version', runtimeVersion, SetupSection.BACKEND);
      }

      // Backend framework
      this.displayQuestionHelp('backend-framework', Language.VIETNAMESE);
      this.displaySuggestions('backend-framework');
      const { framework } = await inquirer.prompt([
        {
          type: 'input',
          name: 'framework',
          message: 'Backend framework (e.g., Express, FastAPI, Django):',
          validate: (input: string) => {
            if (!input || input.trim().length === 0) {
              return 'Backend framework is required';
            }
            return true;
          }
        }
      ]);
      this.trackAnswer('backend-framework', framework, SetupSection.BACKEND);

      // Backend language
      this.displayQuestionHelp('backend-language', Language.VIETNAMESE);
      this.displaySuggestions('backend-language');
      const { language } = await inquirer.prompt([
        {
          type: 'input',
          name: 'language',
          message: 'Backend language:',
          validate: (input: string) => {
            if (!input || input.trim().length === 0) {
              return 'Backend language is required';
            }
            return true;
          }
        }
      ]);
      this.trackAnswer('backend-language', language, SetupSection.BACKEND);

      // Database
      this.displayQuestionHelp('database', Language.VIETNAMESE);
      this.displaySuggestions('database');
      const { database } = await inquirer.prompt([
        {
          type: 'input',
          name: 'database',
          message: 'Primary database:',
          validate: (input: string) => {
            if (!input || input.trim().length === 0) {
              return 'Database is required';
            }
            return true;
          }
        }
      ]);
      this.trackAnswer('database', database, SetupSection.DATABASE);
      this.projectContext.techStack.database = { type: database } as any;

      // ORM/ODM
      this.displayQuestionHelp('orm', Language.VIETNAMESE);
      this.displaySuggestions('orm');
      const { orm } = await inquirer.prompt([
        {
          type: 'input',
          name: 'orm',
          message: 'ORM/ODM (optional):',
          default: ''
        }
      ]);
      if (orm) {
        this.trackAnswer('orm', orm, SetupSection.DATABASE);
      }

      // Authentication
      const { authentication } = await inquirer.prompt([
        {
          type: 'input',
          name: 'authentication',
          message: 'Authentication method (e.g., JWT, OAuth, Session):',
          validate: (input: string) => {
            if (!input || input.trim().length === 0) {
              return 'Authentication method is required';
            }
            return true;
          }
        }
      ]);
      this.trackAnswer('authentication', authentication, SetupSection.BACKEND);

      // API type
      this.displayQuestionHelp('api-type', Language.VIETNAMESE);
      this.displaySuggestions('api-type');
      const { apiType } = await inquirer.prompt([
        {
          type: 'list',
          name: 'apiType',
          message: 'API type:',
          choices: ['REST', 'GraphQL', 'gRPC']
        }
      ]);
      this.trackAnswer('api-type', apiType, SetupSection.BACKEND);

      // Show progress summary for backend section
      this.displayProgressSummary(SetupSection.BACKEND);

      techStack.backend = {
        runtime,
        version: runtimeVersion || undefined,
        framework,
        language,
        database,
        orm: orm || undefined,
        authentication,
        apiType
      };

      // Database stack
      const { dbVersion } = await inquirer.prompt([
        {
          type: 'input',
          name: 'dbVersion',
          message: 'Database version (optional):',
          default: ''
        }
      ]);

      techStack.database = {
        type: database,
        version: dbVersion || undefined,
        orm: orm || undefined
      };
    }

    // Infrastructure (for all project types)
    console.log(chalk.bold.yellow('\n🚀 Infrastructure\n'));

    // Hosting platform
    this.displayQuestionHelp('hosting', Language.VIETNAMESE);
    this.displaySuggestions('hosting');
    const { hosting } = await inquirer.prompt([
      {
        type: 'input',
        name: 'hosting',
        message: 'Hosting platform (e.g., AWS, Vercel, Heroku):',
        validate: (input: string) => {
          if (!input || input.trim().length === 0) {
            return 'Hosting platform is required';
          }
          return true;
        }
      }
    ]);
    this.trackAnswer('hosting', hosting, SetupSection.INFRASTRUCTURE);

    // CI/CD platform
    this.displayQuestionHelp('cicd', Language.VIETNAMESE);
    this.displaySuggestions('cicd');
    const { cicd } = await inquirer.prompt([
      {
        type: 'input',
        name: 'cicd',
        message: 'CI/CD platform (optional):',
        default: ''
      }
    ]);
    if (cicd) {
      this.trackAnswer('cicd', cicd, SetupSection.INFRASTRUCTURE);
    }

    // Monitoring tools
    this.displayQuestionHelp('monitoring', Language.VIETNAMESE);
    const { monitoring } = await inquirer.prompt([
      {
        type: 'input',
        name: 'monitoring',
        message: 'Monitoring tools (optional):',
        default: ''
      }
    ]);
    if (monitoring) {
      this.trackAnswer('monitoring', monitoring, SetupSection.INFRASTRUCTURE);
    }

    // Logging tools
    this.displayQuestionHelp('logging', Language.VIETNAMESE);
    const { logging } = await inquirer.prompt([
      {
        type: 'input',
        name: 'logging',
        message: 'Logging tools (optional):',
        default: ''
      }
    ]);
    if (logging) {
      this.trackAnswer('logging', logging, SetupSection.INFRASTRUCTURE);
    }

    // Show progress summary for infrastructure section
    this.displayProgressSummary(SetupSection.INFRASTRUCTURE);

    techStack.infrastructure = {
      hosting,
      cicd: cicd || undefined,
      monitoring: monitoring || undefined,
      logging: logging || undefined
    };

    return techStack;
  }

  /**
   * Display progress with visual indicators
   */
  displayProgress(phase: string, status: string): void {
    const timestamp = new Date().toLocaleTimeString();
    const symbols: Record<string, string> = {
      start: '▶️',
      progress: '⏳',
      complete: '✅',
      error: '❌',
      warning: '⚠️'
    };

    // Determine symbol based on status keywords
    let symbol = '📝';
    if (status.toLowerCase().includes('start')) symbol = symbols.start;
    else if (status.toLowerCase().includes('progress') || status.toLowerCase().includes('processing')) symbol = symbols.progress;
    else if (status.toLowerCase().includes('complete') || status.toLowerCase().includes('done')) symbol = symbols.complete;
    else if (status.toLowerCase().includes('error') || status.toLowerCase().includes('fail')) symbol = symbols.error;
    else if (status.toLowerCase().includes('warning')) symbol = symbols.warning;

    console.log(`${symbol} [${timestamp}] ${phase}: ${status}`);
  }

  /**
   * Present generation results in a formatted way
   */
  presentOutput(result: GenerationResult): void {
    console.log('\n' + '='.repeat(80));
    console.log('📊 DOCUMENTATION GENERATION COMPLETE');
    console.log('='.repeat(80) + '\n');

    // Summary
    console.log('📋 Summary:');
    console.log(`   Project: ${result.summary.projectName}`);
    console.log(`   Type: ${result.summary.projectType}`);
    console.log(`   Files Generated: ${result.summary.filesGenerated}`);
    console.log(`   Directories Created: ${result.summary.directoriesCreated}`);
    console.log(`   Total Lines: ${result.summary.totalLines.toLocaleString()}`);
    console.log(`   Total Tokens: ${result.summary.totalTokens.toLocaleString()}`);
    console.log('');

    // Validation results
    if (result.validation.errors.length > 0) {
      console.log('❌ Validation Errors:');
      result.validation.errors.forEach(error => {
        console.log(`   - [${error.severity.toUpperCase()}] ${error.file}: ${error.message}`);
      });
      console.log('');
    }

    if (result.validation.warnings.length > 0) {
      console.log('⚠️  Validation Warnings:');
      result.validation.warnings.forEach(warning => {
        console.log(`   - ${warning.file}: ${warning.message}`);
      });
      console.log('');
    }

    // Generated files
    console.log('📄 Generated Files:');
    result.files.forEach(file => {
      const statusIcon = file.status === 'complete' ? '✅' : 
                        file.status === 'needs-review' ? '⚠️' : '📝';
      console.log(`   ${statusIcon} ${file.path}`);
      console.log(`      Lines: ${file.lines}, Tokens: ${file.tokens}, Status: ${file.status}`);
    });
    console.log('');

    // Next steps
    if (result.nextSteps.length > 0) {
      console.log('🎯 Next Steps:');
      result.nextSteps
        .sort((a, b) => a.order - b.order)
        .forEach(step => {
          const priorityIcon = step.priority === 'required' ? '🔴' :
                              step.priority === 'recommended' ? '🟡' : '🟢';
          console.log(`   ${step.order}. ${priorityIcon} ${step.description}`);
          if (step.file) {
            console.log(`      File: ${step.file}`);
          }
        });
      console.log('');
    }

    // Validation metrics
    console.log('📈 Validation Metrics:');
    console.log(`   Total Files: ${result.validation.metrics.totalFiles}`);
    console.log(`   Total Tokens: ${result.validation.metrics.totalTokens.toLocaleString()}`);
    console.log(`   Average Tokens/File: ${Math.round(result.validation.metrics.averageTokensPerFile)}`);
    console.log(`   Files Exceeding Limit: ${result.validation.metrics.filesExceedingLimit}`);
    console.log(`   Dead Links: ${result.validation.metrics.deadLinks}`);
    console.log(`   Missing Indexes: ${result.validation.metrics.missingIndexes}`);
    console.log('');

    console.log('='.repeat(80));
    console.log('✨ Documentation generation complete! Review the files and follow the next steps.');
    console.log('='.repeat(80) + '\n');
  }

  /**
   * Handle errors gracefully with detailed information
   */
  handleError(error: Error): void {
    console.error('\n' + '='.repeat(80));
    console.error('❌ ERROR OCCURRED');
    console.error('='.repeat(80) + '\n');

    if (error instanceof DocumentationGeneratorError) {
      console.error(`Category: ${error.category}`);
      console.error(`Recoverable: ${error.recoverable ? 'Yes' : 'No'}`);
      console.error(`Message: ${error.message}`);
      
      if (error.context) {
        console.error('\nContext:');
        console.error(JSON.stringify(error.context, null, 2));
      }
    } else {
      console.error(`Error: ${error.message}`);
      if (error.stack) {
        console.error('\nStack trace:');
        console.error(error.stack);
      }
    }

    console.error('\n' + '='.repeat(80));
    console.error('Please fix the error and try again.');
    console.error('='.repeat(80) + '\n');

    process.exit(1);
  }
}
