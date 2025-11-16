# Contributing to AI Documentation Generator

Thank you for your interest in contributing to the AI Documentation Generator! This document provides guidelines and instructions for contributing.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for all contributors.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:

- **Clear title** describing the bug
- **Steps to reproduce** the issue
- **Expected behavior** vs actual behavior
- **Environment details** (OS, Node.js version, package version)
- **Error messages** or logs if applicable
- **Configuration file** (if relevant, sanitized of sensitive data)

### Suggesting Features

Feature requests are welcome! Please create an issue with:

- **Clear description** of the feature
- **Use case** explaining why it's needed
- **Proposed implementation** (if you have ideas)
- **Examples** of how it would work

### Pull Requests

1. **Fork the repository** and create a branch from `main`
2. **Make your changes** following the coding standards
3. **Add tests** if applicable
4. **Update documentation** if needed
5. **Ensure tests pass** (`npm test`)
6. **Build successfully** (`npm run build`)
7. **Submit a pull request** with a clear description

## Development Setup

### Prerequisites

- Node.js 16.x or higher
- npm 7.x or higher
- Git

### Setup Steps

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/ai-docs-generator.git
cd ai-docs-generator

# Install dependencies
npm install

# Build the project
npm run build

# Link for local testing
npm link

# Test the CLI
ai-docs-gen --help
```

### Development Workflow

```bash
# Start development mode with watch
npm run dev

# In another terminal, test your changes
ai-docs-gen init

# Run tests
npm test

# Build for production
npm run build

# Clean build artifacts
npm run clean
```

## Project Structure

```
src/
├── types/              # TypeScript type definitions
├── components/         # Core components
│   ├── analyzer/       # Project analysis logic
│   ├── generator/      # Structure and content generation
│   ├── validator/      # Documentation validation
│   ├── template/       # Template engine
│   ├── output/         # Output formatting
│   ├── writer/         # File system operations
│   └── cli/            # CLI interface
├── cli/                # CLI commands
│   ├── commands/       # Individual command implementations
│   └── program.ts      # Commander.js program setup
├── config/             # Configuration loading
├── migration/          # Version migration tools
├── orchestrator/       # Pipeline coordination
└── index.ts           # Main entry point

templates/
├── en/                 # English templates
└── vi/                 # Vietnamese templates

examples/               # Example configurations
```

## Coding Standards

### TypeScript

- Use TypeScript for all code
- Enable strict mode
- Define interfaces for all data structures
- Use enums for fixed sets of values
- Document complex types with JSDoc comments

### Code Style

- Use 2 spaces for indentation
- Use single quotes for strings
- Add semicolons at end of statements
- Use meaningful variable and function names
- Keep functions small and focused
- Add comments for complex logic

### Naming Conventions

- **Classes**: PascalCase (e.g., `DocumentationGenerator`)
- **Interfaces**: PascalCase (e.g., `ProjectInfo`)
- **Functions**: camelCase (e.g., `generateContent`)
- **Variables**: camelCase (e.g., `projectName`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_TOKEN_LIMIT`)
- **Files**: kebab-case (e.g., `config-loader.ts`)

### Error Handling

- Use custom error classes (e.g., `DocumentationGeneratorError`)
- Provide clear error messages
- Include context in errors (file paths, values, etc.)
- Handle errors gracefully in CLI
- Log errors appropriately

### Documentation

- Add JSDoc comments for public APIs
- Document parameters and return types
- Include usage examples for complex functions
- Keep README.md up to date
- Update CHANGELOG.md for notable changes

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Writing Tests

- Write tests for new features
- Test edge cases and error conditions
- Use descriptive test names
- Keep tests focused and isolated
- Mock external dependencies

### Test Structure

```typescript
describe('ComponentName', () => {
  describe('methodName', () => {
    it('should do something specific', () => {
      // Arrange
      const input = ...;
      
      // Act
      const result = ...;
      
      // Assert
      expect(result).toBe(...);
    });
  });
});
```

## Adding New Features

### Adding a New Command

1. Create command file in `src/cli/commands/`:
   ```typescript
   // src/cli/commands/my-command.ts
   export interface MyCommandOptions {
     option1?: string;
     verbose?: boolean;
   }
   
   export async function myCommand(options: MyCommandOptions): Promise<void> {
     // Implementation
   }
   ```

2. Export from `src/cli/commands/index.ts`:
   ```typescript
   export { myCommand, MyCommandOptions } from './my-command';
   ```

3. Add to `src/cli/program.ts`:
   ```typescript
   program
     .command('my-command')
     .description('Description of my command')
     .option('-o, --option1 <value>', 'Option description')
     .option('-v, --verbose', 'Enable verbose output')
     .action(async (options) => {
       try {
         await myCommand(options);
       } catch (error) {
         process.exit(1);
       }
     });
   ```

4. Test the command:
   ```bash
   npm run build
   ai-docs-gen my-command --help
   ```

### Adding a New Template

1. Create template file in `templates/en/` and `templates/vi/`:
   ```markdown
   # {{projectName}} - My Template
   
   {{#if someCondition}}
   Conditional content
   {{/if}}
   
   {{variableName}}
   ```

2. Update analyzer to include the template:
   ```typescript
   // src/components/analyzer/index.ts
   requiredFiles.push({
     path: 'path/to/MY_TEMPLATE.md',
     type: FileType.EXAMPLE,
     template: 'path/to/MY_TEMPLATE',
     tokenLimit: 2000,
     required: true
   });
   ```

3. Test template generation:
   ```bash
   npm run build
   ai-docs-gen init --dry-run
   ```

### Adding a New Language

1. Create language directory:
   ```bash
   mkdir -p templates/fr
   ```

2. Copy and translate templates:
   ```bash
   cp -r templates/en/* templates/fr/
   # Translate all files
   ```

3. Update `Language` enum:
   ```typescript
   // src/types/index.ts
   export enum Language {
     VIETNAMESE = 'vi',
     ENGLISH = 'en',
     FRENCH = 'fr'
   }
   ```

4. Update CLI prompts to include new language

5. Test with new language:
   ```bash
   npm run build
   ai-docs-gen init
   # Select new language
   ```

## Release Process

See [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md) for detailed release instructions.

### Version Numbering

We follow [Semantic Versioning](https://semver.org/):

- **Major** (1.0.0 → 2.0.0): Breaking changes
- **Minor** (1.0.0 → 1.1.0): New features, backwards compatible
- **Patch** (1.0.0 → 1.0.1): Bug fixes, backwards compatible

### Changelog

Update [CHANGELOG.md](CHANGELOG.md) with:

- Added features
- Changed behavior
- Deprecated features
- Removed features
- Fixed bugs
- Security updates

## Getting Help

- **Issues**: Create an issue for bugs or questions
- **Discussions**: Use GitHub Discussions for general questions
- **Email**: Contact maintainers for sensitive issues

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- CHANGELOG.md (for significant contributions)

Thank you for contributing! 🎉
