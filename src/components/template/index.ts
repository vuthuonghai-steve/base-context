/**
 * Template Engine - Loads and processes templates
 */

import * as fs from 'fs';
import * as path from 'path';
import { Template, TemplateContext, Language, DocumentationGeneratorError, ErrorCategory } from '../../types';

export interface RenderOptions {
  tokenLimit?: number;
  warnThreshold?: number; // Percentage (e.g., 0.9 for 90%)
}

export interface RenderResult {
  content: string;
  tokenCount: number;
  warnings: string[];
  exceedsLimit: boolean;
}

export interface TemplateEngine {
  loadTemplate(name: string, language?: Language): Template;
  render(template: Template, context: TemplateContext, options?: RenderOptions): string;
  renderWithValidation(template: Template, context: TemplateContext, options: RenderOptions): RenderResult;
  countTokens(content: string): number;
}

/**
 * Template Engine implementation that loads, parses, and renders templates
 */
export class DocumentationTemplateEngine implements TemplateEngine {
  private templateCache: Map<string, Template> = new Map();
  private readonly templatesBasePath: string;

  constructor(templatesBasePath?: string) {
    // Default to templates directory in project root
    this.templatesBasePath = templatesBasePath || path.join(__dirname, '../../../templates');
  }

  /**
   * Load a template by name and language
   * Supports caching to avoid repeated file reads
   */
  loadTemplate(name: string, language: Language = Language.VIETNAMESE): Template {
    const cacheKey = `${language}:${name}`;
    
    // Check cache first
    if (this.templateCache.has(cacheKey)) {
      return this.templateCache.get(cacheKey)!;
    }

    // Construct template path
    const templatePath = this.getTemplatePath(name, language);

    // Check if template exists
    if (!fs.existsSync(templatePath)) {
      // Try fallback to English if Vietnamese not found
      if (language === Language.VIETNAMESE) {
        const englishPath = this.getTemplatePath(name, Language.ENGLISH);
        if (fs.existsSync(englishPath)) {
          console.warn(`Vietnamese template not found for ${name}, using English fallback`);
          return this.loadTemplate(name, Language.ENGLISH);
        }
      }
      
      throw new DocumentationGeneratorError(
        `Template not found: ${name} (language: ${language})`,
        ErrorCategory.TEMPLATE,
        false,
        { name, language, path: templatePath }
      );
    }

    try {
      // Read template content
      const content = fs.readFileSync(templatePath, 'utf-8');

      // Parse template
      const template = this.parseTemplate(name, content, language);

      // Cache the template
      this.templateCache.set(cacheKey, template);

      return template;
    } catch (error) {
      throw new DocumentationGeneratorError(
        `Failed to load template: ${name}`,
        ErrorCategory.TEMPLATE,
        false,
        { name, language, error }
      );
    }
  }

  /**
   * Render a template with the provided context
   * Handles variable substitution and conditional sections
   */
  render(template: Template, context: TemplateContext, options?: RenderOptions): string {
    let rendered = template.content;

    // Process conditional sections first
    rendered = this.processConditionalSections(rendered, template.sections, context);

    // Substitute variables
    rendered = this.substituteVariables(rendered, context);

    // Validate token limits if options provided
    if (options?.tokenLimit) {
      const tokenCount = this.countTokens(rendered);
      if (tokenCount > options.tokenLimit) {
        console.warn(
          `Warning: Rendered template "${template.name}" exceeds token limit. ` +
          `Tokens: ${tokenCount}, Limit: ${options.tokenLimit}`
        );
      }
    }

    return rendered;
  }

  /**
   * Render a template with token validation and warnings
   * Returns detailed information about the rendering result
   */
  renderWithValidation(template: Template, context: TemplateContext, options: RenderOptions): RenderResult {
    const warnings: string[] = [];
    
    // Render the template
    let rendered = template.content;
    rendered = this.processConditionalSections(rendered, template.sections, context);
    rendered = this.substituteVariables(rendered, context);

    // Count tokens
    const tokenCount = this.countTokens(rendered);

    // Check token limit
    let exceedsLimit = false;
    if (options.tokenLimit) {
      const limit = options.tokenLimit;
      const warnThreshold = options.warnThreshold || 0.9;
      const warnLimit = Math.floor(limit * warnThreshold);

      if (tokenCount > limit) {
        exceedsLimit = true;
        warnings.push(
          `Token limit exceeded: ${tokenCount} tokens (limit: ${limit}). ` +
          `Consider reducing content by ${tokenCount - limit} tokens.`
        );
      } else if (tokenCount > warnLimit) {
        const percentage = Math.round((tokenCount / limit) * 100);
        warnings.push(
          `Approaching token limit: ${tokenCount} tokens (${percentage}% of ${limit}). ` +
          `${limit - tokenCount} tokens remaining.`
        );
      }
    }

    // Check for unresolved placeholders
    const placeholderRegex = /\[TODO:\s*([^\]]+)\]/g;
    let match;
    while ((match = placeholderRegex.exec(rendered)) !== null) {
      warnings.push(`Unresolved placeholder: ${match[1]}`);
    }

    return {
      content: rendered,
      tokenCount,
      warnings,
      exceedsLimit
    };
  }

  /**
   * Count tokens in content using approximate counting (words * 1.3)
   */
  countTokens(content: string): number {
    // Remove extra whitespace and split into words
    const words = content
      .trim()
      .replace(/\s+/g, ' ')
      .split(' ')
      .filter(word => word.length > 0);

    // Approximate token count: words * 1.3
    return Math.ceil(words.length * 1.3);
  }

  /**
   * Get the file system path for a template
   */
  private getTemplatePath(name: string, language: Language): string {
    // The name parameter may include directory paths (e.g., 'rules/CODING.md' or 'CORE.md')
    // We need to ensure .md extension is added only if not already present
    const templateName = name.endsWith('.md') ? name : `${name}.md`;
    return path.join(this.templatesBasePath, language, templateName);
  }

  /**
   * Parse template content to extract variables and sections
   */
  private parseTemplate(name: string, content: string, language: Language): Template {
    const variables: string[] = [];
    const sections: Array<{ name: string; required: boolean; conditional?: string }> = [];

    // Extract variables (format: {{variable_name}})
    const variableRegex = /\{\{([a-zA-Z0-9_\.]+)\}\}/g;
    let match;
    while ((match = variableRegex.exec(content)) !== null) {
      const varName = match[1];
      if (!variables.includes(varName)) {
        variables.push(varName);
      }
    }

    // Extract conditional sections (format: {{#if condition}}...{{/if}})
    const sectionRegex = /\{\{#if\s+([a-zA-Z0-9_\.]+)\}\}([\s\S]*?)\{\{\/if\}\}/g;
    while ((match = sectionRegex.exec(content)) !== null) {
      const condition = match[1];
      sections.push({
        name: condition,
        required: false,
        conditional: condition
      });
    }

    // Extract optional sections (format: {{#optional section_name}}...{{/optional}})
    const optionalRegex = /\{\{#optional\s+([a-zA-Z0-9_]+)\}\}([\s\S]*?)\{\{\/optional\}\}/g;
    while ((match = optionalRegex.exec(content)) !== null) {
      const sectionName = match[1];
      sections.push({
        name: sectionName,
        required: false
      });
    }

    return {
      name,
      content,
      variables,
      sections,
      language
    };
  }

  /**
   * Process conditional sections based on context
   */
  private processConditionalSections(
    content: string,
    sections: Array<{ name: string; required: boolean; conditional?: string }>,
    context: TemplateContext
  ): string {
    let processed = content;

    // Process {{#if condition}}...{{/if}} blocks
    const ifRegex = /\{\{#if\s+([a-zA-Z0-9_\.]+)\}\}([\s\S]*?)\{\{\/if\}\}/g;
    processed = processed.replace(ifRegex, (match, condition, blockContent) => {
      const shouldInclude = this.evaluateCondition(condition, context);
      return shouldInclude ? blockContent : '';
    });

    // Process {{#optional section_name}}...{{/optional}} blocks
    const optionalRegex = /\{\{#optional\s+([a-zA-Z0-9_]+)\}\}([\s\S]*?)\{\{\/optional\}\}/g;
    processed = processed.replace(optionalRegex, (match, sectionName, blockContent) => {
      // Optional sections are always included unless explicitly excluded
      return blockContent;
    });

    return processed;
  }

  /**
   * Evaluate a condition against the context
   */
  private evaluateCondition(condition: string, context: TemplateContext): boolean {
    // Handle dot notation for nested properties
    const parts = condition.split('.');
    let value: any = context;

    for (const part of parts) {
      if (value && typeof value === 'object' && part in value) {
        value = value[part];
      } else {
        return false;
      }
    }

    // Truthy check
    return !!value;
  }

  /**
   * Substitute variables in content with values from context
   */
  private substituteVariables(content: string, context: TemplateContext): string {
    const variableRegex = /\{\{([a-zA-Z0-9_\.]+)\}\}/g;

    return content.replace(variableRegex, (match, varName) => {
      const value = this.getNestedValue(varName, context);
      
      if (value === undefined || value === null) {
        // Keep placeholder if value not found
        return `[TODO: ${varName}]`;
      }

      // Handle different value types
      if (typeof value === 'object') {
        return JSON.stringify(value, null, 2);
      }

      return String(value);
    });
  }

  /**
   * Get nested value from context using dot notation
   */
  private getNestedValue(path: string, context: TemplateContext): any {
    const parts = path.split('.');
    let value: any = context;

    for (const part of parts) {
      if (value && typeof value === 'object' && part in value) {
        value = value[part];
      } else {
        return undefined;
      }
    }

    return value;
  }

  /**
   * Clear the template cache
   */
  clearCache(): void {
    this.templateCache.clear();
  }
}
