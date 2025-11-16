# Testing Guide

This guide explains how to test the AI Documentation Generator package before distribution.

## Quick Start

For a quick verification that everything works:

```bash
# Run automated tests
./test-distribution.sh
```

If all tests pass, the package is ready for distribution.

## Testing Scripts

### 1. Automated Test Suite (`test-distribution.sh`)

**Purpose:** Comprehensive automated testing of package integrity and functionality.

**Usage:**
```bash
./test-distribution.sh
```

**What it tests:**
- Package build and structure (10 tests)
- CLI basic functionality (8 tests)
- Package creation (4 tests)
- Configuration files (9 tests)
- Generate command (3 tests)
- Template command (4 tests)
- Package metadata (5 tests)
- Documentation files (8 tests)
- Node.js version compatibility (2 tests)
- Custom templates (1 test)

**Total:** 58 automated tests

**Expected result:** All tests should pass (exit code 0)

### 2. Interactive Manual Testing (`test-manual-distribution.sh`)

**Purpose:** Interactive menu-driven testing for scenarios that require manual verification.

**Usage:**
```bash
./test-manual-distribution.sh
```

**Menu options:**
1. **Test Global Installation** - Install package globally and test CLI
2. **Test Local Installation** - Install in a test project as dev dependency
3. **Test NPX Execution** - Run without installation using npx
4. **Test with JSON Config** - Generate documentation using JSON config
5. **Test with JavaScript Config** - Test JS config with hooks
6. **Test Custom Templates** - Export, modify, and use custom templates
7. **Test All CLI Commands** - Verify all commands work
8. **Test on Different Node.js Version** - Check compatibility
9. **Cleanup Test Artifacts** - Remove test directories

**When to use:** Before publishing or when you need to verify specific scenarios manually.

### 3. Comprehensive Test Checklist (`DISTRIBUTION_TEST_CHECKLIST.md`)

**Purpose:** Detailed manual testing checklist for thorough validation.

**Usage:** Open the file and follow the checklist step by step.

**Sections:**
1. Package Build & Structure Tests
2. Global Installation Tests
3. Local Installation Tests
4. NPX Execution Tests
5. CLI Commands Tests
6. Configuration File Tests (JSON & JS)
7. Custom Templates Tests
8. Node.js Version Compatibility Tests
9. Package Integrity Tests
10. Error Handling Tests
11. Documentation Tests
12. CI/CD Integration Tests

**When to use:** 
- Before major releases
- When making significant changes to packaging
- For certification or compliance requirements

## Testing Workflow

### Pre-Release Testing

1. **Build the package:**
   ```bash
   npm run build
   ```

2. **Run automated tests:**
   ```bash
   ./test-distribution.sh
   ```

3. **Create package:**
   ```bash
   npm pack
   ```

4. **Test critical scenarios manually:**
   ```bash
   ./test-manual-distribution.sh
   # Select options 1, 3, 4 at minimum
   ```

5. **Review test results:**
   ```bash
   cat TEST_RESULTS.md
   ```

### Testing on Different Node.js Versions

If you have `nvm` installed:

```bash
# Test on Node.js 16
nvm use 16
npm run build
./test-distribution.sh

# Test on Node.js 18
nvm use 18
npm run build
./test-distribution.sh

# Test on Node.js 20
nvm use 20
npm run build
./test-distribution.sh
```

### Testing After Changes

After making changes to:

**Templates:**
```bash
npm run build
./test-distribution.sh
# Focus on sections 6 and 10
```

**CLI Commands:**
```bash
npm run build
./test-distribution.sh
# Focus on sections 2 and 5
```

**Configuration:**
```bash
npm run build
./test-distribution.sh
# Focus on section 4
```

**Package Structure:**
```bash
npm run build
./test-distribution.sh
# Run all tests
```

## Common Test Scenarios

### Scenario 1: First-Time User (NPX)

Simulates a user trying the tool without installing:

```bash
# Create test directory
mkdir test-first-time && cd test-first-time

# Run via npx
npx ../ai-docs-generator-*.tgz init

# Verify documentation generated
ls -la .claude/

# Cleanup
cd .. && rm -rf test-first-time
```

### Scenario 2: Project Integration

Simulates adding to an existing project:

```bash
# Create test project
mkdir test-project && cd test-project
npm init -y

# Install as dev dependency
npm install --save-dev ../ai-docs-generator-*.tgz

# Add npm script
npm pkg set scripts.docs="ai-docs-gen init"

# Run via npm script
npm run docs

# Cleanup
cd .. && rm -rf test-project
```

### Scenario 3: Configuration-Based Generation

Simulates automated documentation generation:

```bash
# Create test directory
mkdir test-config && cd test-config

# Copy example config
cp ../examples/fullstack-config.json ai-docs.config.json

# Generate without interaction
npx ../ai-docs-generator-*.tgz generate --config ai-docs.config.json

# Verify output
ls -la .claude/

# Cleanup
cd .. && rm -rf test-config
```

### Scenario 4: Custom Templates

Simulates template customization:

```bash
# Create test directory
mkdir test-custom && cd test-custom

# Export templates
npx ../ai-docs-generator-*.tgz template --output ./templates --language en

# Modify a template
echo "<!-- Custom content -->" >> templates/en/CORE.md

# Create config with custom templates
cat > ai-docs.config.json << 'EOF'
{
  "projectName": "custom-test",
  "projectType": "fullstack",
  "language": "en",
  "templatesPath": "./templates"
}
EOF

# Generate with custom templates
npx ../ai-docs-generator-*.tgz generate --config ai-docs.config.json

# Verify custom content
grep "Custom content" .claude/CORE.md

# Cleanup
cd .. && rm -rf test-custom
```

## Troubleshooting Tests

### Tests Fail After Build

```bash
# Clean and rebuild
npm run clean
npm run build
./test-distribution.sh
```

### Permission Errors

```bash
# Make scripts executable
chmod +x test-distribution.sh
chmod +x test-manual-distribution.sh
chmod +x bin/ai-docs-gen
```

### Package Not Found

```bash
# Ensure package is created
npm pack
ls -la ai-docs-generator-*.tgz
```

### Template Tests Fail

```bash
# Verify templates exist
ls -la templates/en/
ls -la templates/vi/

# Check template count
find templates -name "*.md" | wc -l
# Should be 30 (15 en + 15 vi)
```

## Continuous Integration

To integrate testing into CI/CD:

```yaml
# .github/workflows/test.yml
name: Test Distribution

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [16, 18, 20]
    
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: ${{ matrix.node-version }}
      
      - run: npm install
      - run: npm run build
      - run: ./test-distribution.sh
      - run: npm pack
      - run: npx ./ai-docs-generator-*.tgz --version
```

## Test Coverage

Current test coverage:

| Category | Automated | Manual | Total |
|----------|-----------|--------|-------|
| Build & Structure | 10 | 5 | 15 |
| CLI Functionality | 8 | 12 | 20 |
| Configuration | 9 | 15 | 24 |
| Templates | 5 | 10 | 15 |
| Installation | 4 | 18 | 22 |
| Compatibility | 2 | 8 | 10 |
| Documentation | 8 | 5 | 13 |
| Error Handling | 0 | 12 | 12 |
| **Total** | **58** | **85** | **143** |

## Best Practices

1. **Always run automated tests** before manual testing
2. **Test on multiple Node.js versions** before major releases
3. **Keep test scripts updated** when adding new features
4. **Document test failures** with reproduction steps
5. **Clean up test artifacts** after testing
6. **Review test results** before publishing

## Resources

- `test-distribution.sh` - Automated test suite
- `test-manual-distribution.sh` - Interactive manual tests
- `DISTRIBUTION_TEST_CHECKLIST.md` - Comprehensive checklist
- `TEST_RESULTS.md` - Latest test results
- `RELEASE_CHECKLIST.md` - Pre-release checklist

## Support

If you encounter issues with testing:

1. Check this guide for troubleshooting steps
2. Review test output for specific error messages
3. Verify your environment meets requirements (Node.js >= 16)
4. Check that all dependencies are installed
5. Ensure build completed successfully

For additional help, refer to the main README.md or CONTRIBUTING.md.
