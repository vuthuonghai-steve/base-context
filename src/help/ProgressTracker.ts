/**
 * Progress Tracker - Tracks setup progress and generates summaries
 */

import {
  ProgressTracker as IProgressTracker,
  SectionProgress,
  ProgressSummary,
  SetupSection,
  ProjectContext,
  Language
} from '../types';
import { ConflictDetector } from './ConflictDetector';
import { SuggestionEngine } from './SuggestionEngine';

// Section question mapping
const SECTION_QUESTIONS: Record<SetupSection, string[]> = {
  [SetupSection.PROJECT_INFO]: [
    'project-name',
    'project-type',
    'language'
  ],
  [SetupSection.FRONTEND]: [
    'frontend-framework',
    'frontend-version',
    'frontend-language',
    'state-management',
    'styling',
    'ui-components'
  ],
  [SetupSection.BACKEND]: [
    'backend-runtime',
    'backend-version',
    'backend-framework',
    'backend-language',
    'api-type',
    'authentication'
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

// Section names in different languages
const SECTION_NAMES: Record<Language, Record<SetupSection, string>> = {
  [Language.ENGLISH]: {
    [SetupSection.PROJECT_INFO]: 'Project Information',
    [SetupSection.FRONTEND]: 'Frontend Configuration',
    [SetupSection.BACKEND]: 'Backend Configuration',
    [SetupSection.DATABASE]: 'Database Configuration',
    [SetupSection.INFRASTRUCTURE]: 'Infrastructure & DevOps',
    [SetupSection.TEAM_CONTEXT]: 'Team Context & Requirements'
  },
  [Language.VIETNAMESE]: {
    [SetupSection.PROJECT_INFO]: 'Thông Tin Dự Án',
    [SetupSection.FRONTEND]: 'Cấu Hình Frontend',
    [SetupSection.BACKEND]: 'Cấu Hình Backend',
    [SetupSection.DATABASE]: 'Cấu Hình Database',
    [SetupSection.INFRASTRUCTURE]: 'Infrastructure & DevOps',
    [SetupSection.TEAM_CONTEXT]: 'Bối Cảnh Đội Ngũ & Yêu Cầu'
  }
};

export class ProgressTracker implements IProgressTracker {
  private answeredQuestions: Map<SetupSection, Set<string>> = new Map();
  private conflictDetector: ConflictDetector;
  private suggestionEngine: SuggestionEngine;
  private language: Language = Language.VIETNAMESE;

  constructor() {
    this.conflictDetector = new ConflictDetector();
    this.suggestionEngine = new SuggestionEngine();

    // Initialize answered questions sets for each section
    for (const section of Object.values(SetupSection)) {
      this.answeredQuestions.set(section, new Set());
    }
  }

  /**
   * Set the language for section names
   */
  setLanguage(language: Language): void {
    this.language = language;
  }

  /**
   * Track an answer for a question
   */
  trackAnswer(questionId: string, answer: any, section: SetupSection): void {
    const sectionQuestions = this.answeredQuestions.get(section);
    if (sectionQuestions) {
      sectionQuestions.add(questionId);
    }
  }

  /**
   * Get progress for a specific section
   */
  getProgress(section: SetupSection): SectionProgress {
    const totalQuestions = SECTION_QUESTIONS[section]?.length || 0;
    const answeredQuestions = this.answeredQuestions.get(section)?.size || 0;
    const percentage = totalQuestions > 0 ? (answeredQuestions / totalQuestions) * 100 : 0;

    return {
      section,
      totalQuestions,
      answeredQuestions,
      percentage: Math.round(percentage),
      isComplete: answeredQuestions >= totalQuestions
    };
  }

  /**
   * Generate a summary for a completed section
   */
  generateSummary(section: SetupSection, context: ProjectContext): ProgressSummary {
    const progress = this.getProgress(section);
    const sectionName = SECTION_NAMES[this.language][section];

    // Collect answers for this section
    const answers: Record<string, any> = {};
    const sectionQuestions = SECTION_QUESTIONS[section] || [];
    
    for (const questionId of sectionQuestions) {
      const answer = context.answers.get(questionId);
      if (answer !== undefined) {
        answers[questionId] = answer;
      }
    }

    // Detect conflicts
    const conflicts = this.conflictDetector.detectConflicts(context);

    // Generate follow-up suggestions
    const suggestions: string[] = [];
    
    // Get suggestions for upcoming questions in next sections
    const nextSections = this.getNextSections(section);
    for (const nextSection of nextSections) {
      const nextQuestions = SECTION_QUESTIONS[nextSection] || [];
      for (const questionId of nextQuestions.slice(0, 2)) { // Only first 2 questions
        const questionSuggestions = this.suggestionEngine.getSuggestions(questionId, context);
        if (questionSuggestions.length > 0) {
          const topSuggestion = questionSuggestions[0];
          if (topSuggestion.priority === 'high') {
            suggestions.push(
              `${this.formatQuestionLabel(questionId)}: ${topSuggestion.message} - ${topSuggestion.reason}`
            );
          }
        }
      }
    }

    return {
      section,
      sectionName,
      completed: progress.answeredQuestions,
      total: progress.totalQuestions,
      answers,
      conflicts,
      suggestions
    };
  }

  /**
   * Get the next sections to process
   */
  private getNextSections(currentSection: SetupSection): SetupSection[] {
    const sectionOrder = [
      SetupSection.PROJECT_INFO,
      SetupSection.FRONTEND,
      SetupSection.BACKEND,
      SetupSection.DATABASE,
      SetupSection.INFRASTRUCTURE,
      SetupSection.TEAM_CONTEXT
    ];

    const currentIndex = sectionOrder.indexOf(currentSection);
    if (currentIndex === -1 || currentIndex === sectionOrder.length - 1) {
      return [];
    }

    return sectionOrder.slice(currentIndex + 1);
  }

  /**
   * Format question ID to human-readable label
   */
  private formatQuestionLabel(questionId: string): string {
    // Convert kebab-case to Title Case
    return questionId
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  /**
   * Check if a section is complete
   */
  isSectionComplete(section: SetupSection): boolean {
    const progress = this.getProgress(section);
    return progress.isComplete;
  }

  /**
   * Get overall progress across all sections
   */
  getOverallProgress(): { completed: number; total: number; percentage: number } {
    let totalCompleted = 0;
    let totalQuestions = 0;

    for (const section of Object.values(SetupSection)) {
      const progress = this.getProgress(section);
      totalCompleted += progress.answeredQuestions;
      totalQuestions += progress.totalQuestions;
    }

    const percentage = totalQuestions > 0 ? (totalCompleted / totalQuestions) * 100 : 0;

    return {
      completed: totalCompleted,
      total: totalQuestions,
      percentage: Math.round(percentage)
    };
  }

  /**
   * Reset all tracked progress
   */
  reset(): void {
    for (const section of Object.values(SetupSection)) {
      this.answeredQuestions.set(section, new Set());
    }
  }

  /**
   * Get the current section based on answered questions
   */
  getCurrentSection(): SetupSection | null {
    const sectionOrder = [
      SetupSection.PROJECT_INFO,
      SetupSection.FRONTEND,
      SetupSection.BACKEND,
      SetupSection.DATABASE,
      SetupSection.INFRASTRUCTURE,
      SetupSection.TEAM_CONTEXT
    ];

    for (const section of sectionOrder) {
      if (!this.isSectionComplete(section)) {
        return section;
      }
    }

    return null; // All sections complete
  }
}
