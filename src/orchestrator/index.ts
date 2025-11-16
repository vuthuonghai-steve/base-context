/**
 * Orchestrator - Coordinates the documentation generation pipeline
 */

import { 
  ProjectInfo, 
  GenerationResult, 
  DocumentationGeneratorError, 
  ErrorCategory,
  AnalysisResult,
  DocumentationStructure,
  GeneratedContent,
  ValidationResult
} from '../types';
import { Analyzer } from '../components/analyzer';
import { StructureGenerator, ContentGenerator } from '../components/generator';
import { Validator } from '../components/validator';
import { OutputGenerator } from '../components/output';
import { FileSystemWriter } from '../components/writer';
import { CLIInterface } from '../components/cli';

export class Orchestrator {
  constructor(
    private analyzer: Analyzer,
    private structureGenerator: StructureGenerator,
    private contentGenerator: ContentGenerator,
    private validator: Validator,
    private outputGenerator: OutputGenerator,
    private fileSystemWriter: FileSystemWriter,
    private cli?: CLIInterface
  ) {}

  /**
   * Generate documentation through the complete pipeline
   * Phases: Analyze → Structure → Content → Validate → Write → Output
   * 
   * @param projectInfo - Project configuration
   * @param dryRun - If true, skip file writing phase (preview only)
   */
  async generate(projectInfo: ProjectInfo, dryRun: boolean = false): Promise<GenerationResult> {
    let analysis: AnalysisResult | null = null;
    let structure: DocumentationStructure | null = null;
    let content: GeneratedContent[] | null = null;
    let validation: ValidationResult | null = null;

    try {
      // Phase 1: Analyze
      this.displayProgress('Analysis', 'Starting project analysis...');
      analysis = await this.executePhase(
        'Analysis',
        () => this.analyzer.analyze(projectInfo),
        ErrorCategory.GENERATION,
        false // Not recoverable - need valid analysis to proceed
      );
      this.displayProgress('Analysis', 'Complete - Project analyzed successfully');

      // Phase 2: Generate Structure
      this.displayProgress('Structure Generation', 'Creating documentation structure...');
      structure = await this.executePhase(
        'Structure Generation',
        () => this.structureGenerator.generateStructure(analysis!),
        ErrorCategory.GENERATION,
        false // Not recoverable - need valid structure
      );
      
      // Validate structure
      const structureValidation = this.structureGenerator.validateStructure(structure);
      if (!structureValidation.valid) {
        throw new DocumentationGeneratorError(
          `Structure validation failed: ${structureValidation.errors.join(', ')}`,
          ErrorCategory.VALIDATION,
          false,
          structureValidation
        );
      }
      
      this.displayProgress(
        'Structure Generation', 
        `Complete - ${structure.totalFiles} files planned across ${structureValidation.completeness.totalDirectories} directories`
      );

      // Phase 3: Generate Content
      this.displayProgress('Content Generation', 'Generating documentation content...');
      content = await this.executePhase(
        'Content Generation',
        () => this.contentGenerator.generateContent(structure!, projectInfo, analysis!),
        ErrorCategory.GENERATION,
        true // Partially recoverable - can continue with partial content
      );
      
      const totalTokens = content.reduce((sum, c) => sum + c.tokenCount, 0);
      this.displayProgress(
        'Content Generation', 
        `Complete - ${content.length} files generated (${totalTokens.toLocaleString()} tokens)`
      );

      // Phase 4: Validate
      this.displayProgress('Validation', 'Validating generated documentation...');
      validation = await this.executePhase(
        'Validation',
        () => this.validator.validate(structure!, content!),
        ErrorCategory.VALIDATION,
        true // Recoverable - can proceed with warnings
      );

      // Check for critical validation errors
      const criticalErrors = validation.errors.filter(e => e.severity === 'critical');
      if (criticalErrors.length > 0) {
        this.displayProgress(
          'Validation',
          `Warning - ${criticalErrors.length} critical error(s) found`
        );
        
        // Log critical errors but continue (they'll be in the output)
        criticalErrors.forEach(error => {
          console.error(`  ❌ ${error.file}: ${error.message}`);
        });
      } else if (validation.errors.length > 0) {
        this.displayProgress(
          'Validation',
          `Complete - ${validation.errors.length} error(s) and ${validation.warnings.length} warning(s) found`
        );
      } else {
        this.displayProgress(
          'Validation',
          `Complete - All validation checks passed (${validation.warnings.length} warning(s))`
        );
      }

      // Phase 5: Write Files (skip in dry-run mode)
      if (dryRun) {
        this.displayProgress('File Writing', 'Skipped (dry-run mode)');
      } else {
        this.displayProgress('File Writing', 'Creating directories and writing files...');
        
        // Create directory structure first
        await this.executePhase(
          'Directory Creation',
          () => this.fileSystemWriter.createDirectories(process.cwd(), structure!),
          ErrorCategory.FILE_SYSTEM,
          false // Not recoverable - need directories to write files
        );

        // Write all files
        const writeResult = await this.executePhase(
          'File Writing',
          () => this.fileSystemWriter.writeFiles(process.cwd(), content!),
          ErrorCategory.FILE_SYSTEM,
          true // Partially recoverable - some files may have been written
        );

        if (!writeResult.success) {
          this.displayProgress(
            'File Writing',
            `Warning - ${writeResult.errors.length} file(s) failed to write`
          );
          
          // Log write errors
          writeResult.errors.forEach(error => {
            console.error(`  ❌ ${error.file}: ${error.error.message}`);
          });
        } else {
          this.displayProgress(
            'File Writing',
            `Complete - ${writeResult.filesWritten.length} files written successfully`
          );
        }
      }

      // Phase 6: Generate Output
      this.displayProgress('Output Generation', 'Preparing results...');
      const result = await this.executePhase(
        'Output Generation',
        () => this.outputGenerator.generateOutput(structure!, content!, validation!),
        ErrorCategory.GENERATION,
        false // Not recoverable - need output to return
      );
      this.displayProgress('Output Generation', 'Complete');

      return result;

    } catch (error) {
      // Handle fatal errors
      if (error instanceof DocumentationGeneratorError) {
        this.displayProgress(error.category, `Error - ${error.message}`);
        
        if (!error.recoverable) {
          // Fatal error - cleanup and rethrow
          await this.cleanup(structure, content);
          throw error;
        }
        
        // Recoverable error - log and continue with partial results
        console.warn(`Recoverable error in ${error.category}: ${error.message}`);
        
        // Try to generate partial output if we have enough data
        if (structure && content && validation) {
          return this.outputGenerator.generateOutput(structure, content, validation);
        }
      }
      
      // Unknown error - cleanup and rethrow
      this.displayProgress('Pipeline', 'Error - Unexpected error occurred');
      await this.cleanup(structure, content);
      
      throw new DocumentationGeneratorError(
        `Unexpected error during generation: ${error instanceof Error ? error.message : String(error)}`,
        ErrorCategory.GENERATION,
        false,
        error
      );
    }
  }

  /**
   * Execute a pipeline phase with error handling
   */
  private async executePhase<T>(
    phaseName: string,
    phaseFunction: () => T | Promise<T>,
    errorCategory: ErrorCategory,
    recoverable: boolean
  ): Promise<T> {
    try {
      const result = await Promise.resolve(phaseFunction());
      return result;
    } catch (error) {
      // Wrap error in DocumentationGeneratorError if not already
      if (error instanceof DocumentationGeneratorError) {
        throw error;
      }
      
      throw new DocumentationGeneratorError(
        `${phaseName} failed: ${error instanceof Error ? error.message : String(error)}`,
        errorCategory,
        recoverable,
        error
      );
    }
  }

  /**
   * Display progress update through CLI if available
   */
  private displayProgress(phase: string, status: string): void {
    if (this.cli) {
      this.cli.displayProgress(phase, status);
    } else {
      // Fallback to console if no CLI provided
      console.log(`[${phase}] ${status}`);
    }
  }

  /**
   * Cleanup on fatal errors
   * Note: We don't delete already-written files as they may be useful for debugging
   */
  private async cleanup(
    structure: DocumentationStructure | null,
    content: GeneratedContent[] | null
  ): Promise<void> {
    try {
      this.displayProgress('Cleanup', 'Cleaning up after error...');
      
      // Log what was generated before the error
      if (structure) {
        console.log(`  Structure was generated: ${structure.totalFiles} files planned`);
      }
      
      if (content) {
        console.log(`  Content was generated: ${content.length} files`);
        console.log(`  Note: Generated files have been preserved for debugging`);
      }
      
      this.displayProgress('Cleanup', 'Complete');
    } catch (cleanupError) {
      // Don't throw errors during cleanup
      console.error('Error during cleanup:', cleanupError);
    }
  }
}
