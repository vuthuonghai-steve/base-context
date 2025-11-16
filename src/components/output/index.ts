/**
 * Output Generator - Formats and presents results
 */

import {
  DocumentationStructure,
  GeneratedContent,
  ValidationResult,
  GenerationResult,
  GenerationSummary,
  GeneratedFile,
  NextStep,
  ProjectType
} from '../../types';

export interface OutputGenerator {
  generateOutput(
    structure: DocumentationStructure,
    content: GeneratedContent[],
    validation: ValidationResult
  ): GenerationResult;
}

export class DocumentationOutputGenerator implements OutputGenerator {
  generateOutput(
    structure: DocumentationStructure,
    content: GeneratedContent[],
    validation: ValidationResult
  ): GenerationResult {
    // Create generation summary
    const summary = this.createGenerationSummary(structure, content);

    // Format generated files with status
    const files = this.formatGeneratedFiles(content);

    // Generate next steps
    const nextSteps = this.generateNextSteps(content, validation);

    return {
      summary,
      files,
      nextSteps,
      validation
    };
  }

  private createGenerationSummary(
    structure: DocumentationStructure,
    content: GeneratedContent[]
  ): GenerationSummary {
    const totalLines = content.reduce((sum, file) => {
      return sum + file.content.split('\n').length;
    }, 0);

    const totalTokens = content.reduce((sum, file) => {
      return sum + file.tokenCount;
    }, 0);

    // Count unique directories
    const uniqueDirs = new Set<string>();
    content.forEach(file => {
      const dirPath = file.filePath.substring(0, file.filePath.lastIndexOf('/'));
      if (dirPath) {
        uniqueDirs.add(dirPath);
      }
    });

    return {
      projectName: structure.rootPath,
      projectType: this.inferProjectType(structure),
      filesGenerated: content.length,
      totalLines,
      totalTokens,
      directoriesCreated: uniqueDirs.size
    };
  }

  private formatGeneratedFiles(content: GeneratedContent[]): GeneratedFile[] {
    return content.map(file => {
      const lines = file.content.split('\n').length;
      const status = this.determineFileStatus(file);

      return {
        path: file.filePath,
        lines,
        tokens: file.tokenCount,
        status,
        content: file.content
      };
    });
  }

  private determineFileStatus(file: GeneratedContent): 'complete' | 'needs-review' | 'has-placeholders' {
    // Check if file has placeholders
    if (file.placeholders.length > 0) {
      return 'has-placeholders';
    }

    // Check if file has warnings
    if (file.warnings.length > 0) {
      return 'needs-review';
    }

    return 'complete';
  }

  private generateNextSteps(
    content: GeneratedContent[],
    validation: ValidationResult
  ): NextStep[] {
    const steps: NextStep[] = [];
    let order = 1;

    // Step 1: Review files with placeholders (required)
    const filesWithPlaceholders = content.filter(f => f.placeholders.length > 0);
    if (filesWithPlaceholders.length > 0) {
      filesWithPlaceholders.forEach(file => {
        file.placeholders.forEach(placeholder => {
          steps.push({
            order: order++,
            description: `Fill in placeholder in ${file.filePath}: ${placeholder.description}`,
            file: file.filePath,
            priority: 'required'
          });
        });
      });
    }

    // Step 2: Address validation errors (required)
    if (validation.errors.length > 0) {
      validation.errors.forEach(error => {
        steps.push({
          order: order++,
          description: `Fix validation error in ${error.file}: ${error.message}`,
          file: error.file,
          priority: 'required'
        });
      });
    }

    // Step 3: Review files with warnings (recommended)
    const filesWithWarnings = content.filter(f => f.warnings.length > 0);
    if (filesWithWarnings.length > 0) {
      filesWithWarnings.forEach(file => {
        file.warnings.forEach(warning => {
          steps.push({
            order: order++,
            description: `Review warning in ${file.filePath}: ${warning}`,
            file: file.filePath,
            priority: 'recommended'
          });
        });
      });
    }

    // Step 4: Address validation warnings (recommended)
    if (validation.warnings.length > 0) {
      validation.warnings.forEach(warning => {
        steps.push({
          order: order++,
          description: `Review validation warning in ${warning.file}: ${warning.message}`,
          file: warning.file,
          priority: 'recommended'
        });
      });
    }

    // Step 5: Customize CORE.md with project-specific details (recommended)
    const coreFile = content.find(f => f.filePath.includes('CORE.md'));
    if (coreFile) {
      steps.push({
        order: order++,
        description: 'Customize CORE.md with project-specific details and critical rules',
        file: coreFile.filePath,
        priority: 'recommended'
      });
    }

    // Step 6: Create flow documents for suggested flows (optional)
    steps.push({
      order: order++,
      description: 'Create flow documents for your key business logic using the flow template',
      priority: 'optional'
    });

    // Step 7: Add examples and references (optional)
    steps.push({
      order: order++,
      description: 'Add code examples and reference documentation specific to your project',
      priority: 'optional'
    });

    // Step 8: Review and customize architecture files (optional)
    const archFiles = content.filter(f => f.filePath.includes('/architecture/'));
    if (archFiles.length > 0) {
      steps.push({
        order: order++,
        description: 'Review and customize architecture documentation to match your actual system design',
        priority: 'optional'
      });
    }

    return steps;
  }

  private inferProjectType(structure: DocumentationStructure): ProjectType {
    // Try to infer from directory structure
    const hasFrontend = structure.files.some(f => 
      f.path.includes('FRONTEND.md') || f.path.includes('REACT.md') || f.path.includes('VUE.md')
    );
    const hasBackend = structure.files.some(f => 
      f.path.includes('BACKEND.md') || f.path.includes('API.md')
    );
    const hasDatabase = structure.files.some(f => 
      f.path.includes('DATABASE.md')
    );

    if (hasFrontend && hasBackend) {
      return ProjectType.FULL_STACK;
    } else if (hasFrontend) {
      return ProjectType.FRONTEND_ONLY;
    } else if (hasBackend || hasDatabase) {
      return ProjectType.BACKEND_ONLY;
    }

    // Default to full-stack if can't determine
    return ProjectType.FULL_STACK;
  }
}
