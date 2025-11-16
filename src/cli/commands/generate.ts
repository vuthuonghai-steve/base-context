/**
 * Generate Command - Non-interactive generation from config file
 * 
 * This command loads configuration from a file and generates documentation
 * without interactive prompts.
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
import { ConfigLoader } from '../../config';

export interface GenerateOptions {
  config: string;
  verbose?: boolean;
  dryRun?: boolean;
}

/**
 * Execute the generate command
 */
export async function generateCommand(options: GenerateOptions): Promise<void> {
  try {
    if (options.verbose) {
      console.log(`Loading configuration from: ${options.config}`);
    }

    if (options.dryRun) {
      console.log('🔍 Dry run mode - no files will be written\n');
    }

    // Load configuration using ConfigLoader
    const configFile = await ConfigLoader.load(options.config);
    console.log(`✅ Configuration loaded: ${configFile.name}\n`);

    // Execute beforeGenerate hook if provided
    let projectInfo = configFile;
    if (configFile.hooks?.beforeGenerate) {
      if (options.verbose) {
        console.log('Running beforeGenerate hook...');
      }
      projectInfo = await Promise.resolve(configFile.hooks.beforeGenerate(configFile));
    }

    // Initialize components with custom templates path if provided
    const templateEngine = configFile.templatesPath 
      ? new DocumentationTemplateEngine(configFile.templatesPath)
      : new DocumentationTemplateEngine();
    
    if (configFile.templatesPath && options.verbose) {
      console.log(`Using custom templates from: ${configFile.templatesPath}`);
    }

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

    // Execute the generation pipeline
    console.log('📝 Generating documentation...\n');
    const result = await orchestrator.generate(projectInfo, options.dryRun);

    // Execute afterGenerate hook if provided
    if (configFile.hooks?.afterGenerate) {
      if (options.verbose) {
        console.log('Running afterGenerate hook...');
      }
      await Promise.resolve(configFile.hooks.afterGenerate(projectInfo, result));
    }

    // Present the output
    cli.presentOutput(result);

    if (options.dryRun) {
      console.log('\n✅ Dry run complete - no files were written');
    } else {
      console.log('\n✅ Documentation generation complete!');
    }

  } catch (error) {
    if (error instanceof Error) {
      console.error('\n❌ Error during generation:', error.message);
      if (options.verbose) {
        console.error('\nStack trace:', error.stack);
      }
    }
    throw error;
  }
}
