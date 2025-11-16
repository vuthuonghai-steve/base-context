# Distribution Test Checklist

This document provides a comprehensive checklist for testing the AI Documentation Generator package distribution across various scenarios.

## Test Environment Setup

### Prerequisites
- [ ] Node.js 16.x installed
- [ ] Node.js 18.x installed
- [ ] Node.js 20.x installed
- [ ] npm or yarn package manager
- [ ] Clean test environment (no global installations)

### Preparation
- [ ] Build the package: `npm run build`
- [ ] Create package tarball: `npm pack`
- [ ] Note the generated tarball name (e.g., `ai-docs-generator-1.0.0.tgz`)

---

## 1. Package Build & Structure Tests

### 1.1 Build Verification
- [ ] `npm run build` completes without errors
- [ ] `dist/` directory is created
- [ ] All TypeScript files compiled to JavaScript
- [ ] Source maps generated (`.js.map` files)
- [ ] Type definitions generated (`.d.ts` files)

### 1.2 Package Structure
- [ ] `bin/ai-docs-gen` exists and is executable
- [ ] `templates/en/` directory exists with all templates
- [ ] `templates/vi/` directory exists with all templates
- [ ] `examples/` directory contains all example configs
- [ ] `package.json` has correct `files` array
- [ ] `.npmignore` excludes source files and dev artifacts

### 1.3 Package Metadata
- [ ] `package.json` has valid name
- [ ] `package.json` has valid version (semver)
- [ ] `package.json` has `bin` entry pointing to `bin/ai-docs-gen`
- [ ] `package.json` has `engines` field specifying Node.js >= 16.0.0
- [ ] `package.json` has repository, bugs, and homepage URLs
- [ ] `package.json` has appropriate keywords for npm search

### 1.4 Package Contents Verification
```bash
npm pack --dry-run
```
- [ ] Output shows all necessary files included
- [ ] Templates are included in package
- [ ] Examples are included in package
- [ ] Dist files are included
- [ ] Source files are excluded
- [ ] Test files are excluded
- [ ] Dev config files are excluded

---

## 2. Global Installation Tests

### 2.1 Install Globally
```bash
npm install -g ./ai-docs-generator-*.tgz
```
- [ ] Installation completes without errors
- [ ] No peer dependency warnings
- [ ] No missing dependency errors

### 2.2 Command Availability
```bash
which ai-docs-gen
```
- [ ] Command is available in PATH
- [ ] Command points to correct location

### 2.3 Version Check
```bash
ai-docs-gen --version
```
- [ ] Version number displays correctly
- [ ] Matches version in package.json

### 2.4 Help Command
```bash
ai-docs-gen --help
```
- [ ] Help text displays
- [ ] All commands listed (init, generate, validate, update, template, migrate)
- [ ] Global options shown (--help, --version, --verbose)

### 2.5 All Commands Work
```bash
ai-docs-gen init --help
ai-docs-gen generate --help
ai-docs-gen validate --help
ai-docs-gen update --help
ai-docs-gen template --help
ai-docs-gen migrate --help
```
- [ ] Each command shows its help text
- [ ] No errors or crashes

### 2.6 Run in Fresh Project
Create a new test directory:
```bash
mkdir test-global && cd test-global
ai-docs-gen init
```
- [ ] Interactive prompts appear
- [ ] Can navigate through questions
- [ ] Documentation generates successfully
- [ ] `.claude/` directory created
- [ ] All expected files present

### 2.7 Cleanup
```bash
npm uninstall -g ai-docs-generator
```
- [ ] Uninstallation completes
- [ ] Command no longer available

---

## 3. Local Installation Tests

### 3.1 Create Test Project
```bash
mkdir test-local && cd test-local
npm init -y
```

### 3.2 Install as Dev Dependency
```bash
npm install --save-dev ../path/to/ai-docs-generator-*.tgz
```
- [ ] Installation completes without errors
- [ ] Package appears in `devDependencies`
- [ ] `node_modules/ai-docs-generator/` exists

### 3.3 NPM Scripts
Add to `package.json`:
```json
{
  "scripts": {
    "docs:init": "ai-docs-gen init",
    "docs:generate": "ai-docs-gen generate",
    "docs:validate": "ai-docs-gen validate"
  }
}
```

### 3.4 Run via NPM Scripts
```bash
npm run docs:init
```
- [ ] Command executes
- [ ] Interactive prompts work
- [ ] Documentation generates

### 3.5 Run via npx (local)
```bash
npx ai-docs-gen --version
```
- [ ] Uses locally installed version
- [ ] Version displays correctly

### 3.6 Verify Package Contents
```bash
ls node_modules/ai-docs-generator/
```
- [ ] `dist/` directory present
- [ ] `templates/` directory present
- [ ] `examples/` directory present
- [ ] `bin/` directory present
- [ ] `package.json` present

---

## 4. NPX Execution Tests (No Installation)

### 4.1 Fresh Environment
Create new directory without any installations:
```bash
mkdir test-npx && cd test-npx
```

### 4.2 Run via NPX with Tarball
```bash
npx ../path/to/ai-docs-generator-*.tgz --version
```
- [ ] Package downloads/extracts
- [ ] Version displays
- [ ] No errors

### 4.3 Run Init Command
```bash
npx ../path/to/ai-docs-generator-*.tgz init
```
- [ ] Interactive prompts appear
- [ ] Can complete setup
- [ ] Documentation generates

### 4.4 Run with Config File
Create `ai-docs.config.json`:
```json
{
  "projectName": "test-project",
  "projectType": "fullstack",
  "language": "en"
}
```
```bash
npx ../path/to/ai-docs-generator-*.tgz generate --config ai-docs.config.json
```
- [ ] Reads config file
- [ ] Generates documentation
- [ ] No interactive prompts

---

## 5. CLI Commands Tests

### 5.1 Init Command
```bash
ai-docs-gen init
```
- [ ] Interactive prompts work
- [ ] All questions display correctly
- [ ] Help text shows for each question
- [ ] Can select options
- [ ] Multi-select works (space, a, i keys)
- [ ] Progress summaries display
- [ ] Section summaries display
- [ ] Final summary shows before generation
- [ ] Documentation generates successfully

### 5.2 Generate Command (Non-Interactive)
```bash
ai-docs-gen generate --config examples/fullstack-config.json
```
- [ ] Reads config file
- [ ] No interactive prompts
- [ ] Documentation generates
- [ ] Output summary displays

### 5.3 Generate with Dry Run
```bash
ai-docs-gen generate --config examples/fullstack-config.json --dry-run
```
- [ ] Shows what would be generated
- [ ] No files actually created
- [ ] Summary displays

### 5.4 Validate Command
```bash
ai-docs-gen validate
```
- [ ] Scans existing documentation
- [ ] Reports validation results
- [ ] Shows errors and warnings
- [ ] Displays metrics

### 5.5 Update Command
```bash
ai-docs-gen update
```
- [ ] Detects current version
- [ ] Shows available updates
- [ ] Can update templates
- [ ] Preserves customizations

### 5.6 Template Command
```bash
ai-docs-gen template --output ./custom-templates --language en
```
- [ ] Exports templates to specified directory
- [ ] Correct language templates exported
- [ ] All template files present
- [ ] Directory structure correct

### 5.7 Migrate Command
```bash
ai-docs-gen migrate --from 1.0.0 --to 2.0.0 --dry-run
```
- [ ] Shows migration plan
- [ ] Lists changes to be made
- [ ] No actual changes in dry-run mode

---

## 6. Configuration File Tests

### 6.1 JSON Config - Basic
Create `ai-docs.config.json`:
```json
{
  "projectName": "test-json-config",
  "projectType": "frontend-only",
  "language": "en",
  "techStack": {
    "frontend": {
      "framework": "React",
      "language": "TypeScript"
    }
  }
}
```
```bash
ai-docs-gen generate --config ai-docs.config.json
```
- [ ] Config loads successfully
- [ ] Project info extracted correctly
- [ ] Documentation generates with correct settings
- [ ] Frontend-only structure created

### 6.2 JSON Config - Full Stack
```bash
ai-docs-gen generate --config examples/fullstack-config.json
```
- [ ] Full stack structure generated
- [ ] Frontend and backend files present
- [ ] Database documentation included

### 6.3 JSON Config - Validation
Create invalid config:
```json
{
  "projectName": "test",
  "invalidField": "value"
}
```
```bash
ai-docs-gen generate --config invalid-config.json
```
- [ ] Validation error displayed
- [ ] Clear error message
- [ ] Suggests corrections
- [ ] Does not generate documentation

### 6.4 JavaScript Config - Basic
Create `ai-docs.config.js`:
```javascript
module.exports = {
  projectName: 'test-js-config',
  projectType: 'backend-only',
  language: 'vi',
  techStack: {
    backend: {
      runtime: 'Node.js',
      framework: 'Express',
      language: 'TypeScript'
    }
  }
};
```
```bash
ai-docs-gen generate --config ai-docs.config.js
```
- [ ] JS config loads successfully
- [ ] Module.exports parsed correctly
- [ ] Documentation generates
- [ ] Vietnamese language used

### 6.5 JavaScript Config - With Hooks
Create `ai-docs.config.js`:
```javascript
module.exports = {
  projectName: 'test-hooks',
  projectType: 'fullstack',
  language: 'en',
  hooks: {
    beforeGenerate: (context) => {
      console.log('Before generate hook called');
      return context;
    },
    afterGenerate: (result) => {
      console.log('After generate hook called');
      return result;
    }
  }
};
```
```bash
ai-docs-gen generate --config ai-docs.config.js
```
- [ ] Hooks execute at correct times
- [ ] beforeGenerate runs before generation
- [ ] afterGenerate runs after generation
- [ ] Hook console output visible
- [ ] Documentation generates successfully

### 6.6 Config with Environment Variables
Create `ai-docs.config.js`:
```javascript
module.exports = {
  projectName: process.env.PROJECT_NAME || 'default-name',
  projectType: 'fullstack',
  language: process.env.DOCS_LANGUAGE || 'en'
};
```
```bash
PROJECT_NAME=env-test DOCS_LANGUAGE=vi ai-docs-gen generate --config ai-docs.config.js
```
- [ ] Environment variables interpolated
- [ ] Correct values used
- [ ] Documentation generates with env values

---

## 7. Custom Templates Tests

### 7.1 Export Default Templates
```bash
ai-docs-gen template --output ./my-templates --language en
```
- [ ] Templates exported successfully
- [ ] Directory structure matches default
- [ ] All template files present

### 7.2 Modify Custom Template
Edit `./my-templates/en/CORE.md` to add custom content

### 7.3 Generate with Custom Templates
Create config:
```json
{
  "projectName": "custom-template-test",
  "projectType": "fullstack",
  "language": "en",
  "templatesPath": "./my-templates"
}
```
```bash
ai-docs-gen generate --config custom-config.json
```
- [ ] Custom templates loaded
- [ ] Custom content appears in generated files
- [ ] Modified template used instead of default

### 7.4 Partial Custom Templates (Fallback)
Delete some templates from `./my-templates/en/`
```bash
ai-docs-gen generate --config custom-config.json
```
- [ ] Custom templates used where available
- [ ] Default templates used for missing files
- [ ] No errors about missing templates
- [ ] All documentation generated

### 7.5 Invalid Template Path
Create config with non-existent path:
```json
{
  "projectName": "test",
  "projectType": "fullstack",
  "templatesPath": "./non-existent-path"
}
```
```bash
ai-docs-gen generate --config invalid-template-config.json
```
- [ ] Warning about invalid path
- [ ] Falls back to default templates
- [ ] Documentation still generates

---

## 8. Node.js Version Compatibility Tests

### 8.1 Node.js 16.x
```bash
nvm use 16  # or switch to Node 16
node --version
ai-docs-gen --version
```
- [ ] Package installs successfully
- [ ] All commands work
- [ ] No compatibility errors
- [ ] Documentation generates

### 8.2 Node.js 18.x
```bash
nvm use 18
node --version
ai-docs-gen --version
```
- [ ] Package installs successfully
- [ ] All commands work
- [ ] No compatibility errors
- [ ] Documentation generates

### 8.3 Node.js 20.x
```bash
nvm use 20
node --version
ai-docs-gen --version
```
- [ ] Package installs successfully
- [ ] All commands work
- [ ] No compatibility errors
- [ ] Documentation generates

### 8.4 Node.js < 16 (Should Fail)
```bash
nvm use 14  # or switch to Node 14
npm install -g ./ai-docs-generator-*.tgz
```
- [ ] Installation shows engine compatibility warning/error
- [ ] Clear message about minimum Node.js version required

---

## 9. Package Integrity Tests

### 9.1 Package Size
```bash
ls -lh ai-docs-generator-*.tgz
```
- [ ] Package size is reasonable (< 5MB)
- [ ] Not bloated with unnecessary files

### 9.2 Dependency Check
```bash
npm install ./ai-docs-generator-*.tgz
npm ls --depth=0
```
- [ ] All dependencies installed
- [ ] No missing peer dependencies
- [ ] No security vulnerabilities (run `npm audit`)

### 9.3 Template Integrity
After installation, verify templates:
```bash
find node_modules/ai-docs-generator/templates -type f
```
- [ ] All English templates present
- [ ] All Vietnamese templates present
- [ ] No corrupted files
- [ ] UTF-8 encoding preserved

### 9.4 Example Configs Integrity
```bash
ls node_modules/ai-docs-generator/examples/
```
- [ ] All example configs present
- [ ] JSON files are valid
- [ ] JS config file is valid

---

## 10. Error Handling Tests

### 10.1 Missing Config File
```bash
ai-docs-gen generate --config non-existent.json
```
- [ ] Clear error message
- [ ] Suggests checking file path
- [ ] Does not crash

### 10.2 Invalid JSON Config
Create malformed JSON:
```json
{
  "projectName": "test"
  "missing": "comma"
}
```
```bash
ai-docs-gen generate --config malformed.json
```
- [ ] JSON parse error displayed
- [ ] Shows line/column of error
- [ ] Does not crash

### 10.3 Permission Errors
```bash
mkdir readonly-dir
chmod 444 readonly-dir
cd readonly-dir
ai-docs-gen init
```
- [ ] Permission error caught
- [ ] Clear error message
- [ ] Suggests solution
- [ ] Does not crash

### 10.4 Disk Space Issues
(Simulate if possible)
- [ ] Handles disk full errors gracefully
- [ ] Cleans up partial files
- [ ] Clear error message

---

## 11. Documentation Tests

### 11.1 README Accuracy
- [ ] Installation instructions work as documented
- [ ] All examples in README are valid
- [ ] Command examples produce expected results
- [ ] Links in README are not broken

### 11.2 CHANGELOG Completeness
- [ ] Current version documented
- [ ] All changes listed
- [ ] Migration notes present for breaking changes

### 11.3 CONTRIBUTING Guide
- [ ] Setup instructions work
- [ ] Build commands work
- [ ] Test commands work

### 11.4 LICENSE File
- [ ] LICENSE file present
- [ ] Matches license in package.json

---

## 12. CI/CD Integration Tests

### 12.1 GitHub Actions Workflow
- [ ] `.github/workflows/publish.yml` exists
- [ ] Workflow syntax is valid
- [ ] NPM_TOKEN secret configured (in actual repo)

### 12.2 Automated Tests
- [ ] `test-distribution.sh` runs successfully
- [ ] All automated tests pass
- [ ] Script exits with correct code

---

## Test Results Summary

### Overall Statistics
- Total Tests: ___
- Passed: ___
- Failed: ___
- Skipped: ___

### Critical Issues Found
1. 
2. 
3. 

### Non-Critical Issues Found
1. 
2. 
3. 

### Recommendations
1. 
2. 
3. 

### Sign-off
- [ ] All critical tests passed
- [ ] Package ready for distribution
- [ ] Documentation accurate and complete
- [ ] No blocking issues

**Tested by:** _______________  
**Date:** _______________  
**Package Version:** _______________  
**Node.js Versions Tested:** _______________
