/**
 * Generator components - Structure and content generation
 */

import {
  AnalysisResult,
  DocumentationStructure,
  ProjectInfo,
  GeneratedContent,
  DirectoryNode,
  FileNode,
  FileType,
  FileSpec,
  ProjectType,
  Placeholder
} from '../../types';

export interface StructureGenerator {
  generateStructure(analysis: AnalysisResult): DocumentationStructure;
  validateStructure(structure: DocumentationStructure): StructureValidationResult;
}

export interface StructureValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  completeness: {
    hasAllRequiredDirectories: boolean;
    hasAllIndexFiles: boolean;
    totalFiles: number;
    totalDirectories: number;
    estimatedTokens: number;
  };
}

export interface ContentGenerator {
  generateContent(
    structure: DocumentationStructure,
    projectInfo: ProjectInfo,
    analysis: AnalysisResult
  ): GeneratedContent[];
}

/**
 * Structure Generator - Creates directory tree and file specifications
 */
export class DocumentationStructureGenerator implements StructureGenerator {
  /**
   * Generates complete documentation structure from analysis results
   */
  generateStructure(analysis: AnalysisResult): DocumentationStructure {
    const rootPath = '.claude';
    
    // Build directory tree
    const directories = this.buildDirectoryTree(analysis.requiredDirectories);
    
    // Create file nodes from file specifications
    const files = this.createFileNodes(analysis.requiredFiles);
    
    // Add index files to directories
    this.ensureIndexFiles(directories, files);
    
    // Build dependency graph
    this.buildDependencyGraph(files);
    
    // Calculate totals
    const totalFiles = files.length;
    const estimatedTokens = this.calculateTotalTokens(files);
    
    return {
      rootPath,
      directories,
      files,
      totalFiles,
      estimatedTokens
    };
  }

  /**
   * Builds directory tree with proper nesting
   */
  private buildDirectoryTree(directoryPaths: string[]): DirectoryNode[] {
    const rootNodes: DirectoryNode[] = [];
    const nodeMap = new Map<string, DirectoryNode>();

    // Sort paths to ensure parents are created before children
    const sortedPaths = [...directoryPaths].sort();

    for (const path of sortedPaths) {
      const parts = path.split('/');
      const name = parts[parts.length - 1];

      // Create node
      const node: DirectoryNode = {
        path,
        name,
        children: [],
        indexFile: this.createIndexFileNode(path)
      };

      nodeMap.set(path, node);

      // Find parent
      if (parts.length === 1) {
        // Root level directory
        rootNodes.push(node);
      } else {
        // Child directory - find parent
        const parentPath = parts.slice(0, -1).join('/');
        const parent = nodeMap.get(parentPath);
        
        if (parent) {
          parent.children.push(node);
        } else {
          // Parent doesn't exist yet, add to root for now
          rootNodes.push(node);
        }
      }
    }

    return rootNodes;
  }

  /**
   * Creates a file node for an index file
   */
  private createIndexFileNode(directoryPath: string): FileNode {
    return {
      path: `${directoryPath}/_INDEX.md`,
      name: '_INDEX.md',
      type: FileType.INDEX,
      template: '_INDEX.md',
      tokenLimit: 500,
      dependencies: []
    };
  }

  /**
   * Creates file nodes from file specifications
   */
  private createFileNodes(fileSpecs: FileSpec[]): FileNode[] {
    return fileSpecs.map(spec => ({
      path: spec.path,
      name: spec.path.split('/').pop() || spec.path,
      type: spec.type,
      template: spec.template,
      tokenLimit: spec.tokenLimit,
      dependencies: []
    }));
  }

  /**
   * Ensures every directory has an index file
   */
  private ensureIndexFiles(directories: DirectoryNode[], files: FileNode[]): void {
    const indexPaths = new Set(files.filter(f => f.type === FileType.INDEX).map(f => f.path));

    const addIndexForDirectory = (dir: DirectoryNode) => {
      const indexPath = `${dir.path}/_INDEX.md`;
      
      if (!indexPaths.has(indexPath)) {
        files.push(dir.indexFile);
        indexPaths.add(indexPath);
      }

      // Recursively process children
      dir.children.forEach(child => addIndexForDirectory(child));
    };

    directories.forEach(dir => addIndexForDirectory(dir));
  }

  /**
   * Builds dependency graph between files
   */
  private buildDependencyGraph(files: FileNode[]): void {
    // Create a map for quick lookup
    const fileMap = new Map<string, FileNode>();
    files.forEach(file => fileMap.set(file.path, file));

    // Define dependencies based on file types and relationships
    for (const file of files) {
      switch (file.type) {
        case FileType.CORE:
          if (file.name === 'CORE.md') {
            // CORE.md references all architecture and rules files
            file.dependencies = files
              .filter(f => f.type === FileType.ARCHITECTURE || f.type === FileType.RULES)
              .map(f => f.path);
          }
          break;

        case FileType.ARCHITECTURE:
          // Architecture files reference CORE.md and related rules files
          file.dependencies = ['CLAUDE.md', '.claude/CORE.md'];
          
          // Add relevant rules files
          if (file.path.includes('FRONTEND')) {
            const frontendRules = files.filter(f => 
              f.type === FileType.RULES && 
              (f.name.includes('REACT') || f.name.includes('VUE') || f.name.includes('TYPESCRIPT'))
            );
            file.dependencies.push(...frontendRules.map(f => f.path));
          }
          
          if (file.path.includes('BACKEND')) {
            const backendRules = files.filter(f => 
              f.type === FileType.RULES && 
              (f.name.includes('API') || f.name.includes('TYPESCRIPT'))
            );
            file.dependencies.push(...backendRules.map(f => f.path));
          }
          break;

        case FileType.FLOW:
          // Flow files reference architecture and CORE.md
          file.dependencies = ['.claude/CORE.md', '.claude/architecture/OVERVIEW.md'];
          break;

        case FileType.INDEX:
          // Index files reference files in their directory
          const dirPath = file.path.replace('/_INDEX.md', '');
          const siblingFiles = files.filter(f => 
            f.path.startsWith(dirPath + '/') && 
            f.path !== file.path &&
            !f.path.substring(dirPath.length + 1).includes('/')
          );
          file.dependencies = siblingFiles.map(f => f.path);
          break;

        case FileType.RULES:
          // Rules files reference CORE.md
          file.dependencies = ['.claude/CORE.md'];
          break;
      }

      // Remove duplicates and self-references
      file.dependencies = [...new Set(file.dependencies)].filter(dep => dep !== file.path);
    }
  }

  /**
   * Calculates total estimated tokens for all files
   */
  private calculateTotalTokens(files: FileNode[]): number {
    return files.reduce((total, file) => total + file.tokenLimit, 0);
  }

  /**
   * Validates the completeness of the documentation structure
   */
  validateStructure(structure: DocumentationStructure): StructureValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Validate all required directories are present
    const hasAllRequiredDirectories = this.validateRequiredDirectories(
      structure.directories,
      errors
    );

    // Validate all directories have index files
    const hasAllIndexFiles = this.validateIndexFiles(
      structure.directories,
      structure.files,
      errors
    );

    // Validate core files exist
    this.validateCoreFiles(structure.files, errors);

    // Calculate metrics
    const totalDirectories = this.countDirectories(structure.directories);
    const totalFiles = structure.files.length;
    const estimatedTokens = structure.estimatedTokens;

    // Add warnings for large token counts
    if (estimatedTokens > 50000) {
      warnings.push(
        `Total estimated tokens (${estimatedTokens}) is very high. Consider reducing file sizes.`
      );
    }

    const valid = errors.length === 0;

    return {
      valid,
      errors,
      warnings,
      completeness: {
        hasAllRequiredDirectories,
        hasAllIndexFiles,
        totalFiles,
        totalDirectories,
        estimatedTokens
      }
    };
  }

  /**
   * Validates that all required directories are present
   */
  private validateRequiredDirectories(
    directories: DirectoryNode[],
    errors: string[]
  ): boolean {
    const requiredDirs = [
      '.claude',
      '.claude/rules',
      '.claude/architecture',
      '.claude/flows',
      '.claude/references',
      '.claude/examples'
    ];

    const existingDirs = new Set<string>();
    
    const collectDirs = (dirs: DirectoryNode[]) => {
      for (const dir of dirs) {
        existingDirs.add(dir.path);
        collectDirs(dir.children);
      }
    };
    
    collectDirs(directories);

    let allPresent = true;
    for (const required of requiredDirs) {
      if (!existingDirs.has(required)) {
        errors.push(`Required directory missing: ${required}`);
        allPresent = false;
      }
    }

    return allPresent;
  }

  /**
   * Validates that all directories have index files
   */
  private validateIndexFiles(
    directories: DirectoryNode[],
    files: FileNode[],
    errors: string[]
  ): boolean {
    const indexPaths = new Set(
      files.filter(f => f.type === FileType.INDEX).map(f => f.path)
    );

    let allHaveIndex = true;

    const checkDirectory = (dir: DirectoryNode) => {
      const expectedIndexPath = `${dir.path}/_INDEX.md`;
      
      if (!indexPaths.has(expectedIndexPath)) {
        errors.push(`Directory missing index file: ${dir.path}`);
        allHaveIndex = false;
      }

      // Check children
      dir.children.forEach(child => checkDirectory(child));
    };

    directories.forEach(dir => checkDirectory(dir));

    return allHaveIndex;
  }

  /**
   * Validates that core files exist
   */
  private validateCoreFiles(files: FileNode[], errors: string[]): void {
    const requiredCoreFiles = ['CLAUDE.md', '.claude/CORE.md'];

    const filePaths = new Set(files.map(f => f.path));

    for (const required of requiredCoreFiles) {
      if (!filePaths.has(required)) {
        errors.push(`Required core file missing: ${required}`);
      }
    }
  }

  /**
   * Counts total number of directories including nested ones
   */
  private countDirectories(directories: DirectoryNode[]): number {
    let count = directories.length;
    
    for (const dir of directories) {
      count += this.countDirectories(dir.children);
    }
    
    return count;
  }
}

/**
 * Content Adapter interface for project-type-specific content adaptation
 */
export interface ContentAdapter {
  adapt(content: string, projectType: ProjectType): string;
}

/**
 * Frontend Adapter - Removes backend-specific sections
 */
export class FrontendAdapter implements ContentAdapter {
  adapt(content: string, projectType: ProjectType): string {
    // Remove backend-specific sections
    content = this.removeSectionsByMarker(content, 'BACKEND-ONLY');
    content = this.removeSectionsByMarker(content, 'API-ONLY');
    content = this.removeSectionsByMarker(content, 'DATABASE-ONLY');
    
    // Remove backend-specific keywords and references
    content = this.removeBackendReferences(content);
    
    return content;
  }

  private removeSectionsByMarker(content: string, marker: string): string {
    // Remove sections marked with {{#if backend}} or similar
    const regex = new RegExp(`\\{\\{#if\\s+${marker.toLowerCase()}\\}\\}[\\s\\S]*?\\{\\{/if\\}\\}`, 'gi');
    return content.replace(regex, '');
  }

  private removeBackendReferences(content: string): string {
    // Remove lines that are clearly backend-only
    const lines = content.split('\n');
    const filtered = lines.filter(line => {
      const lowerLine = line.toLowerCase();
      // Keep the line unless it's clearly backend-only
      return !(
        lowerLine.includes('backend api') ||
        lowerLine.includes('database schema') ||
        lowerLine.includes('server-side') ||
        (lowerLine.includes('api endpoint') && !lowerLine.includes('calling'))
      );
    });
    return filtered.join('\n');
  }
}

/**
 * Backend Adapter - Removes frontend-specific sections
 */
export class BackendAdapter implements ContentAdapter {
  adapt(content: string, projectType: ProjectType): string {
    // Remove frontend-specific sections
    content = this.removeSectionsByMarker(content, 'FRONTEND-ONLY');
    content = this.removeSectionsByMarker(content, 'UI-ONLY');
    content = this.removeSectionsByMarker(content, 'COMPONENT-ONLY');
    
    // Remove frontend-specific keywords and references
    content = this.removeFrontendReferences(content);
    
    return content;
  }

  private removeSectionsByMarker(content: string, marker: string): string {
    const regex = new RegExp(`\\{\\{#if\\s+${marker.toLowerCase()}\\}\\}[\\s\\S]*?\\{\\{/if\\}\\}`, 'gi');
    return content.replace(regex, '');
  }

  private removeFrontendReferences(content: string): string {
    const lines = content.split('\n');
    const filtered = lines.filter(line => {
      const lowerLine = line.toLowerCase();
      // Keep the line unless it's clearly frontend-only
      return !(
        lowerLine.includes('component hierarchy') ||
        lowerLine.includes('ui components') ||
        lowerLine.includes('state management') ||
        lowerLine.includes('design tokens') ||
        (lowerLine.includes('rendering') && !lowerLine.includes('server'))
      );
    });
    return filtered.join('\n');
  }
}

/**
 * Mobile Adapter - Adds platform-specific content
 */
export class MobileAdapter implements ContentAdapter {
  adapt(content: string, projectType: ProjectType): string {
    // Add mobile-specific sections
    content = this.addMobilePlatformNotes(content);
    content = this.addMobilePerformanceNotes(content);
    
    return content;
  }

  private addMobilePlatformNotes(content: string): string {
    // Check if mobile platform notes already exist
    if (content.includes('## Platform-Specific Considerations')) {
      return content;
    }

    // Add mobile platform section before the last heading or at the end
    const platformSection = `

## Platform-Specific Considerations

### iOS
- [TODO: Add iOS-specific implementation details]
- Native modules and bridging considerations
- App Store guidelines compliance

### Android
- [TODO: Add Android-specific implementation details]
- Native modules and bridging considerations
- Play Store guidelines compliance

### Cross-Platform
- Shared business logic and state management
- Platform-specific UI adaptations
- Performance optimization strategies
`;

    // Insert before the last major section or at the end
    const lastHeadingIndex = content.lastIndexOf('\n## ');
    if (lastHeadingIndex > 0) {
      return content.slice(0, lastHeadingIndex) + platformSection + content.slice(lastHeadingIndex);
    }
    
    return content + platformSection;
  }

  private addMobilePerformanceNotes(content: string): string {
    // Add mobile performance considerations if not present
    if (content.includes('Mobile Performance')) {
      return content;
    }

    const performanceNote = `

### Mobile Performance Notes
- Optimize bundle size for mobile networks
- Implement lazy loading and code splitting
- Consider offline-first architecture
- Battery and memory usage optimization
`;

    return content + performanceNote;
  }
}

/**
 * Placeholder Manager - Identifies and tracks placeholders in content
 */
export class PlaceholderManager {
  /**
   * Identify placeholders in content
   */
  identifyPlaceholders(content: string): Placeholder[] {
    const placeholders: Placeholder[] = [];
    const lines = content.split('\n');

    // Pattern 1: [TODO: description]
    const todoRegex = /\[TODO:\s*([^\]]+)\]/g;
    
    // Pattern 2: {{variable_name}} that wasn't substituted
    const unsubstitutedRegex = /\{\{([a-zA-Z0-9_\.]+)\}\}/g;

    lines.forEach((line, index) => {
      const lineNumber = index + 1;

      // Find TODO placeholders
      let match;
      while ((match = todoRegex.exec(line)) !== null) {
        placeholders.push({
          location: `Line ${lineNumber}`,
          description: match[1].trim(),
          example: this.generateExample(match[1].trim())
        });
      }

      // Find unsubstituted variables
      while ((match = unsubstitutedRegex.exec(line)) !== null) {
        placeholders.push({
          location: `Line ${lineNumber}`,
          description: `Missing value for: ${match[1]}`,
          example: this.generateExample(match[1])
        });
      }
    });

    return placeholders;
  }

  /**
   * Mark sections requiring human input with clear indicators
   */
  markPlaceholders(content: string): string {
    // Already marked with [TODO: ...] format
    // Add additional markers for visibility
    return content.replace(
      /\[TODO:\s*([^\]]+)\]/g,
      '⚠️ [TODO: $1] ⚠️'
    );
  }

  /**
   * Generate example value for a placeholder
   */
  private generateExample(description: string): string | undefined {
    const lowerDesc = description.toLowerCase();

    if (lowerDesc.includes('project') && lowerDesc.includes('name')) {
      return 'my-awesome-project';
    }
    if (lowerDesc.includes('description')) {
      return 'A brief description of what this project does';
    }
    if (lowerDesc.includes('version')) {
      return '1.0.0';
    }
    if (lowerDesc.includes('author')) {
      return 'Your Name <your.email@example.com>';
    }
    if (lowerDesc.includes('url') || lowerDesc.includes('endpoint')) {
      return 'https://api.example.com/v1/resource';
    }
    if (lowerDesc.includes('database')) {
      return 'PostgreSQL 14+';
    }
    if (lowerDesc.includes('port')) {
      return '3000';
    }

    return undefined;
  }

  /**
   * Get summary of placeholders
   */
  getPlaceholderSummary(placeholders: Placeholder[]): string {
    if (placeholders.length === 0) {
      return 'No placeholders found - content is complete';
    }

    const summary = [
      `Found ${placeholders.length} placeholder(s) requiring human input:`,
      ...placeholders.map((p, i) => `  ${i + 1}. ${p.location}: ${p.description}`)
    ];

    return summary.join('\n');
  }
}

/**
 * Documentation Content Generator - Generates actual file content from templates
 */
export class DocumentationContentGenerator implements ContentGenerator {
  private templateEngine: any; // TemplateEngine interface
  private placeholderManager: PlaceholderManager;
  private adapters: Map<ProjectType, ContentAdapter>;

  constructor(templateEngine: any) {
    this.templateEngine = templateEngine;
    this.placeholderManager = new PlaceholderManager();
    
    // Initialize adapters
    this.adapters = new Map<ProjectType, ContentAdapter>();
    this.adapters.set(ProjectType.FRONTEND_ONLY, new FrontendAdapter());
    this.adapters.set(ProjectType.BACKEND_ONLY, new BackendAdapter());
    this.adapters.set(ProjectType.MOBILE, new MobileAdapter());
  }

  /**
   * Generate content for all files in the documentation structure
   */
  generateContent(
    structure: DocumentationStructure,
    projectInfo: ProjectInfo,
    analysis: AnalysisResult
  ): GeneratedContent[] {
    const generatedContent: GeneratedContent[] = [];
    const totalFiles = structure.files.length;
    let processedFiles = 0;

    console.log(`Generating content for ${totalFiles} files...`);

    // Process each file
    for (const fileNode of structure.files) {
      try {
        const content = this.generateFileContent(fileNode, projectInfo, analysis);
        generatedContent.push(content);
        processedFiles++;

        // Log progress every 10 files
        if (processedFiles % 10 === 0 || processedFiles === totalFiles) {
          console.log(`Progress: ${processedFiles}/${totalFiles} files generated`);
        }
      } catch (error) {
        console.error(`Error generating content for ${fileNode.path}:`, error);
        
        // Create error content
        generatedContent.push({
          filePath: fileNode.path,
          content: this.createErrorContent(fileNode, error),
          tokenCount: 0,
          placeholders: [],
          warnings: [`Failed to generate content: ${error instanceof Error ? error.message : 'Unknown error'}`]
        });
      }
    }

    console.log(`Content generation complete: ${generatedContent.length} files generated`);

    return generatedContent;
  }

  /**
   * Generate content for a single file
   */
  private generateFileContent(
    fileNode: FileNode,
    projectInfo: ProjectInfo,
    analysis: AnalysisResult
  ): GeneratedContent {
    // Build template context
    const context = this.buildTemplateContext(projectInfo, analysis, fileNode);

    // Load and render template
    const template = this.templateEngine.loadTemplate(fileNode.template, projectInfo.language);
    const renderResult = this.templateEngine.renderWithValidation(template, context, {
      tokenLimit: fileNode.tokenLimit,
      warnThreshold: 0.9
    });

    let content = renderResult.content;
    const warnings = [...renderResult.warnings];

    // Apply content adapters based on project type
    content = this.applyContentAdapters(content, projectInfo.type, fileNode.type);

    // Identify placeholders
    const placeholders = this.placeholderManager.identifyPlaceholders(content);

    // Add placeholder warnings
    if (placeholders.length > 0) {
      warnings.push(`Contains ${placeholders.length} placeholder(s) requiring human input`);
    }

    // Count tokens in final content
    const tokenCount = this.templateEngine.countTokens(content);

    return {
      filePath: fileNode.path,
      content,
      tokenCount,
      placeholders,
      warnings
    };
  }

  /**
   * Build template context from project info and analysis
   */
  private buildTemplateContext(
    projectInfo: ProjectInfo,
    analysis: AnalysisResult,
    fileNode: FileNode
  ): any {
    return {
      projectInfo,
      analysis,
      techStack: projectInfo.techStack,
      customData: {
        fileName: fileNode.name,
        filePath: fileNode.path,
        fileType: fileNode.type,
        dependencies: fileNode.dependencies,
        // Add computed values
        hasBackend: !!projectInfo.techStack.backend,
        hasFrontend: !!projectInfo.techStack.frontend,
        hasDatabase: !!projectInfo.techStack.database,
        hasInfrastructure: !!projectInfo.techStack.infrastructure,
        isMobile: projectInfo.type === ProjectType.MOBILE,
        isFullStack: projectInfo.type === ProjectType.FULL_STACK,
        // Tech stack flags
        usesTypeScript: projectInfo.techStack.frontend?.language === 'TypeScript' ||
                       projectInfo.techStack.backend?.language === 'TypeScript',
        usesReact: projectInfo.techStack.frontend?.framework.toLowerCase().includes('react'),
        usesVue: projectInfo.techStack.frontend?.framework.toLowerCase().includes('vue'),
        usesNextJs: projectInfo.techStack.frontend?.framework.toLowerCase().includes('next'),
        // Team context
        isSmallTeam: projectInfo.teamContext.size === 'solo' || projectInfo.teamContext.size === '2-5',
        isRapidPrototype: projectInfo.teamContext.developmentPace === 'rapid-prototyping',
        // Security and compliance
        requiresHighSecurity: projectInfo.constraints.security === 'high',
        hasComplianceRequirements: projectInfo.constraints.compliance.length > 0
      }
    };
  }

  /**
   * Apply content adapters based on project type
   */
  private applyContentAdapters(
    content: string,
    projectType: ProjectType,
    fileType: FileType
  ): string {
    // Get adapter for project type
    const adapter = this.adapters.get(projectType);
    
    if (!adapter) {
      // No adapter needed for full-stack or desktop
      return content;
    }

    // Apply adapter only to relevant file types
    const shouldAdapt = 
      fileType === FileType.ARCHITECTURE ||
      fileType === FileType.RULES ||
      fileType === FileType.FLOW ||
      fileType === FileType.CORE;

    if (shouldAdapt) {
      return adapter.adapt(content, projectType);
    }

    return content;
  }

  /**
   * Create error content when generation fails
   */
  private createErrorContent(fileNode: FileNode, error: any): string {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    return `# ${fileNode.name}

⚠️ **Error generating content for this file** ⚠️

**Error:** ${errorMessage}

**File Type:** ${fileNode.type}
**Template:** ${fileNode.template}
**Expected Token Limit:** ${fileNode.tokenLimit}

[TODO: Manually create content for this file]

## Dependencies
${fileNode.dependencies.length > 0 
  ? fileNode.dependencies.map(dep => `- ${dep}`).join('\n')
  : 'No dependencies'
}
`;
  }
}
