/**
 * Validate Command - Check existing documentation for issues
 * 
 * This command validates existing documentation structure for:
 * - Missing files (CLAUDE.md, CORE.md, _INDEX.md files)
 * - Dead links between documents
 * - Token limit violations
 * - Inconsistent terminology
 */

import * as fs from 'fs';
import * as path from 'path';
import { DocumentationValidator } from '../../index';
import { DocumentationStructure, GeneratedContent, FileType } from '../../types';

export interface ValidateOptions {
  path?: string;
  verbose?: boolean;
}

/**
 * Scan directory for documentation files
 */
function scanDocumentation(basePath: string): { structure: DocumentationStructure; content: GeneratedContent[] } {
  const structure: DocumentationStructure = {
    rootPath: basePath,
    directories: [],
    files: [],
    totalFiles: 0,
    estimatedTokens: 0
  };

  const content: GeneratedContent[] = [];

  // Recursively scan directory
  function scanDir(dirPath: string, relativePath: string = '') {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dirPath, entry.name);
      const relPath = path.join(relativePath, entry.name);

      if (entry.isDirectory()) {
        // Skip node_modules and other common directories
        if (['node_modules', '.git', 'dist', 'build'].includes(entry.name)) {
          continue;
        }
        scanDir(fullPath, relPath);
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        // Read markdown file
        const fileContent = fs.readFileSync(fullPath, 'utf-8');
        const lines = fileContent.split('\n').length;
        const tokens = Math.ceil(fileContent.split(/\s+/).length * 1.3);

        structure.files.push({
          path: relPath,
          name: entry.name,
          type: determineFileType(entry.name, relPath),
          template: '',
          tokenLimit: getTokenLimit(entry.name),
          dependencies: []
        });

        content.push({
          filePath: relPath,
          content: fileContent,
          tokenCount: tokens,
          placeholders: [],
          warnings: []
        });

        structure.totalFiles++;
        structure.estimatedTokens += tokens;
      }
    }
  }

  scanDir(basePath);
  return { structure, content };
}

/**
 * Determine file type from name and path
 */
function determineFileType(name: string, path: string): FileType {
  if (name === 'CLAUDE.md' || name === 'CORE.md') {
    return FileType.CORE;
  }
  if (name === '_INDEX.md') {
    return FileType.INDEX;
  }
  if (path.includes('rules')) {
    return FileType.RULES;
  }
  if (path.includes('architecture')) {
    return FileType.ARCHITECTURE;
  }
  if (path.includes('flows')) {
    return FileType.FLOW;
  }
  return FileType.EXAMPLE;
}

/**
 * Get token limit for file type
 */
function getTokenLimit(name: string): number {
  if (name === 'CORE.md') return 1000;
  if (name === '_INDEX.md') return 500;
  if (name.includes('rules')) return 3000;
  if (name.includes('architecture')) return 4000;
  if (name.includes('flows')) return 2500;
  return 5000;
}

/**
 * Execute the validate command
 */
export async function validateCommand(options: ValidateOptions): Promise<void> {
  try {
    const basePath = options.path || process.cwd();
    const claudePath = path.join(basePath, '.claude');

    if (options.verbose) {
      console.log(`Validating documentation in: ${basePath}`);
    }

    // Check if .claude directory exists
    if (!fs.existsSync(claudePath)) {
      console.error('❌ No .claude directory found in the current path');
      console.error('   Run "ai-docs-gen init" to generate documentation first');
      process.exit(1);
    }

    console.log('🔍 Scanning documentation files...\n');

    // Scan documentation
    const { structure, content } = scanDocumentation(claudePath);

    console.log(`Found ${structure.totalFiles} documentation files`);
    console.log(`Total estimated tokens: ${structure.estimatedTokens}\n`);

    // Validate
    console.log('✅ Running validation checks...\n');
    const validator = new DocumentationValidator();
    const result = validator.validate(structure, content);

    // Display results
    if (result.errors.length === 0 && result.warnings.length === 0) {
      console.log('✅ All validation checks passed!\n');
    } else {
      if (result.errors.length > 0) {
        console.log(`❌ Found ${result.errors.length} error(s):\n`);
        result.errors.forEach((error, index) => {
          console.log(`${index + 1}. [${error.type}] ${error.file}`);
          console.log(`   ${error.message}\n`);
        });
      }

      if (result.warnings.length > 0) {
        console.log(`⚠️  Found ${result.warnings.length} warning(s):\n`);
        result.warnings.forEach((warning, index) => {
          console.log(`${index + 1}. [${warning.type}] ${warning.file}`);
          console.log(`   ${warning.message}\n`);
        });
      }
    }

    // Display metrics
    if (options.verbose) {
      console.log('📊 Validation Metrics:');
      console.log(`   Total files: ${result.metrics.totalFiles}`);
      console.log(`   Total tokens: ${result.metrics.totalTokens}`);
      console.log(`   Average tokens per file: ${result.metrics.averageTokensPerFile.toFixed(0)}`);
      console.log(`   Files exceeding limit: ${result.metrics.filesExceedingLimit}`);
      console.log(`   Dead links: ${result.metrics.deadLinks}`);
      console.log(`   Missing indexes: ${result.metrics.missingIndexes}\n`);
    }

    // Exit with appropriate code
    if (result.errors.length > 0) {
      process.exit(1);
    }

  } catch (error) {
    if (error instanceof Error) {
      console.error('\n❌ Error during validation:', error.message);
      if (options.verbose) {
        console.error('\nStack trace:', error.stack);
      }
    }
    throw error;
  }
}
