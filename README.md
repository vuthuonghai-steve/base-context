# AI Documentation Generator

A command-line tool that analyzes software projects and generates comprehensive, structured documentation to help AI coding assistants understand codebases.

## Project Structure

```
src/
├── types/              # Core type definitions
│   └── index.ts        # All TypeScript interfaces and enums
├── components/         # Main components
│   ├── analyzer/       # Project analysis
│   ├── generator/      # Structure and content generation
│   ├── validator/      # Documentation validation
│   ├── template/       # Template engine
│   ├── output/         # Output formatting
│   ├── writer/         # File system operations
│   └── cli/            # CLI interface
├── orchestrator/       # Pipeline coordination
│   └── index.ts
└── index.ts           # Main entry point
```

## Features

- 🚀 **Interactive CLI** - Guided prompts to collect project information
- 📝 **Configuration Files** - Support for JSON configuration files
- 🌍 **Multi-language** - Generate documentation in Vietnamese or English
- 🎯 **Project Type Detection** - Automatically adapts to frontend, backend, full-stack, mobile, or desktop projects
- 📊 **Token Tracking** - Ensures documentation stays within AI context limits
- ✅ **Validation** - Comprehensive validation of generated documentation
- 🔧 **Customizable** - Template-based system for easy customization

## Installation

### Local Development

```bash
# Clone the repository
git clone <repository-url>
cd ai-docs-generator

# Install dependencies
npm install

# Build the project
npm run build
```

### Global Installation

To use the CLI globally from anywhere:

```bash
# Install globally from npm (when published)
npm install -g ai-docs-generator

# Or link locally for development
npm link

# Now you can use the CLI from anywhere
ai-docs-gen
```

### Using Without Installation

You can also use npx to run without installing:

```bash
npx ai-docs-generator
```

## Usage

### Commands

The AI Documentation Generator provides several commands:

```bash
ai-docs-gen init              # Interactive setup wizard (default)
ai-docs-gen generate          # Generate from config file
ai-docs-gen validate          # Validate existing documentation
ai-docs-gen update            # Update templates to latest version
ai-docs-gen template          # Export templates for customization
ai-docs-gen migrate           # Migrate to new version
```

### Interactive Mode (init command)

Run the interactive wizard to set up documentation:

```bash
ai-docs-gen init

# With options
ai-docs-gen init --verbose
ai-docs-gen init --dry-run    # Preview without writing files
```

The CLI will guide you through a series of prompts to collect:
- Project name and type
- Documentation language (Vietnamese/English)
- Tech stack details (frontend, backend, database, infrastructure)
- Team context (size, experience level, development pace)
- Project constraints (security, performance, compliance)

### Generate from Configuration File

Create documentation from a configuration file without interactive prompts:

```bash
ai-docs-gen generate --config ai-docs.config.json

# With options
ai-docs-gen generate --config ai-docs.config.json --verbose
ai-docs-gen generate --config ai-docs.config.json --dry-run
```

### Validate Existing Documentation

Check your existing documentation for issues:

```bash
ai-docs-gen validate

# Validate specific path
ai-docs-gen validate --path ./my-project

# With verbose output
ai-docs-gen validate --verbose
```

### Export Templates for Customization

Export default templates to customize for your project:

```bash
ai-docs-gen template

# Export to specific directory
ai-docs-gen template --output ./my-templates

# Export specific language
ai-docs-gen template --language vi
ai-docs-gen template --language en

# With validation
ai-docs-gen template --verbose
```

### Migrate to New Version

Migrate documentation when upgrading to a new version:

```bash
ai-docs-gen migrate --from 1.0.0 --to 2.0.0

# Preview changes without applying
ai-docs-gen migrate --from 1.0.0 --to 2.0.0 --dry-run

# Preserve custom modifications
ai-docs-gen migrate --from 1.0.0 --to 2.0.0 --preserve
```

### Configuration File Formats

#### JSON Format (ai-docs.config.json)

```json
{
  "name": "my-project",
  "type": "fullstack",
  "language": "vi",
  "techStack": {
    "frontend": {
      "framework": "React",
      "version": "18.2.0",
      "language": "TypeScript",
      "stateManagement": "Redux Toolkit",
      "styling": "Tailwind CSS",
      "uiComponents": "Material-UI"
    },
    "backend": {
      "runtime": "Node.js",
      "version": "18.x",
      "framework": "Express",
      "language": "TypeScript",
      "database": "PostgreSQL",
      "orm": "Prisma",
      "authentication": "JWT",
      "apiType": "REST"
    },
    "database": {
      "type": "PostgreSQL",
      "version": "14",
      "orm": "Prisma"
    },
    "infrastructure": {
      "hosting": "AWS",
      "cicd": "GitHub Actions",
      "monitoring": "CloudWatch",
      "logging": "Winston"
    }
  },
  "teamContext": {
    "size": "2-5",
    "experienceLevel": "mixed",
    "developmentPace": "production-grade"
  },
  "constraints": {
    "security": "high",
    "performance": "high-traffic",
    "compliance": ["gdpr"]
  },
  "templatesPath": "./custom-templates"
}
```

#### JavaScript Format (ai-docs.config.js)

For advanced use cases with dynamic configuration and hooks:

```javascript
module.exports = {
  name: process.env.PROJECT_NAME || 'my-project',
  type: 'fullstack',
  language: process.env.DOCS_LANGUAGE || 'vi',
  
  techStack: {
    // ... same as JSON format
  },
  
  // Optional: Custom templates directory
  templatesPath: './custom-templates',
  
  // Optional: Hooks for custom logic
  hooks: {
    beforeGenerate: async (config) => {
      console.log('Running beforeGenerate hook...');
      // Modify config if needed
      return config;
    },
    
    afterGenerate: async (config, result) => {
      console.log('Running afterGenerate hook...');
      // Post-processing tasks
    }
  }
};
```

### Environment Variables

Configuration files support environment variable interpolation:

```json
{
  "name": "${PROJECT_NAME}",
  "language": "${DOCS_LANGUAGE}",
  "techStack": {
    "frontend": {
      "framework": "${FRONTEND_FRAMEWORK}"
    }
  }
}
```

Then set environment variables:

```bash
export PROJECT_NAME="my-app"
export DOCS_LANGUAGE="vi"
export FRONTEND_FRAMEWORK="React"

ai-docs-gen generate --config ai-docs.config.json
```

## Example Configurations

The `examples/` directory contains sample configuration files for different project types:

- `fullstack-config.json` - Full-stack web application
- `frontend-config.json` - Frontend-only application
- `backend-config.json` - Backend API service
- `mobile-config.json` - Mobile application

## Generated Documentation Structure

The tool generates a comprehensive documentation structure:

```
.claude/
├── CLAUDE.md                    # AI assistant instructions
├── CORE.md                      # Project core information
├── rules/                       # Coding rules and conventions
│   ├── _INDEX.md
│   ├── CODING.md               # General coding conventions
│   ├── TYPESCRIPT.md           # TypeScript-specific rules
│   ├── REACT.md                # React patterns (if applicable)
│   ├── VUE.md                  # Vue patterns (if applicable)
│   └── API.md                  # API conventions (if applicable)
├── architecture/                # System architecture
│   ├── _INDEX.md
│   ├── OVERVIEW.md             # High-level architecture
│   ├── FRONTEND.md             # Frontend architecture
│   ├── BACKEND.md              # Backend architecture
│   ├── DATABASE.md             # Database design
│   └── INFRASTRUCTURE.md       # DevOps and deployment
├── flows/                       # Business logic flows
│   ├── _INDEX.md
│   └── _TEMPLATE.md            # Template for creating flows
├── references/                  # Reference documentation
│   └── _INDEX.md
└── examples/                    # Code examples
    └── _INDEX.md
```

## Token Limits

The generator enforces token limits to ensure documentation is consumable by AI assistants:

- **CORE.md**: 1,000 tokens
- **Rules files**: 3,000 tokens each
- **Architecture files**: 4,000 tokens each
- **Flow files**: 2,500 tokens each
- **Index files**: 500 tokens each

## Validation

The tool performs comprehensive validation:

- ✅ All directories have index files
- ✅ Required core files exist (CLAUDE.md, CORE.md)
- ✅ All links point to existing files
- ✅ Token limits are respected
- ✅ Consistent terminology throughout

## Next Steps After Generation

1. **Fill in placeholders** - Review files marked with `[TODO: ...]` and add project-specific details
2. **Customize CORE.md** - Add critical project rules and conventions
3. **Create flow documents** - Document key business logic flows using the template
4. **Add examples** - Include code examples specific to your project
5. **Review architecture** - Ensure architecture documentation matches your actual system

## Template Customization

The generator uses a template-based system that you can customize to match your team's needs.

### Template Structure

Templates are organized by language in the `templates/` directory:

```
templates/
├── en/                          # English templates
│   ├── CLAUDE.md
│   ├── CORE.md
│   ├── _INDEX.md
│   ├── rules/
│   │   ├── CODING.md
│   │   ├── TYPESCRIPT.md
│   │   ├── REACT.md
│   │   ├── VUE.md
│   │   └── API.md
│   ├── architecture/
│   │   ├── OVERVIEW.md
│   │   ├── FRONTEND.md
│   │   ├── BACKEND.md
│   │   ├── DATABASE.md
│   │   └── INFRASTRUCTURE.md
│   └── flows/
│       └── _TEMPLATE.md
└── vi/                          # Vietnamese templates
    └── (same structure as en/)
```

### Modifying Existing Templates

1. Navigate to the template file you want to modify (e.g., `templates/vi/CORE.md`)
2. Edit the template content using template variables:
   - `{{projectName}}` - Project name
   - `{{projectType}}` - Project type (fullstack, frontend-only, etc.)
   - `{{techStack.frontend.framework}}` - Frontend framework
   - `{{techStack.backend.framework}}` - Backend framework
   - And other properties from the ProjectInfo interface
3. Use conditional sections for project-type-specific content:
   ```markdown
   {{#if hasFrontend}}
   ## Frontend Architecture
   ...
   {{/if}}
   ```
4. Rebuild the project: `npm run build`

### Adding New Templates

To add a new template file:

1. Create the template file in the appropriate directory:
   ```bash
   # For Vietnamese
   touch templates/vi/rules/MY_NEW_RULE.md
   
   # For English
   touch templates/en/rules/MY_NEW_RULE.md
   ```

2. Add the template content with variables and sections

3. Update the analyzer logic in `src/components/analyzer/index.ts` to include your new template in the file specifications

4. Rebuild and test: `npm run build && npm start`

### Template Variables Reference

Common template variables available in all templates:

- `projectName` - Name of the project
- `projectType` - Type of project (fullstack, frontend-only, backend-only, mobile, desktop)
- `language` - Documentation language (vi, en)
- `techStack.frontend.*` - Frontend technology details
- `techStack.backend.*` - Backend technology details
- `techStack.database.*` - Database details
- `techStack.infrastructure.*` - Infrastructure details
- `teamContext.*` - Team size, experience, pace
- `constraints.*` - Security, performance, compliance requirements

### Adding a New Language

To add support for a new language:

1. Create a new language directory in `templates/`:
   ```bash
   mkdir -p templates/fr  # For French, for example
   ```

2. Copy all template files from an existing language:
   ```bash
   cp -r templates/en/* templates/fr/
   ```

3. Translate all template content to the new language

4. Update the `Language` enum in `src/types/index.ts`:
   ```typescript
   export enum Language {
     VIETNAMESE = 'vi',
     ENGLISH = 'en',
     FRENCH = 'fr'  // Add new language
   }
   ```

5. Update the CLI prompts in `src/components/cli/index.ts` to include the new language option

6. Rebuild: `npm run build`

## Development

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run in development mode with watch
npm run dev

# Clean build artifacts
npm run clean
```

### Testing

The project includes comprehensive testing scripts for distribution scenarios:

#### Automated Tests

Run the automated test suite to verify package integrity:

```bash
# Run all automated tests
./test-distribution.sh
```

This tests:
- Build and package structure
- CLI functionality
- Configuration files
- Template system
- Package metadata
- Documentation files
- Node.js version compatibility

#### Manual Testing

For thorough manual testing, use the interactive test script:

```bash
# Run interactive manual tests
./test-manual-distribution.sh
```

This provides a menu to test:
1. Global installation
2. Local installation
3. NPX execution
4. JSON configuration
5. JavaScript configuration with hooks
6. Custom templates
7. All CLI commands
8. Different Node.js versions

#### Test Checklist

For a complete testing checklist, refer to:
- `DISTRIBUTION_TEST_CHECKLIST.md` - Detailed manual testing checklist with all scenarios
- `RELEASE_CHECKLIST.md` - Pre-release testing steps

## Requirements

- Node.js 18+
- TypeScript 5.0+

## Troubleshooting

### Template Not Found Error

**Problem**: You see "Template not found" errors during generation.

**Solutions**:
- Ensure the `templates/` directory exists in the project root
- Verify templates are available for your selected language (vi/en)
- Run `npm run build` after making changes to templates
- Check that template file names match exactly (case-sensitive)
- Verify the template path in the analyzer matches the actual file location

### Permission Errors

**Problem**: You encounter permission errors when writing files.

**Solutions**:
- Ensure you have write permissions in the target directory
- Run the CLI from a directory where you have write access
- On Unix systems, check file permissions: `ls -la`
- Try running with appropriate permissions or in a different directory

### Invalid Configuration

**Problem**: Your configuration file is rejected.

**Solutions**:
- Validate your JSON syntax using a JSON validator
- Ensure all required fields are present (name, type, techStack)
- Check that enum values match expected values:
  - Project type: `fullstack`, `frontend-only`, `backend-only`, `mobile`, `desktop`
  - Team size: `solo`, `2-5`, `6-10`, `10+`
  - Experience level: `junior`, `mixed`, `senior`
  - Development pace: `rapid-prototyping`, `production-grade`, `maintenance`
  - Security level: `standard`, `high`
  - Performance level: `standard`, `high-traffic`, `real-time`
  - API type: `REST`, `GraphQL`, `gRPC`
- Use the example configurations in `examples/` as reference

### Token Limit Exceeded

**Problem**: Generated files exceed token limits.

**Solutions**:
- Review and simplify template content
- Remove unnecessary sections or examples
- Split large files into multiple smaller files
- Use more concise language in templates
- Check the validation output for specific files exceeding limits

### Missing Dependencies

**Problem**: Build or runtime errors about missing dependencies.

**Solutions**:
- Delete `node_modules/` and `package-lock.json`
- Run `npm install` again
- Ensure you're using Node.js 18 or higher: `node --version`
- Clear npm cache: `npm cache clean --force`

### Generated Files Not Appearing

**Problem**: CLI completes but files aren't created.

**Solutions**:
- Check the output directory path in the CLI output
- Verify you have write permissions in the target directory
- Look for error messages in the CLI output
- Check if files were created in a different location
- Ensure the project name doesn't contain invalid characters for file paths

### Validation Errors

**Problem**: Validation fails with errors about missing files or dead links.

**Solutions**:
- Review the validation output for specific errors
- Ensure all referenced files in documentation maps exist
- Check that all internal links use correct relative paths
- Verify that _INDEX.md files are generated for all directories
- Re-run the generator if files were partially created

### CLI Hangs or Freezes

**Problem**: The CLI stops responding during execution.

**Solutions**:
- Press Ctrl+C to cancel and try again
- Check if you're in interactive mode and waiting for input
- Verify your configuration file is valid JSON
- Try with a simpler configuration first
- Check system resources (memory, disk space)

### Character Encoding Issues

**Problem**: Special characters appear incorrectly in generated files.

**Solutions**:
- Ensure your terminal supports UTF-8 encoding
- Verify template files are saved with UTF-8 encoding
- Check that your text editor is set to UTF-8
- For Vietnamese text, ensure proper UTF-8 support in your environment
