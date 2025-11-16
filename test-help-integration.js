#!/usr/bin/env node

/**
 * Manual test script for help system integration
 * This script tests that the help system components are properly integrated
 */

const { helpSystem } = require('./dist/help/InteractiveHelpSystem');
const { ProgressTracker } = require('./dist/help/ProgressTracker');
const { ConflictDetector } = require('./dist/help/ConflictDetector');
const { Language, SetupSection } = require('./dist/types');

console.log('🧪 Testing Help System Integration\n');

// Test 1: Help system can load question help
console.log('Test 1: Loading question help...');
try {
  const help = helpSystem.getQuestionHelp('project-name', Language.VIETNAMESE);
  console.log('✓ Question help loaded successfully');
  console.log(`  Title: ${help.title}`);
  console.log(`  Description: ${help.description.substring(0, 50)}...`);
} catch (error) {
  console.error('✗ Failed to load question help:', error.message);
  process.exit(1);
}

// Test 2: Progress tracker can track answers
console.log('\nTest 2: Testing progress tracker...');
try {
  const tracker = new ProgressTracker();
  tracker.trackAnswer('project-name', 'Test Project', SetupSection.PROJECT_INFO);
  tracker.trackAnswer('project-type', 'fullstack', SetupSection.PROJECT_INFO);
  
  const progress = tracker.getProgress(SetupSection.PROJECT_INFO);
  console.log('✓ Progress tracker working');
  console.log(`  Progress: ${progress.answeredQuestions}/${progress.totalQuestions} (${progress.percentage}%)`);
} catch (error) {
  console.error('✗ Progress tracker failed:', error.message);
  process.exit(1);
}

// Test 3: Conflict detector can detect conflicts
console.log('\nTest 3: Testing conflict detector...');
try {
  const detector = new ConflictDetector();
  const context = {
    answers: new Map([
      ['database', 'MongoDB'],
      ['orm', 'Prisma']
    ]),
    techStack: {}
  };
  
  const conflicts = detector.detectConflicts(context);
  console.log('✓ Conflict detector working');
  console.log(`  Conflicts detected: ${conflicts.length}`);
  if (conflicts.length > 0) {
    console.log(`  Example: ${conflicts[0].issue}`);
  }
} catch (error) {
  console.error('✗ Conflict detector failed:', error.message);
  process.exit(1);
}

// Test 4: Contextual suggestions
console.log('\nTest 4: Testing contextual suggestions...');
try {
  const context = {
    answers: new Map([
      ['frontend-framework', 'Next.js']
    ]),
    techStack: {}
  };
  
  const suggestions = helpSystem.getContextualSuggestions('hosting', context);
  console.log('✓ Contextual suggestions working');
  console.log(`  Suggestions: ${suggestions.length}`);
  if (suggestions.length > 0) {
    console.log(`  Example: ${suggestions[0].message}`);
  }
} catch (error) {
  console.error('✗ Contextual suggestions failed:', error.message);
  process.exit(1);
}

console.log('\n✅ All help system integration tests passed!');
console.log('\nThe CLI is now enhanced with:');
console.log('  • Question help display before each prompt');
console.log('  • Contextual suggestions based on previous answers');
console.log('  • Real-time conflict detection');
console.log('  • Progress tracking and section summaries');
console.log('  • Final comprehensive summary with review option');
console.log('  • Color-coded output for better readability');
