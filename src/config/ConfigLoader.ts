/**
 * ConfigLoader - Load and validate project configuration
 * 
 * Supports:
 * - JSON format (ai-docs.config.json)
 * - JavaScript format (ai-docs.config.js) with module.exports
 * - Environment variable interpolation
 * - Hooks for beforeGenerate and afterGenerate
 * - JSON schema validation
 */

import * as fs from 'fs';
import * as path from 'path';
import { ProjectInfo } from '../types';

export interface ConfigHooks {
  beforeGenerate?: (config: ProjectInfo) => Promise<ProjectInfo> | ProjectInfo;
  afterGenerate?: (config: ProjectInfo, result: any) => Promise<void> | void;
}

export interface ConfigFile extends ProjectInfo {
  hooks?: ConfigHooks;
  templatesPath?: string;
}

export class ConfigLoader {
  /**
   * Load configuration from file
   * Supports both .json and .js formats
   */
  static async load(configPath: string): Promise<ConfigFile> {
    const absolutePath = path.resolve(configPath);

    // Check if file exists
    if (!fs.existsSync(absolutePath)) {
      throw new Error(`Configuration file not found: ${configPath}`);
    }

    const ext = path.extname(absolutePath);

    if (ext === '.json') {
      return this.loadJSON(absolutePath);
    } else if (ext === '.js') {
      return this.loadJS(absolutePath);
    } else {
      throw new Error(`Unsupported configuration file format: ${ext}. Use .json or .js`);
    }
  }

  /**
   * Load JSON configuration file
   */
  private static loadJSON(filePath: string): ConfigFile {
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      
      // Interpolate environment variables
      const interpolated = this.interpolateEnvVars(content);
      
      // Parse JSON
      const config = JSON.parse(interpolated);
      
      // Validate and set defaults
      return this.validateAndSetDefaults(config);
      
    } catch (error) {
      if (error instanceof SyntaxError) {
        throw new Error(`Invalid JSON in configuration file: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Load JavaScript configuration file
   */
  private static loadJS(filePath: string): ConfigFile {
    try {
      // Clear require cache to allow reloading
      delete require.cache[require.resolve(filePath)];
      
      // Load the module
      const config = require(filePath);
      
      // Handle both module.exports and default export
      const configData = config.default || config;
      
      // Validate and set defaults
      return this.validateAndSetDefaults(configData);
      
    } catch (error) {
      throw new Error(`Failed to load JavaScript configuration: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Interpolate environment variables in string
   * Supports ${VAR_NAME} syntax
   */
  private static interpolateEnvVars(content: string): string {
    return content.replace(/\$\{([^}]+)\}/g, (match, varName) => {
      const value = process.env[varName];
      if (value === undefined) {
        console.warn(`Warning: Environment variable ${varName} is not defined, using empty string`);
        return '';
      }
      return value;
    });
  }

  /**
   * Validate configuration and set defaults
   */
  private static validateAndSetDefaults(config: any): ConfigFile {
    // Validate required fields
    const errors: string[] = [];

    if (!config.name || typeof config.name !== 'string') {
      errors.push('Missing or invalid required field: name (must be a string)');
    }

    if (!config.type || typeof config.type !== 'string') {
      errors.push('Missing or invalid required field: type (must be a string)');
    }

    const validTypes = ['frontend-only', 'backend-only', 'fullstack', 'mobile', 'desktop'];
    if (config.type && !validTypes.includes(config.type)) {
      errors.push(`Invalid project type: ${config.type}. Must be one of: ${validTypes.join(', ')}`);
    }

    if (!config.techStack || typeof config.techStack !== 'object') {
      errors.push('Missing or invalid required field: techStack (must be an object)');
    }

    if (errors.length > 0) {
      throw new Error(`Configuration validation failed:\n  - ${errors.join('\n  - ')}`);
    }

    // Set defaults for optional fields
    config.language = config.language || 'vi';
    
    config.teamContext = config.teamContext || {
      size: 'small',
      experienceLevel: 'mixed',
      developmentPace: 'production-grade'
    };
    
    config.constraints = config.constraints || {
      security: 'standard',
      performance: 'standard',
      compliance: ['none']
    };

    // Validate hooks if provided
    if (config.hooks) {
      if (config.hooks.beforeGenerate && typeof config.hooks.beforeGenerate !== 'function') {
        throw new Error('hooks.beforeGenerate must be a function');
      }
      if (config.hooks.afterGenerate && typeof config.hooks.afterGenerate !== 'function') {
        throw new Error('hooks.afterGenerate must be a function');
      }
    }

    return config as ConfigFile;
  }

  /**
   * Create JSON schema for configuration validation
   */
  static getJSONSchema(): object {
    return {
      $schema: 'http://json-schema.org/draft-07/schema#',
      type: 'object',
      required: ['name', 'type', 'techStack'],
      properties: {
        name: {
          type: 'string',
          description: 'Project name'
        },
        type: {
          type: 'string',
          enum: ['frontend-only', 'backend-only', 'fullstack', 'mobile', 'desktop'],
          description: 'Project type'
        },
        language: {
          type: 'string',
          enum: ['en', 'vi'],
          default: 'vi',
          description: 'Documentation language'
        },
        techStack: {
          type: 'object',
          description: 'Technology stack configuration',
          properties: {
            frontend: {
              type: 'object',
              properties: {
                framework: { type: 'string' },
                version: { type: 'string' },
                language: { type: 'string' },
                stateManagement: { type: 'string' },
                styling: { type: 'string' },
                uiComponents: { type: 'string' }
              }
            },
            backend: {
              type: 'object',
              properties: {
                runtime: { type: 'string' },
                version: { type: 'string' },
                framework: { type: 'string' },
                language: { type: 'string' },
                database: { type: 'string' },
                orm: { type: 'string' },
                authentication: { type: 'string' },
                apiType: { type: 'string', enum: ['REST', 'GraphQL', 'gRPC'] }
              }
            },
            database: {
              type: 'object',
              properties: {
                type: { type: 'string' },
                version: { type: 'string' },
                orm: { type: 'string' }
              }
            },
            infrastructure: {
              type: 'object',
              properties: {
                hosting: { type: 'string' },
                cicd: { type: 'string' },
                monitoring: { type: 'string' },
                logging: { type: 'string' }
              }
            }
          }
        },
        teamContext: {
          type: 'object',
          properties: {
            size: {
              type: 'string',
              enum: ['solo', '2-5', '6-10', '10+']
            },
            experienceLevel: {
              type: 'string',
              enum: ['junior', 'mixed', 'senior']
            },
            developmentPace: {
              type: 'string',
              enum: ['rapid-prototyping', 'production-grade', 'maintenance']
            }
          }
        },
        constraints: {
          type: 'object',
          properties: {
            security: {
              type: 'string',
              enum: ['standard', 'high']
            },
            performance: {
              type: 'string',
              enum: ['standard', 'high-traffic', 'real-time']
            },
            compliance: {
              type: 'array',
              items: { type: 'string' }
            }
          }
        },
        templatesPath: {
          type: 'string',
          description: 'Path to custom templates directory'
        }
      }
    };
  }

  /**
   * Export JSON schema to file
   */
  static exportJSONSchema(outputPath: string): void {
    const schema = this.getJSONSchema();
    fs.writeFileSync(outputPath, JSON.stringify(schema, null, 2), 'utf-8');
  }
}
