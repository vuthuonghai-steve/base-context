# Release Checklist

This document outlines the steps to release a new version of the AI Documentation Generator.

## Pre-Release

- [ ] All tests pass locally (`npm test`)
- [ ] Build succeeds without errors (`npm run build`)
- [ ] CLI commands work correctly:
  - [ ] `ai-docs-gen --help`
  - [ ] `ai-docs-gen init --help`
  - [ ] `ai-docs-gen generate --help`
  - [ ] `ai-docs-gen validate --help`
  - [ ] `ai-docs-gen template --help`
  - [ ] `ai-docs-gen migrate --help`
- [ ] Test with example configs:
  - [ ] `ai-docs-gen generate --config examples/fullstack-config.json --dry-run`
  - [ ] `ai-docs-gen generate --config examples/frontend-config.json --dry-run`
  - [ ] `ai-docs-gen generate --config examples/backend-config.json --dry-run`
- [ ] Documentation is up to date:
  - [ ] README.md
  - [ ] CHANGELOG.md
  - [ ] Example configs
- [ ] Version number updated in:
  - [ ] package.json
  - [ ] src/cli/program.ts (if hardcoded)

## Version Bump

```bash
# For patch release (1.0.0 -> 1.0.1)
npm version patch

# For minor release (1.0.0 -> 1.1.0)
npm version minor

# For major release (1.0.0 -> 2.0.0)
npm version major
```

## Testing Package

### Automated Distribution Tests

Run the automated test suite to verify package integrity:

```bash
# Run comprehensive automated tests
./test-distribution.sh
```

This will test:
- Build and package structure
- CLI functionality
- Configuration files
- Template system
- Package metadata
- Documentation files
- Node.js version compatibility

### Manual Distribution Tests

For thorough testing, use the interactive test script:

```bash
# Run interactive manual tests
./test-manual-distribution.sh
```

This provides a menu to test:
1. Global installation
2. Local installation (in test project)
3. NPX execution (no installation)
4. JSON configuration
5. JavaScript configuration with hooks
6. Custom templates
7. All CLI commands
8. Different Node.js versions

### Quick Package Test

```bash
# Test package creation
npm pack --dry-run

# Create actual package
npm pack

# Test local installation
npm install -g ./ai-docs-generator-*.tgz

# Test installed CLI
ai-docs-gen --help
ai-docs-gen init --help

# Uninstall test package
npm uninstall -g ai-docs-generator
```

### Comprehensive Test Checklist

For a complete testing checklist, refer to:
- `DISTRIBUTION_TEST_CHECKLIST.md` - Detailed manual testing checklist

## Publishing

### Manual Publishing

```bash
# Login to npm (if not already logged in)
npm login

# Publish to npm
npm publish

# Verify publication
npm view ai-docs-generator
```

### Automated Publishing (GitHub Actions)

1. Create a new release on GitHub:
   - Go to Releases → Draft a new release
   - Create a new tag (e.g., v1.0.0)
   - Add release notes from CHANGELOG.md
   - Publish release

2. GitHub Actions will automatically:
   - Run tests
   - Build the package
   - Publish to npm
   - Create git tag

## Post-Release

- [ ] Verify package on npm: https://www.npmjs.com/package/ai-docs-generator
- [ ] Test installation from npm:
  ```bash
  npm install -g ai-docs-generator
  ai-docs-gen --version
  ```
- [ ] Test npx execution:
  ```bash
  npx ai-docs-generator --help
  ```
- [ ] Update documentation site (if applicable)
- [ ] Announce release:
  - [ ] GitHub Discussions
  - [ ] Twitter/Social media
  - [ ] Blog post (if major release)

## Rollback (if needed)

If a critical issue is discovered after publishing:

```bash
# Deprecate the problematic version
npm deprecate ai-docs-generator@1.0.0 "Critical bug, use 1.0.1 instead"

# Or unpublish within 72 hours (use with caution)
npm unpublish ai-docs-generator@1.0.0
```

## Migration Releases

For releases with breaking changes:

- [ ] Create migration guide in CHANGELOG.md
- [ ] Add migration to MigrationTool
- [ ] Test migration path:
  ```bash
  ai-docs-gen migrate --from 1.0.0 --to 2.0.0 --dry-run
  ```
- [ ] Document breaking changes clearly
- [ ] Consider deprecation warnings in previous version

## Troubleshooting

### Build Fails

```bash
# Clean and rebuild
npm run clean
npm run build
```

### Tests Fail

```bash
# Run tests with verbose output
npm test -- --verbose
```

### Package Size Too Large

```bash
# Check what's included
npm pack --dry-run

# Review .npmignore and package.json files array
```

### CLI Not Working After Install

```bash
# Check bin file permissions
ls -la bin/ai-docs-gen

# Make executable if needed
chmod +x bin/ai-docs-gen

# Verify shebang
head -1 bin/ai-docs-gen
```
