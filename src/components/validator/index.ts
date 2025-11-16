/**
 * Validator component - Validates generated documentation
 */

import {
  DocumentationStructure,
  GeneratedContent,
  ValidationResult,
  ValidationError,
  ValidationWarning,
  ValidationMetrics,
  ErrorType,
  WarningType,
  FileNode,
  DirectoryNode
} from '../../types';

export interface Validator {
  validate(
    structure: DocumentationStructure,
    content: GeneratedContent[]
  ): ValidationResult;
}

export class DocumentationValidator implements Validator {
  validate(
    structure: DocumentationStructure,
    content: GeneratedContent[]
  ): ValidationResult {
    const errors: ValidationError[] = [];
    const warnings: ValidationWarning[] = [];

    // Create a map of file paths for quick lookup
    const contentMap = new Map<string, GeneratedContent>();
    content.forEach(c => contentMap.set(c.filePath, c));

    // 1. Structure validation
    this.validateStructure(structure, content, errors);

    // 2. Link validation
    this.validateLinks(content, contentMap, errors);

    // 3. Token limit validation
    this.validateTokenLimits(structure, content, errors, warnings);

    // 4. Terminology consistency validation
    this.validateTerminology(content, errors);

    // 5. Calculate metrics
    const metrics = this.calculateMetrics(structure, content, errors, warnings);

    return {
      valid: errors.filter(e => e.severity === 'critical').length === 0,
      errors,
      warnings,
      metrics
    };
  }

  private validateStructure(
    structure: DocumentationStructure,
    content: GeneratedContent[],
    errors: ValidationError[]
  ): void {
    const contentPaths = new Set(content.map(c => c.filePath));

    // Check for CLAUDE.md at root
    const claudePath = `${structure.rootPath}/CLAUDE.md`;
    if (!contentPaths.has(claudePath)) {
      errors.push({
        type: ErrorType.MISSING_FILE,
        file: claudePath,
        message: 'CLAUDE.md is required at the project root',
        severity: 'critical'
      });
    }

    // Check for CORE.md in .claude/
    const corePath = `${structure.rootPath}/.claude/CORE.md`;
    if (!contentPaths.has(corePath)) {
      errors.push({
        type: ErrorType.MISSING_FILE,
        file: corePath,
        message: 'CORE.md is required in the .claude/ directory',
        severity: 'critical'
      });
    }

    // Check that all directories have _INDEX.md
    this.validateDirectoryIndexes(structure.directories, structure.rootPath, contentPaths, errors);
  }

  private validateDirectoryIndexes(
    directories: DirectoryNode[],
    rootPath: string,
    contentPaths: Set<string>,
    errors: ValidationError[]
  ): void {
    for (const dir of directories) {
      const indexPath = `${dir.path}/_INDEX.md`;
      if (!contentPaths.has(indexPath)) {
        errors.push({
          type: ErrorType.MISSING_INDEX,
          file: dir.path,
          message: `Directory ${dir.path} is missing _INDEX.md file`,
          severity: 'error'
        });
      }

      // Recursively check child directories
      if (dir.children && dir.children.length > 0) {
        this.validateDirectoryIndexes(dir.children, rootPath, contentPaths, errors);
      }
    }
  }

  private validateLinks(
    content: GeneratedContent[],
    contentMap: Map<string, GeneratedContent>,
    errors: ValidationError[]
  ): void {
    const allPaths = new Set(content.map(c => c.filePath));

    for (const file of content) {
      // Extract markdown links: [text](path) or [text](path.md)
      const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
      let match;

      while ((match = linkRegex.exec(file.content)) !== null) {
        const linkPath = match[2];

        // Skip external links (http://, https://, mailto:, etc.)
        if (linkPath.startsWith('http://') || 
            linkPath.startsWith('https://') || 
            linkPath.startsWith('mailto:') ||
            linkPath.startsWith('#')) {
          continue;
        }

        // Resolve relative path
        const resolvedPath = this.resolvePath(file.filePath, linkPath);

        // Check if the linked file exists
        if (!allPaths.has(resolvedPath)) {
          errors.push({
            type: ErrorType.DEAD_LINK,
            file: file.filePath,
            message: `Dead link found: ${linkPath} (resolved to ${resolvedPath})`,
            severity: 'error'
          });
        }
      }
    }
  }

  private resolvePath(fromPath: string, linkPath: string): string {
    // Remove any anchor fragments
    const cleanLinkPath = linkPath.split('#')[0];

    // If absolute path, return as is
    if (cleanLinkPath.startsWith('/')) {
      return cleanLinkPath;
    }

    // Get directory of the source file
    const fromDir = fromPath.substring(0, fromPath.lastIndexOf('/'));

    // Resolve relative path
    const parts = fromDir.split('/');
    const linkParts = cleanLinkPath.split('/');

    for (const part of linkParts) {
      if (part === '..') {
        parts.pop();
      } else if (part !== '.' && part !== '') {
        parts.push(part);
      }
    }

    return parts.join('/');
  }

  private validateTokenLimits(
    structure: DocumentationStructure,
    content: GeneratedContent[],
    errors: ValidationError[],
    warnings: ValidationWarning[]
  ): void {
    // Create a map of file specs for token limits
    const fileSpecMap = new Map<string, number>();
    structure.files.forEach(f => fileSpecMap.set(f.path, f.tokenLimit));

    for (const file of content) {
      const tokenLimit = fileSpecMap.get(file.filePath);
      
      if (!tokenLimit) {
        continue; // No limit specified
      }

      if (file.tokenCount > tokenLimit) {
        errors.push({
          type: ErrorType.TOKEN_LIMIT_EXCEEDED,
          file: file.filePath,
          message: `Token count ${file.tokenCount} exceeds limit of ${tokenLimit}`,
          severity: 'error'
        });
      } else if (file.tokenCount > tokenLimit * 0.9) {
        // Warn if approaching limit (90% or more)
        warnings.push({
          type: WarningType.APPROACHING_TOKEN_LIMIT,
          file: file.filePath,
          message: `Token count ${file.tokenCount} is approaching limit of ${tokenLimit}`
        });
      }
    }

    // Specific file type limits
    for (const file of content) {
      const fileName = file.filePath.split('/').pop() || '';
      
      if (fileName === 'CORE.md' && file.tokenCount > 1000) {
        errors.push({
          type: ErrorType.TOKEN_LIMIT_EXCEEDED,
          file: file.filePath,
          message: `CORE.md token count ${file.tokenCount} exceeds limit of 1000`,
          severity: 'error'
        });
      }

      if (file.filePath.includes('/rules/') && file.tokenCount > 3000) {
        errors.push({
          type: ErrorType.TOKEN_LIMIT_EXCEEDED,
          file: file.filePath,
          message: `Rules file token count ${file.tokenCount} exceeds limit of 3000`,
          severity: 'error'
        });
      }

      if (file.filePath.includes('/architecture/') && file.tokenCount > 4000) {
        errors.push({
          type: ErrorType.TOKEN_LIMIT_EXCEEDED,
          file: file.filePath,
          message: `Architecture file token count ${file.tokenCount} exceeds limit of 4000`,
          severity: 'error'
        });
      }

      if (file.filePath.includes('/flows/') && fileName !== '_TEMPLATE.md' && file.tokenCount > 2500) {
        errors.push({
          type: ErrorType.TOKEN_LIMIT_EXCEEDED,
          file: file.filePath,
          message: `Flow file token count ${file.tokenCount} exceeds limit of 2500`,
          severity: 'error'
        });
      }
    }
  }

  private validateTerminology(
    content: GeneratedContent[],
    errors: ValidationError[]
  ): void {
    // Define key terms that should be consistent
    const terminologyPatterns = [
      { term: 'frontend', variants: ['front-end', 'front end'], preferred: 'frontend' },
      { term: 'backend', variants: ['back-end', 'back end'], preferred: 'backend' },
      { term: 'database', variants: ['data base', 'data-base'], preferred: 'database' },
      { term: 'API', variants: ['api', 'Api'], preferred: 'API' }
    ];

    const inconsistencies = new Map<string, Set<string>>();

    for (const file of content) {
      for (const pattern of terminologyPatterns) {
        // Check for inconsistent variants
        for (const variant of pattern.variants) {
          const regex = new RegExp(`\\b${variant}\\b`, 'gi');
          if (regex.test(file.content)) {
            if (!inconsistencies.has(pattern.preferred)) {
              inconsistencies.set(pattern.preferred, new Set());
            }
            inconsistencies.get(pattern.preferred)!.add(file.filePath);
          }
        }
      }
    }

    // Report inconsistencies
    for (const [term, files] of inconsistencies.entries()) {
      if (files.size > 0) {
        errors.push({
          type: ErrorType.INCONSISTENT_TERMINOLOGY,
          file: Array.from(files).join(', '),
          message: `Inconsistent terminology for "${term}" found in ${files.size} file(s)`,
          severity: 'error'
        });
      }
    }
  }

  private calculateMetrics(
    structure: DocumentationStructure,
    content: GeneratedContent[],
    errors: ValidationError[],
    warnings: ValidationWarning[]
  ): ValidationMetrics {
    const totalFiles = content.length;
    const totalTokens = content.reduce((sum, c) => sum + c.tokenCount, 0);
    const averageTokensPerFile = totalFiles > 0 ? Math.round(totalTokens / totalFiles) : 0;

    const filesExceedingLimit = errors.filter(
      e => e.type === ErrorType.TOKEN_LIMIT_EXCEEDED
    ).length;

    const deadLinks = errors.filter(
      e => e.type === ErrorType.DEAD_LINK
    ).length;

    const missingIndexes = errors.filter(
      e => e.type === ErrorType.MISSING_INDEX
    ).length;

    return {
      totalFiles,
      totalTokens,
      averageTokensPerFile,
      filesExceedingLimit,
      deadLinks,
      missingIndexes
    };
  }
}
