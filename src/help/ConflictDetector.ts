/**
 * Conflict Detector - Detects and warns about conflicting technology choices
 */

import {
  ConflictDetector as IConflictDetector,
  Conflict,
  ProjectContext,
  ProjectType
} from '../types';

// Conflict detection rules
interface ConflictRule {
  id: string;
  check: (context: ProjectContext) => boolean;
  conflict: {
    question1Id: string;
    question1Label: string;
    question2Id: string;
    question2Label: string;
    issue: string;
    severity: 'error' | 'warning' | 'info';
    suggestion: string;
  };
}

const CONFLICT_RULES: ConflictRule[] = [
  // Database-ORM mismatches
  {
    id: 'mongodb-prisma',
    check: (ctx) => {
      const dbType = ctx.answers.get('database-type') || ctx.techStack.database?.type;
      const orm = ctx.answers.get('orm') || ctx.techStack.database?.orm;
      return dbType === 'MongoDB' && orm === 'Prisma';
    },
    conflict: {
      question1Id: 'database-type',
      question1Label: 'Database Type',
      question2Id: 'orm',
      question2Label: 'ORM/ODM',
      issue: 'Prisma has limited MongoDB support. It primarily supports SQL databases.',
      severity: 'warning',
      suggestion: 'Consider using Mongoose for MongoDB or switch to PostgreSQL/MySQL for Prisma'
    }
  },
  {
    id: 'postgresql-mongoose',
    check: (ctx) => {
      const dbType = ctx.answers.get('database-type') || ctx.techStack.database?.type;
      const orm = ctx.answers.get('orm') || ctx.techStack.database?.orm;
      return (dbType === 'PostgreSQL' || dbType === 'MySQL') && orm === 'Mongoose';
    },
    conflict: {
      question1Id: 'database-type',
      question1Label: 'Database Type',
      question2Id: 'orm',
      question2Label: 'ORM/ODM',
      issue: 'Mongoose is designed for MongoDB (NoSQL), not for SQL databases like PostgreSQL or MySQL.',
      severity: 'error',
      suggestion: 'Use Prisma, TypeORM, or Sequelize for SQL databases, or switch to MongoDB for Mongoose'
    }
  },

  // Missing dependencies
  {
    id: 'orm-without-database',
    check: (ctx) => {
      const orm = ctx.answers.get('orm') || ctx.techStack.database?.orm;
      const dbType = ctx.answers.get('database-type') || ctx.techStack.database?.type;
      return orm && !dbType;
    },
    conflict: {
      question1Id: 'orm',
      question1Label: 'ORM/ODM',
      question2Id: 'database-type',
      question2Label: 'Database Type',
      issue: 'ORM/ODM selected without a database.',
      severity: 'error',
      suggestion: 'Please select a database first or remove the ORM/ODM selection'
    }
  },
  {
    id: 'state-management-without-frontend',
    check: (ctx) => {
      const stateManagement = ctx.answers.get('state-management') || ctx.techStack.frontend?.stateManagement;
      const framework = ctx.answers.get('frontend-framework') || ctx.techStack.frontend?.framework;
      return stateManagement && !framework;
    },
    conflict: {
      question1Id: 'state-management',
      question1Label: 'State Management',
      question2Id: 'frontend-framework',
      question2Label: 'Frontend Framework',
      issue: 'State management library selected without a frontend framework.',
      severity: 'error',
      suggestion: 'Please select a frontend framework first or remove the state management selection'
    }
  },

  // Platform mismatches
  {
    id: 'mobile-web-framework',
    check: (ctx) => {
      const projectType = ctx.projectType || ctx.answers.get('project-type');
      const framework = ctx.answers.get('frontend-framework') || ctx.techStack.frontend?.framework;
      return projectType === ProjectType.MOBILE && 
             framework && 
             !['React Native', 'Flutter', 'Ionic'].includes(framework);
    },
    conflict: {
      question1Id: 'project-type',
      question1Label: 'Project Type',
      question2Id: 'frontend-framework',
      question2Label: 'Frontend Framework',
      issue: 'Selected framework is not typically used for mobile development.',
      severity: 'warning',
      suggestion: 'Consider using React Native, Flutter, or Ionic for mobile applications'
    }
  },
  {
    id: 'backend-only-frontend-framework',
    check: (ctx) => {
      const projectType = ctx.projectType || ctx.answers.get('project-type');
      const framework = ctx.answers.get('frontend-framework') || ctx.techStack.frontend?.framework;
      return projectType === ProjectType.BACKEND_ONLY && framework;
    },
    conflict: {
      question1Id: 'project-type',
      question1Label: 'Project Type',
      question2Id: 'frontend-framework',
      question2Label: 'Frontend Framework',
      issue: 'Frontend framework selected for a backend-only project.',
      severity: 'warning',
      suggestion: 'Backend-only projects typically don\'t need a frontend framework'
    }
  },
  {
    id: 'frontend-only-backend-framework',
    check: (ctx) => {
      const projectType = ctx.projectType || ctx.answers.get('project-type');
      const framework = ctx.answers.get('backend-framework') || ctx.techStack.backend?.framework;
      return projectType === ProjectType.FRONTEND_ONLY && framework;
    },
    conflict: {
      question1Id: 'project-type',
      question1Label: 'Project Type',
      question2Id: 'backend-framework',
      question2Label: 'Backend Framework',
      issue: 'Backend framework selected for a frontend-only project.',
      severity: 'warning',
      suggestion: 'Frontend-only projects typically don\'t need a backend framework'
    }
  },

  // Framework-specific mismatches
  {
    id: 'vue-react-state-management',
    check: (ctx) => {
      const framework = ctx.answers.get('frontend-framework') || ctx.techStack.frontend?.framework;
      const stateManagement = ctx.answers.get('state-management') || ctx.techStack.frontend?.stateManagement;
      return framework === 'Vue' && 
             stateManagement && 
             ['Redux', 'Zustand', 'MobX'].includes(stateManagement);
    },
    conflict: {
      question1Id: 'frontend-framework',
      question1Label: 'Frontend Framework',
      question2Id: 'state-management',
      question2Label: 'State Management',
      issue: 'Selected state management library is designed for React, not Vue.',
      severity: 'warning',
      suggestion: 'Consider using Pinia (official Vue state management) or Vuex for Vue applications'
    }
  },
  {
    id: 'react-pinia',
    check: (ctx) => {
      const framework = ctx.answers.get('frontend-framework') || ctx.techStack.frontend?.framework;
      const stateManagement = ctx.answers.get('state-management') || ctx.techStack.frontend?.stateManagement;
      return (framework === 'React' || framework === 'Next.js') && 
             (stateManagement === 'Pinia' || stateManagement === 'Vuex');
    },
    conflict: {
      question1Id: 'frontend-framework',
      question1Label: 'Frontend Framework',
      question2Id: 'state-management',
      question2Label: 'State Management',
      issue: 'Selected state management library is designed for Vue, not React.',
      severity: 'warning',
      suggestion: 'Consider using Redux, Zustand, or MobX for React applications'
    }
  },

  // Performance/scale mismatches
  {
    id: 'high-traffic-simple-hosting',
    check: (ctx) => {
      const performance = ctx.answers.get('performance');
      const hosting = ctx.answers.get('hosting');
      return performance === 'high-traffic' && 
             hosting && 
             ['Vercel', 'Netlify'].includes(hosting);
    },
    conflict: {
      question1Id: 'performance',
      question1Label: 'Performance Requirements',
      question2Id: 'hosting',
      question2Label: 'Hosting Platform',
      issue: 'High-traffic applications may face limitations on Vercel/Netlify free tiers.',
      severity: 'info',
      suggestion: 'Consider AWS, Google Cloud, or paid tiers of Vercel/Netlify for high-traffic applications'
    }
  }
];

export class ConflictDetector implements IConflictDetector {
  /**
   * Detect all conflicts in the current project context
   */
  detectConflicts(context: ProjectContext): Conflict[] {
    const conflicts: Conflict[] = [];

    for (const rule of CONFLICT_RULES) {
      try {
        if (rule.check(context)) {
          const answer1 = this.getAnswer(rule.conflict.question1Id, context);
          const answer2 = this.getAnswer(rule.conflict.question2Id, context);

          conflicts.push({
            question1Id: rule.conflict.question1Id,
            question1Label: rule.conflict.question1Label,
            answer1,
            question2Id: rule.conflict.question2Id,
            question2Label: rule.conflict.question2Label,
            answer2,
            issue: rule.conflict.issue,
            severity: rule.conflict.severity,
            suggestion: rule.conflict.suggestion
          });
        }
      } catch (error) {
        // Skip rules that fail to evaluate
        console.warn(`Failed to evaluate conflict rule ${rule.id}:`, error);
      }
    }

    return conflicts;
  }

  /**
   * Check a specific answer for conflicts in real-time
   */
  checkAnswer(questionId: string, answer: any, context: ProjectContext): Conflict[] {
    // Create a temporary context with the new answer
    const tempContext: ProjectContext = {
      ...context,
      answers: new Map(context.answers)
    };
    tempContext.answers.set(questionId, answer);

    // Detect conflicts with the new answer
    const allConflicts = this.detectConflicts(tempContext);

    // Filter to only conflicts involving the new answer
    return allConflicts.filter(
      conflict => conflict.question1Id === questionId || conflict.question2Id === questionId
    );
  }

  /**
   * Get answer value from context
   */
  private getAnswer(questionId: string, context: ProjectContext): any {
    // Try to get from answers map first
    const answer = context.answers.get(questionId);
    if (answer !== undefined) {
      return answer;
    }

    // Try to get from tech stack
    const techStackMapping: Record<string, any> = {
      'frontend-framework': context.techStack.frontend?.framework,
      'frontend-language': context.techStack.frontend?.language,
      'state-management': context.techStack.frontend?.stateManagement,
      'styling': context.techStack.frontend?.styling,
      'backend-runtime': context.techStack.backend?.runtime,
      'backend-framework': context.techStack.backend?.framework,
      'backend-language': context.techStack.backend?.language,
      'database-type': context.techStack.database?.type,
      'orm': context.techStack.database?.orm,
      'hosting': context.techStack.infrastructure?.hosting,
      'project-type': context.projectType
    };

    return techStackMapping[questionId];
  }
}
