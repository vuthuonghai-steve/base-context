# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Enhanced CLI with multiple commands (init, generate, validate, update, template, migrate)
- Configuration file support (JSON and JavaScript formats)
- Environment variable interpolation in config files
- Hooks support (beforeGenerate, afterGenerate) for JavaScript configs
- Custom templates support via templatesPath option
- Template export command for customization
- Migration system for version upgrades
- Dry-run mode for all commands
- Verbose output option
- JSON schema for configuration validation

### Changed
- Restructured CLI to use commander.js for better command handling
- Moved CLI entry point to bin/ai-docs-gen
- Updated package.json with proper npm package configuration

### Fixed
- Template loading with custom paths
- Token limit validation in templates

## [1.0.0] - 2024-11-16

### Added
- Initial release
- Interactive project setup wizard
- Documentation structure generation
- Template-based content generation
- Vietnamese and English language support
- Token limit tracking and validation
- Project type detection (frontend, backend, fullstack, mobile, desktop)
- Tech stack analysis
- Flow suggestion system
- File system writer with validation
- Comprehensive error handling

### Features
- CLAUDE.md and CORE.md generation
- Rules files (CODING.md, TYPESCRIPT.md, REACT.md, VUE.md, API.md)
- Architecture files (OVERVIEW.md, FRONTEND.md, BACKEND.md, DATABASE.md, INFRASTRUCTURE.md)
- Flow templates with standard sections
- Index files for all directories
- Example configurations

## Migration Guide

### Migrating from 1.0.0 to Future Versions

When new versions are released with breaking changes, use the migrate command:

```bash
# Preview migration changes
ai-docs-gen migrate --from 1.0.0 --to 2.0.0 --dry-run

# Apply migration
ai-docs-gen migrate --from 1.0.0 --to 2.0.0

# Apply migration while preserving custom modifications
ai-docs-gen migrate --from 1.0.0 --to 2.0.0 --preserve
```

The migration tool will:
1. Create a backup of your current documentation
2. Apply necessary structural changes
3. Update file formats if needed
4. Preserve custom content when using --preserve flag
5. Restore from backup if migration fails

[Unreleased]: https://github.com/yourusername/ai-docs-generator/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/yourusername/ai-docs-generator/releases/tag/v1.0.0
