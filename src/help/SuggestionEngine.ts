/**
 * Suggestion Engine - Provides context-aware suggestions based on previous answers
 */

import {
  SuggestionEngine as ISuggestionEngine,
  Suggestion,
  ProjectContext,
  RelatedChoice
} from '../types';

// Suggestion rules for common technology patterns
interface SuggestionRule {
  id: string;
  condition: (context: ProjectContext) => boolean;
  suggestions: {
    questionId: string;
    suggestedValue: string;
    reason: string;
    confidence: number;
    priority: 'high' | 'medium' | 'low';
  }[];
}

const SUGGESTION_RULES: SuggestionRule[] = [
  // Framework → Hosting suggestions
  {
    id: 'nextjs-vercel',
    condition: (ctx) => ctx.answers.get('frontend-framework') === 'Next.js',
    suggestions: [
      {
        questionId: 'hosting',
        suggestedValue: 'Vercel',
        reason: 'Vercel is built by the Next.js team and optimized for Next.js applications',
        confidence: 0.9,
        priority: 'high'
      }
    ]
  },
  {
    id: 'react-hosting',
    condition: (ctx) => ctx.answers.get('frontend-framework') === 'React',
    suggestions: [
      {
        questionId: 'hosting',
        suggestedValue: 'Vercel',
        reason: 'Vercel provides excellent support for React applications',
        confidence: 0.8,
        priority: 'medium'
      },
      {
        questionId: 'hosting',
        suggestedValue: 'Netlify',
        reason: 'Netlify is great for React SPAs with automatic deployments',
        confidence: 0.8,
        priority: 'medium'
      }
    ]
  },
  {
    id: 'vue-hosting',
    condition: (ctx) => ctx.answers.get('frontend-framework') === 'Vue',
    suggestions: [
      {
        questionId: 'hosting',
        suggestedValue: 'Netlify',
        reason: 'Netlify works well with Vue applications',
        confidence: 0.75,
        priority: 'medium'
      }
    ]
  },

  // Database → ORM/ODM suggestions
  {
    id: 'mongodb-mongoose',
    condition: (ctx) => ctx.answers.get('database-type') === 'MongoDB' || 
                        ctx.techStack.database?.type === 'MongoDB',
    suggestions: [
      {
        questionId: 'orm',
        suggestedValue: 'Mongoose',
        reason: 'Mongoose is the standard ODM for MongoDB with schema validation',
        confidence: 0.95,
        priority: 'high'
      }
    ]
  },
  {
    id: 'postgresql-prisma',
    condition: (ctx) => ctx.answers.get('database-type') === 'PostgreSQL' ||
                        ctx.techStack.database?.type === 'PostgreSQL',
    suggestions: [
      {
        questionId: 'orm',
        suggestedValue: 'Prisma',
        reason: 'Prisma works excellently with PostgreSQL and provides type-safe queries',
        confidence: 0.9,
        priority: 'high'
      },
      {
        questionId: 'orm',
        suggestedValue: 'TypeORM',
        reason: 'TypeORM is a mature ORM with great PostgreSQL support',
        confidence: 0.8,
        priority: 'medium'
      }
    ]
  },
  {
    id: 'mysql-prisma',
    condition: (ctx) => ctx.answers.get('database-type') === 'MySQL' ||
                        ctx.techStack.database?.type === 'MySQL',
    suggestions: [
      {
        questionId: 'orm',
        suggestedValue: 'Prisma',
        reason: 'Prisma provides excellent MySQL support with type safety',
        confidence: 0.85,
        priority: 'high'
      },
      {
        questionId: 'orm',
        suggestedValue: 'TypeORM',
        reason: 'TypeORM has strong MySQL support and is widely used',
        confidence: 0.8,
        priority: 'medium'
      }
    ]
  },

  // Language → Framework suggestions
  {
    id: 'typescript-backend',
    condition: (ctx) => ctx.answers.get('frontend-language') === 'TypeScript',
    suggestions: [
      {
        questionId: 'backend-language',
        suggestedValue: 'TypeScript',
        reason: 'Using TypeScript on both frontend and backend enables code sharing and consistency',
        confidence: 0.85,
        priority: 'high'
      }
    ]
  },

  // Backend framework → Database suggestions
  {
    id: 'nodejs-mongodb',
    condition: (ctx) => ctx.answers.get('backend-runtime') === 'Node.js',
    suggestions: [
      {
        questionId: 'database-type',
        suggestedValue: 'MongoDB',
        reason: 'MongoDB works seamlessly with Node.js and JavaScript/TypeScript',
        confidence: 0.75,
        priority: 'medium'
      },
      {
        questionId: 'database-type',
        suggestedValue: 'PostgreSQL',
        reason: 'PostgreSQL is a robust choice for Node.js applications',
        confidence: 0.75,
        priority: 'medium'
      }
    ]
  },
  {
    id: 'python-postgresql',
    condition: (ctx) => ctx.answers.get('backend-runtime') === 'Python',
    suggestions: [
      {
        questionId: 'database-type',
        suggestedValue: 'PostgreSQL',
        reason: 'PostgreSQL is commonly used with Python and has excellent library support',
        confidence: 0.8,
        priority: 'high'
      }
    ]
  },

  // State management suggestions based on framework
  {
    id: 'react-state-management',
    condition: (ctx) => ctx.answers.get('frontend-framework') === 'React',
    suggestions: [
      {
        questionId: 'state-management',
        suggestedValue: 'Zustand',
        reason: 'Zustand is a modern, lightweight state management solution for React',
        confidence: 0.75,
        priority: 'medium'
      },
      {
        questionId: 'state-management',
        suggestedValue: 'Redux',
        reason: 'Redux is the most popular state management solution for React',
        confidence: 0.7,
        priority: 'medium'
      }
    ]
  },
  {
    id: 'vue-pinia',
    condition: (ctx) => ctx.answers.get('frontend-framework') === 'Vue',
    suggestions: [
      {
        questionId: 'state-management',
        suggestedValue: 'Pinia',
        reason: 'Pinia is the official state management library for Vue 3',
        confidence: 0.95,
        priority: 'high'
      }
    ]
  },

  // Styling suggestions based on framework
  {
    id: 'nextjs-tailwind',
    condition: (ctx) => ctx.answers.get('frontend-framework') === 'Next.js',
    suggestions: [
      {
        questionId: 'styling',
        suggestedValue: 'Tailwind CSS',
        reason: 'Tailwind CSS works excellently with Next.js and is officially recommended',
        confidence: 0.85,
        priority: 'high'
      }
    ]
  },

  // Multi-level suggestions (if A and B then suggest C)
  {
    id: 'typescript-react-redux',
    condition: (ctx) => 
      ctx.answers.get('frontend-framework') === 'React' &&
      ctx.answers.get('frontend-language') === 'TypeScript',
    suggestions: [
      {
        questionId: 'state-management',
        suggestedValue: 'Redux',
        reason: 'Redux has excellent TypeScript support and works great with React',
        confidence: 0.8,
        priority: 'high'
      }
    ]
  },
  {
    id: 'nodejs-typescript-nestjs',
    condition: (ctx) =>
      ctx.answers.get('backend-runtime') === 'Node.js' &&
      ctx.answers.get('backend-language') === 'TypeScript',
    suggestions: [
      {
        questionId: 'backend-framework',
        suggestedValue: 'NestJS',
        reason: 'NestJS is built with TypeScript and provides excellent structure for Node.js apps',
        confidence: 0.85,
        priority: 'high'
      }
    ]
  }
];

export class SuggestionEngine implements ISuggestionEngine {
  /**
   * Get suggestions for a specific question based on project context
   */
  getSuggestions(questionId: string, context: ProjectContext): Suggestion[] {
    const suggestions: Suggestion[] = [];

    // Find all applicable rules
    for (const rule of SUGGESTION_RULES) {
      try {
        if (rule.condition(context)) {
          // Filter suggestions for the requested question
          const relevantSuggestions = rule.suggestions.filter(
            s => s.questionId === questionId
          );

          for (const ruleSuggestion of relevantSuggestions) {
            // Calculate final confidence based on context
            const confidence = this.calculateConfidence(
              {
                questionId: ruleSuggestion.questionId,
                suggestedValue: ruleSuggestion.suggestedValue,
                reason: ruleSuggestion.reason,
                confidence: ruleSuggestion.confidence
              },
              context
            );

            // Only include suggestions with reasonable confidence
            if (confidence >= 0.5) {
              suggestions.push({
                type: 'recommendation',
                message: `Consider using ${ruleSuggestion.suggestedValue}`,
                suggestedValue: ruleSuggestion.suggestedValue,
                reason: ruleSuggestion.reason,
                priority: this.mapConfidenceToPriority(confidence)
              });
            }
          }
        }
      } catch (error) {
        // Skip rules that fail to evaluate
        console.warn(`Failed to evaluate suggestion rule ${rule.id}:`, error);
      }
    }

    // Sort by priority (high > medium > low)
    return this.sortByPriority(suggestions);
  }

  /**
   * Calculate confidence score for a suggestion based on context
   */
  calculateConfidence(suggestion: RelatedChoice, context: ProjectContext): number {
    let confidence = suggestion.confidence;

    // Boost confidence if multiple related answers align
    const relatedAnswers = this.getRelatedAnswers(suggestion.questionId, context);
    if (relatedAnswers.length > 1) {
      confidence = Math.min(1.0, confidence + 0.05 * relatedAnswers.length);
    }

    // Reduce confidence if conflicting answers exist
    const conflicts = this.detectPotentialConflicts(suggestion, context);
    if (conflicts > 0) {
      confidence = Math.max(0.3, confidence - 0.1 * conflicts);
    }

    return confidence;
  }

  /**
   * Get related answers that might influence the suggestion
   */
  private getRelatedAnswers(questionId: string, context: ProjectContext): any[] {
    const related: any[] = [];
    
    // Map of related question groups
    const relatedGroups: Record<string, string[]> = {
      'hosting': ['frontend-framework', 'project-type'],
      'orm': ['database-type', 'backend-language'],
      'state-management': ['frontend-framework', 'frontend-language'],
      'styling': ['frontend-framework'],
      'backend-framework': ['backend-runtime', 'backend-language']
    };

    const relatedQuestions = relatedGroups[questionId] || [];
    for (const relatedQ of relatedQuestions) {
      const answer = context.answers.get(relatedQ);
      if (answer) {
        related.push(answer);
      }
    }

    return related;
  }

  /**
   * Detect potential conflicts with the suggestion
   */
  private detectPotentialConflicts(suggestion: RelatedChoice, context: ProjectContext): number {
    let conflicts = 0;

    // Check for known incompatibilities
    const incompatibilities: Record<string, Record<string, string[]>> = {
      'orm': {
        'Mongoose': ['PostgreSQL', 'MySQL'],
        'Prisma': ['MongoDB'] // Prisma has limited MongoDB support
      }
    };

    const questionIncompatibilities = incompatibilities[suggestion.questionId];
    if (questionIncompatibilities) {
      const valueIncompatibilities = questionIncompatibilities[suggestion.suggestedValue];
      if (valueIncompatibilities) {
        for (const incompatible of valueIncompatibilities) {
          if (context.answers.get('database-type') === incompatible ||
              context.techStack.database?.type === incompatible) {
            conflicts++;
          }
        }
      }
    }

    return conflicts;
  }

  /**
   * Map confidence score to priority level
   */
  private mapConfidenceToPriority(confidence: number): 'high' | 'medium' | 'low' {
    if (confidence >= 0.8) return 'high';
    if (confidence >= 0.6) return 'medium';
    return 'low';
  }

  /**
   * Sort suggestions by priority
   */
  private sortByPriority(suggestions: Suggestion[]): Suggestion[] {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return suggestions.sort((a, b) => 
      priorityOrder[a.priority] - priorityOrder[b.priority]
    );
  }
}
