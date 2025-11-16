/**
 * Template Command - Export default templates for customization
 * 
 * This command exports the default templates to a local directory
 * so users can customize them for their projects.
 */

import * as fs from 'fs';
import * as path from 'path';
import { DocumentationTemplateEngine } from '../../components/template';
import { Language } from '../../types';

export interface TemplateOptions {
  output?: string;
  language?: string;
  verbose?: boolean;
}

/**
 * Copy directory recursively
 */
function copyDirectory(src: string, dest: string): void {
  // Create destination directory
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  // Read source directory
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

/**
 * Execute the template command
 */
export async function templateCommand(options: TemplateOptions): Promise<void> {
  try {
    const outputPath = options.output || path.join(process.cwd(), 'templates');
    const language = options.language || 'both';

    if (options.verbose) {
      console.log(`Exporting templates to: ${outputPath}`);
      console.log(`Language: ${language}`);
    }

    console.log('📦 Exporting default templates...\n');

    // Find templates directory (in node_modules or local)
    let templatesSource: string;
    
    // Try to find templates in the package
    const packageTemplates = path.join(__dirname, '..', '..', '..', 'templates');
    const localTemplates = path.join(process.cwd(), 'templates');

    if (fs.existsSync(packageTemplates)) {
      templatesSource = packageTemplates;
    } else if (fs.existsSync(localTemplates)) {
      templatesSource = localTemplates;
    } else {
      throw new Error('Templates directory not found');
    }

    // Check if output directory already exists
    if (fs.existsSync(outputPath)) {
      console.log('⚠️  Output directory already exists');
      console.log('   Existing files will be overwritten\n');
    }

    // Copy templates based on language preference
    if (language === 'both' || language === 'all') {
      // Copy all languages
      copyDirectory(templatesSource, outputPath);
      console.log('✅ Exported templates for all languages');
    } else {
      // Copy specific language
      const langPath = path.join(templatesSource, language);
      if (!fs.existsSync(langPath)) {
        throw new Error(`Templates for language "${language}" not found`);
      }
      const destLangPath = path.join(outputPath, language);
      copyDirectory(langPath, destLangPath);
      console.log(`✅ Exported templates for language: ${language}`);
    }

    console.log(`\n📁 Templates exported to: ${outputPath}`);
    
    // Validate exported templates
    if (options.verbose) {
      console.log('\n🔍 Validating exported templates...');
      try {
        const templateEngine = new DocumentationTemplateEngine(outputPath);
        const testTemplates = ['CORE', 'CLAUDE', 'rules/CODING'];
        let validCount = 0;
        
        for (const templateName of testTemplates) {
          try {
            templateEngine.loadTemplate(templateName, Language.VIETNAMESE);
            validCount++;
          } catch (error) {
            console.warn(`   ⚠️  Could not load template: ${templateName}`);
          }
        }
        
        console.log(`   ✅ Validated ${validCount}/${testTemplates.length} templates`);
      } catch (error) {
        console.warn('   ⚠️  Template validation skipped');
      }
    }
    
    console.log('\nYou can now customize these templates for your project.');
    console.log('\nTo use custom templates:');
    console.log('1. Edit the templates in the exported directory');
    console.log('2. Add "templatesPath": "./templates" to your ai-docs.config.json');
    console.log('3. Run: ai-docs-gen generate --config ai-docs.config.json\n');

  } catch (error) {
    if (error instanceof Error) {
      console.error('\n❌ Error exporting templates:', error.message);
      if (options.verbose) {
        console.error('\nStack trace:', error.stack);
      }
    }
    throw error;
  }
}
