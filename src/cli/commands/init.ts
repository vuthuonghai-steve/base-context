/**
 * Init Command - Interactive project setup wizard
 * 
 * This command runs the interactive wizard to collect project information
 * and generate documentation structure.
 */

import {
  CLI,
  ProjectAnalyzer,
  DocumentationStructureGenerator,
  DocumentationContentGenerator,
  DocumentationTemplateEngine,
  DocumentationValidator,
  DocumentationOutputGenerator,
  DocumentationFileSystemWriter,
  Orchestrator
} from '../../index';
import { ProjectInfo } from '../../types';

export interface InitOptions {
  verbose?: boolean;
  dryRun?: boolean;
}

/**
 * Execute the init command
 */
export async function initCommand(options: InitOptions): Promise<void> {
  try {
    if (options.verbose) {
      console.log('Running in verbose mode...');
    }

    if (options.dryRun) {
      console.log('🔍 Dry run mode - no files will be written\n');
    }

    // Initialize components
    const templateEngine = new DocumentationTemplateEngine();
    const cli = new CLI();
    const analyzer = new ProjectAnalyzer();
    const structureGenerator = new DocumentationStructureGenerator();
    const contentGenerator = new DocumentationContentGenerator(templateEngine);
    const validator = new DocumentationValidator();
    const outputGenerator = new DocumentationOutputGenerator();
    const fileSystemWriter = new DocumentationFileSystemWriter();

    const orchestrator = new Orchestrator(
      analyzer,
      structureGenerator,
      contentGenerator,
      validator,
      outputGenerator,
      fileSystemWriter,
      cli
    );

    // Collect project information interactively
    console.log('🚀 AI Documentation Generator - Interactive Setup\n');
    const projectInfo: ProjectInfo = await cli.collectProjectInfo();

    // Execute the generation pipeline
    console.log('\n📝 Generating documentation...\n');
    const result = await orchestrator.generate(projectInfo, options.dryRun);

    // Present the output
    cli.presentOutput(result);

    if (options.dryRun) {
      console.log('\n✅ Dry run complete - no files were written');
    } else {
      console.log('\n✅ Documentation generation complete!');
    }

  } catch (error) {
    if (error instanceof Error) {
      console.error('\n❌ Error during initialization:', error.message);
      if (options.verbose) {
        console.error('\nStack trace:', error.stack);
      }
    }
    throw error;
  }
}
