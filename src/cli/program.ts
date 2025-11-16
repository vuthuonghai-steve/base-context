#!/usr/bin/env node

/**
 * CLI Program Entry Point with Commander.js
 * 
 * This file defines the CLI structure with multiple commands using commander.js
 */

import { Command } from 'commander';
import { initCommand, generateCommand, validateCommand, updateCommand, templateCommand, migrateCommand } from './commands';

const program = new Command();

// Program metadata
program
  .name('ai-docs-gen')
  .description('AI Documentation Generator - Creates comprehensive, modular documentation structures for software projects')
  .version('1.0.0');

// Init command (default interactive mode)
program
  .command('init')
  .description('Initialize documentation with interactive wizard')
  .option('-v, --verbose', 'Enable verbose output')
  .option('-d, --dry-run', 'Preview changes without writing files')
  .action(async (options) => {
    try {
      await initCommand(options);
    } catch (error) {
      process.exit(1);
    }
  });

// Generate command (non-interactive with config file)
program
  .command('generate')
  .description('Generate documentation from configuration file')
  .requiredOption('-c, --config <file>', 'Path to configuration file')
  .option('-v, --verbose', 'Enable verbose output')
  .option('-d, --dry-run', 'Preview changes without writing files')
  .action(async (options) => {
    try {
      await generateCommand(options);
    } catch (error) {
      process.exit(1);
    }
  });

// Validate command
program
  .command('validate')
  .description('Validate existing documentation structure')
  .option('-p, --path <path>', 'Path to documentation directory', process.cwd())
  .option('-v, --verbose', 'Enable verbose output')
  .action(async (options) => {
    try {
      await validateCommand(options);
    } catch (error) {
      process.exit(1);
    }
  });

// Update command
program
  .command('update')
  .description('Update templates to latest version')
  .option('-v, --verbose', 'Enable verbose output')
  .option('-f, --force', 'Force update even if no changes detected')
  .action(async (options) => {
    try {
      await updateCommand(options);
    } catch (error) {
      process.exit(1);
    }
  });

// Template command
program
  .command('template')
  .description('Export default templates for customization')
  .option('-o, --output <path>', 'Output directory for templates', './templates')
  .option('-l, --language <lang>', 'Language to export (en, vi, both)', 'both')
  .option('-v, --verbose', 'Enable verbose output')
  .action(async (options) => {
    try {
      await templateCommand(options);
    } catch (error) {
      process.exit(1);
    }
  });

// Migrate command
program
  .command('migrate')
  .description('Migrate documentation to a new version')
  .requiredOption('-f, --from <version>', 'Current version')
  .requiredOption('-t, --to <version>', 'Target version')
  .option('-v, --verbose', 'Enable verbose output')
  .option('-d, --dry-run', 'Preview changes without applying them')
  .option('-p, --preserve', 'Preserve custom modifications')
  .action(async (options) => {
    try {
      await migrateCommand(options);
    } catch (error) {
      process.exit(1);
    }
  });

// Default action (run init if no command specified)
program.action(async () => {
  try {
    console.log('Running interactive setup...\n');
    await initCommand({ verbose: false });
  } catch (error) {
    process.exit(1);
  }
});

// Parse arguments
export function runProgram(): void {
  program.parse(process.argv);

  // If no arguments provided, show help
  if (process.argv.length === 2) {
    program.help();
  }
}

// Export program for testing
export { program };
