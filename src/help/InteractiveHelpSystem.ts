/**
 * Interactive Help System - Main orchestrator for help functionality
 */

import {
  InteractiveHelpSystem as IInteractiveHelpSystem,
  QuestionHelp,
  Suggestion,
  ValidationResult,
  ProgressSummary,
  ProjectContext,
  SetupSection,
  Language,
  ErrorType,
  WarningType
} from '../types';
import { HELP_CONTENT_EN } from './help-content.en';
import { HELP_CONTENT_VI } from './help-content.vi';
import { SuggestionEngine } from './SuggestionEngine';
import { ConflictDetector } from './ConflictDetector';
import { ProgressTracker } from './ProgressTracker';

export class InteractiveHelpSystem implements IInteractiveHelpSystem {
  private suggestionEngine: SuggestionEngine;
  private conflictDetector: ConflictDetector;
  private progressTracker: ProgressTracker;
  private helpContentCache: Map<string, Map<string, QuestionHelp>> = new Map();

  constructor() {
    this.suggestionEngine = new SuggestionEngine();
    this.conflictDetector = new ConflictDetector();
    this.progressTracker = new ProgressTracker();
    this.initializeCache();
  }

  /**
   * Initialize help content cache
   */
  private initializeCache(): void {
    // Cache English content
    const enCache = new Map<string, QuestionHelp>();
    for (const [key, value] of Object.entries(HELP_CONTENT_EN)) {
      enCache.set(key, value);
    }
    this.helpContentCache.set(Language.ENGLISH, enCache);

    // Cache Vietnamese content
    const viCache = new Map<string, QuestionHelp>();
    for (const [key, value] of Object.entries(HELP_CONTENT_VI)) {
      viCache.set(key, value);
    }
    this.helpContentCache.set(Language.VIETNAMESE, viCache);
  }

  /**
   * Get help content for a specific question
   */
  getQuestionHelp(questionId: string, language: Language): QuestionHelp {
    // Try to get from cache for requested language
    const languageCache = this.helpContentCache.get(language);
    if (languageCache) {
      const help = languageCache.get(questionId);
      if (help) {
        return help;
      }
    }

    // Fallback to English if Vietnamese not available
    if (language === Language.VIETNAMESE) {
      const enCache = this.helpContentCache.get(Language.ENGLISH);
      if (enCache) {
        const help = enCache.get(questionId);
        if (help) {
          console.warn(`Vietnamese help not available for ${questionId}, using English fallback`);
          return help;
        }
      }
    }

    // Return empty help if not found
    console.warn(`Help content not found for question: ${questionId}`);
    return {
      title: this.formatQuestionId(questionId),
      description: 'No description available',
      options: []
    };
  }

  /**
   * Get contextual suggestions for a question
   */
  getContextualSuggestions(questionId: string, context: ProjectContext): Suggestion[] {
    return this.suggestionEngine.getSuggestions(questionId, context);
  }

  /**
   * Validate an answer and detect conflicts
   */
  validateAnswer(questionId: string, answer: any, context: ProjectContext): ValidationResult {
    const conflicts = this.conflictDetector.checkAnswer(questionId, answer, context);

    const errors = conflicts
      .filter(c => c.severity === 'error')
      .map(c => ({
        type: ErrorType.INVALID_STRUCTURE,
        file: '',
        message: c.issue,
        severity: 'error' as const
      }));

    const warnings = conflicts
      .filter(c => c.severity === 'warning' || c.severity === 'info')
      .map(c => ({
        type: WarningType.PLACEHOLDER_PRESENT,
        file: '',
        message: c.issue
      }));

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      metrics: {
        totalFiles: 0,
        totalTokens: 0,
        averageTokensPerFile: 0,
        filesExceedingLimit: 0,
        deadLinks: 0,
        missingIndexes: 0
      }
    };
  }

  /**
   * Generate progress summary for a section
   */
  generateProgressSummary(context: ProjectContext, section: SetupSection): ProgressSummary {
    // Set language for progress tracker
    const language = context.answers.get('language') || Language.VIETNAMESE;
    this.progressTracker.setLanguage(language);

    return this.progressTracker.generateSummary(section, context);
  }

  /**
   * Show detailed help for a question (console output)
   */
  showDetailedHelp(questionId: string, language: Language): void {
    const help = this.getQuestionHelp(questionId, language);

    console.log('\n' + '='.repeat(80));
    console.log(`📚 ${help.title}`);
    console.log('='.repeat(80));
    console.log(`\n${help.description}\n`);

    if (help.options && help.options.length > 0) {
      console.log('Available Options:\n');
      
      for (const option of help.options) {
        console.log(`  ${option.label}`);
        console.log(`  ${'-'.repeat(option.label.length)}`);
        console.log(`  ${option.description}\n`);

        if (option.useCases && option.useCases.length > 0) {
          console.log('  Use Cases:');
          option.useCases.forEach(useCase => console.log(`    • ${useCase}`));
          console.log('');
        }

        if (option.pros && option.pros.length > 0) {
          console.log('  Pros:');
          option.pros.forEach(pro => console.log(`    ✓ ${pro}`));
          console.log('');
        }

        if (option.cons && option.cons.length > 0) {
          console.log('  Cons:');
          option.cons.forEach(con => console.log(`    ✗ ${con}`));
          console.log('');
        }

        if (option.tags && option.tags.length > 0) {
          console.log(`  Tags: ${option.tags.join(', ')}`);
          console.log('');
        }

        console.log('');
      }
    }

    if (help.controls) {
      console.log('Controls:');
      console.log(`  ${help.controls.select}`);
      console.log(`  ${help.controls.toggleAll}`);
      console.log(`  ${help.controls.invert}`);
      console.log(`  ${help.controls.proceed}`);
      console.log('');
    }

    if (help.examples && help.examples.length > 0) {
      console.log('Examples:');
      help.examples.forEach(example => console.log(`  • ${example}`));
      console.log('');
    }

    console.log('='.repeat(80) + '\n');
  }

  /**
   * Get the progress tracker instance
   */
  getProgressTracker(): ProgressTracker {
    return this.progressTracker;
  }

  /**
   * Get the suggestion engine instance
   */
  getSuggestionEngine(): SuggestionEngine {
    return this.suggestionEngine;
  }

  /**
   * Get the conflict detector instance
   */
  getConflictDetector(): ConflictDetector {
    return this.conflictDetector;
  }

  /**
   * Format question ID to human-readable title
   */
  private formatQuestionId(questionId: string): string {
    return questionId
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
}

// Export singleton instance
export const helpSystem = new InteractiveHelpSystem();
