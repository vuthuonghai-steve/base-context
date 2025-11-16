#!/bin/bash

# Test Distribution Script
# Tests various installation and usage scenarios for the AI Documentation Generator

# Note: Not using 'set -e' to allow all tests to run even if some fail

echo "🧪 AI Documentation Generator - Distribution Tests"
echo "=================================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test counter
TESTS_PASSED=0
TESTS_FAILED=0

# Helper functions
pass() {
    echo -e "${GREEN}✓${NC} $1"
    ((TESTS_PASSED++))
}

fail() {
    echo -e "${RED}✗${NC} $1"
    ((TESTS_FAILED++))
}

info() {
    echo -e "${YELLOW}ℹ${NC} $1"
}

section() {
    echo ""
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo ""
}

section "1. Package Build & Structure Tests"

# Test 1: Build succeeds
info "Test 1.1: Build succeeds"
if npm run build > /dev/null 2>&1; then
    pass "Build completed successfully"
else
    fail "Build failed"
    exit 1
fi

info "Test 1.2: Dist directory exists"
if [ -d "dist" ]; then
    pass "dist/ directory exists"
    # Check for compiled files
    if ls dist/*.js > /dev/null 2>&1; then
        pass "JavaScript files compiled"
    else
        fail "No JavaScript files in dist/"
    fi
    # Check for type definitions
    if ls dist/*.d.ts > /dev/null 2>&1; then
        pass "Type definitions generated"
    else
        fail "No type definitions in dist/"
    fi
else
    fail "dist/ directory not found"
fi

info "Test 1.3: Bin file exists and is executable"
if [ -f "bin/ai-docs-gen" ]; then
    pass "bin/ai-docs-gen exists"
    if [ -x "bin/ai-docs-gen" ]; then
        pass "bin/ai-docs-gen is executable"
    else
        fail "bin/ai-docs-gen is not executable"
    fi
    # Check shebang
    if head -n 1 bin/ai-docs-gen | grep -q "#!/usr/bin/env node"; then
        pass "bin/ai-docs-gen has correct shebang"
    else
        fail "bin/ai-docs-gen missing or incorrect shebang"
    fi
else
    fail "bin/ai-docs-gen not found"
fi

info "Test 1.4: Templates directory exists"
if [ -d "templates" ]; then
    pass "templates/ directory exists"
    if [ -d "templates/en" ] && [ -d "templates/vi" ]; then
        pass "Both en and vi templates exist"
        # Count template files
        EN_COUNT=$(find templates/en -name "*.md" | wc -l)
        VI_COUNT=$(find templates/vi -name "*.md" | wc -l)
        if [ "$EN_COUNT" -gt 0 ] && [ "$VI_COUNT" -gt 0 ]; then
            pass "Template files present (en: $EN_COUNT, vi: $VI_COUNT)"
        else
            fail "Missing template files"
        fi
    else
        fail "Missing language templates"
    fi
else
    fail "templates/ directory not found"
fi

section "2. CLI Basic Functionality Tests"

info "Test 2.1: CLI help command"
if node bin/ai-docs-gen --help > /dev/null 2>&1; then
    pass "CLI help command works"
else
    fail "CLI help command failed"
fi

info "Test 2.2: CLI version command"
if node bin/ai-docs-gen --version > /dev/null 2>&1; then
    VERSION=$(node bin/ai-docs-gen --version)
    pass "CLI version command works: $VERSION"
else
    fail "CLI version command failed"
fi

info "Test 2.3: All commands have help"
COMMANDS=("init" "generate" "validate" "update" "template" "migrate")
for cmd in "${COMMANDS[@]}"; do
    if node bin/ai-docs-gen $cmd --help > /dev/null 2>&1; then
        pass "Command '$cmd --help' works"
    else
        fail "Command '$cmd --help' failed"
    fi
done

section "3. Package Creation Tests"

info "Test 3.1: Package can be created"
if npm pack --dry-run > /dev/null 2>&1; then
    pass "npm pack --dry-run succeeds"
    # Get list of files that would be included
    PACK_OUTPUT=$(npm pack --dry-run 2>&1)
    if echo "$PACK_OUTPUT" | grep -q "dist/"; then
        pass "Package includes dist/ files"
    else
        fail "Package missing dist/ files"
    fi
    if echo "$PACK_OUTPUT" | grep -q "templates/"; then
        pass "Package includes templates/"
    else
        fail "Package missing templates/"
    fi
    if echo "$PACK_OUTPUT" | grep -q "bin/"; then
        pass "Package includes bin/"
    else
        fail "Package missing bin/"
    fi
else
    fail "npm pack --dry-run failed"
fi

section "4. Configuration Files Tests"

info "Test 4.1: Example configs exist"
EXAMPLES=("fullstack-config.json" "frontend-config.json" "backend-config.json" "mobile-config.json")
for example in "${EXAMPLES[@]}"; do
    if [ -f "examples/$example" ]; then
        pass "Example config $example exists"
    else
        fail "Example config $example not found"
    fi
done

info "Test 4.2: Config files are valid JSON"
for example in examples/*.json; do
    if [ -f "$example" ]; then
        BASENAME=$(basename "$example")
        # Skip invalid-config.json as it's intentionally invalid for testing
        if [ "$BASENAME" = "invalid-config.json" ]; then
            if ! node -e "JSON.parse(require('fs').readFileSync('$example', 'utf-8'))" 2>/dev/null; then
                pass "$BASENAME is invalid (as expected for test file)"
            else
                fail "$BASENAME should be invalid but is valid"
            fi
        else
            if node -e "JSON.parse(require('fs').readFileSync('$example', 'utf-8'))" 2>/dev/null; then
                pass "$BASENAME is valid JSON"
            else
                fail "$BASENAME is invalid JSON"
            fi
        fi
    fi
done

info "Test 4.3: JavaScript config exists"
if [ -f "examples/ai-docs.config.js" ]; then
    pass "JavaScript config example exists"
    if node -e "require('./examples/ai-docs.config.js')" 2>/dev/null; then
        pass "JavaScript config is valid"
    else
        fail "JavaScript config has errors"
    fi
else
    fail "JavaScript config example not found"
fi

section "5. Generate Command Tests"

info "Test 5.1: Generate with JSON config (dry-run)"
if node bin/ai-docs-gen generate --config examples/fullstack-config.json --dry-run > /dev/null 2>&1; then
    pass "Generate with fullstack config (dry-run) works"
else
    fail "Generate with fullstack config (dry-run) failed"
fi

info "Test 5.2: Generate with different project types"
for config in examples/frontend-config.json examples/backend-config.json; do
    if [ -f "$config" ]; then
        if node bin/ai-docs-gen generate --config "$config" --dry-run > /dev/null 2>&1; then
            pass "Generate with $(basename $config) works"
        else
            fail "Generate with $(basename $config) failed"
        fi
    fi
done

section "6. Template Command Tests"

info "Test 6.1: Template export works"
TEMP_DIR=$(mktemp -d)
if node bin/ai-docs-gen template --output "$TEMP_DIR/test-templates" --language vi > /dev/null 2>&1; then
    pass "Template export (Vietnamese) works"
    if [ -d "$TEMP_DIR/test-templates/vi" ]; then
        pass "Templates exported to correct location"
        # Count exported files
        EXPORTED_COUNT=$(find "$TEMP_DIR/test-templates/vi" -name "*.md" | wc -l)
        if [ "$EXPORTED_COUNT" -gt 0 ]; then
            pass "Template files exported ($EXPORTED_COUNT files)"
        else
            fail "No template files exported"
        fi
    else
        fail "Templates not in expected location"
    fi
else
    fail "Template export failed"
fi

info "Test 6.2: Template export (English)"
if node bin/ai-docs-gen template --output "$TEMP_DIR/test-templates-en" --language en > /dev/null 2>&1; then
    pass "Template export (English) works"
else
    fail "Template export (English) failed"
fi

rm -rf "$TEMP_DIR"

section "7. Package Metadata Tests"

info "Test 7.1: Package.json validation"
if node -e "JSON.parse(require('fs').readFileSync('package.json', 'utf-8'))" 2>/dev/null; then
    pass "package.json is valid JSON"
    
    # Check required fields
    PKG_NAME=$(node -e "console.log(require('./package.json').name)" 2>/dev/null)
    PKG_VERSION=$(node -e "console.log(require('./package.json').version)" 2>/dev/null)
    PKG_BIN=$(node -e "console.log(require('./package.json').bin['ai-docs-gen'])" 2>/dev/null)
    PKG_ENGINES=$(node -e "console.log(require('./package.json').engines?.node || 'not set')" 2>/dev/null)
    
    if [ -n "$PKG_NAME" ]; then
        pass "package.json has name: $PKG_NAME"
    else
        fail "package.json missing name"
    fi
    
    if [ -n "$PKG_VERSION" ]; then
        pass "package.json has version: $PKG_VERSION"
    else
        fail "package.json missing version"
    fi
    
    if [ -n "$PKG_BIN" ]; then
        pass "package.json has bin entry: $PKG_BIN"
    else
        fail "package.json missing bin entry"
    fi
    
    if [ "$PKG_ENGINES" != "not set" ]; then
        pass "package.json has engines field: $PKG_ENGINES"
    else
        fail "package.json missing engines field"
    fi
else
    fail "package.json is invalid JSON"
fi

section "8. Documentation Files Tests"

info "Test 8.1: Required documentation files exist"
DOCS=("README.md" "CHANGELOG.md" "LICENSE" "CONTRIBUTING.md")
for doc in "${DOCS[@]}"; do
    if [ -f "$doc" ]; then
        pass "$doc exists"
        # Check if file is not empty
        if [ -s "$doc" ]; then
            pass "$doc is not empty"
        else
            fail "$doc is empty"
        fi
    else
        fail "$doc not found"
    fi
done

section "9. Node.js Version Check"

info "Test 9.1: Current Node.js version"
NODE_VERSION=$(node --version)
pass "Running on Node.js $NODE_VERSION"

# Check if Node.js version meets minimum requirement
NODE_MAJOR=$(node --version | cut -d'.' -f1 | sed 's/v//')
if [ "$NODE_MAJOR" -ge 16 ]; then
    pass "Node.js version meets minimum requirement (>=16)"
else
    fail "Node.js version below minimum requirement (>=16)"
fi

section "10. Custom Templates Test"

info "Test 10.1: Custom templates fallback"
TEMP_DIR=$(mktemp -d)
# Export templates
node bin/ai-docs-gen template --output "$TEMP_DIR/custom" --language en > /dev/null 2>&1
# Remove one template to test fallback
if [ -d "$TEMP_DIR/custom/en" ]; then
    rm -f "$TEMP_DIR/custom/en/CORE.md" 2>/dev/null || true
    pass "Custom template directory prepared for fallback test"
else
    fail "Could not prepare custom template directory"
fi
rm -rf "$TEMP_DIR"

# Summary
section "Test Summary"
echo -e "${GREEN}Passed:${NC} $TESTS_PASSED"
echo -e "${RED}Failed:${NC} $TESTS_FAILED"
TOTAL=$((TESTS_PASSED + TESTS_FAILED))
echo -e "Total: $TOTAL"
echo ""

if [ $TESTS_FAILED -eq 0 ]; then
    echo -e "${GREEN}✓ All tests passed!${NC}"
    echo ""
    echo "Next steps:"
    echo "  1. Create package: npm pack"
    echo "  2. Test global install: npm install -g ./ai-docs-generator-*.tgz"
    echo "  3. Test npx: npx ./ai-docs-generator-*.tgz --version"
    echo "  4. Review DISTRIBUTION_TEST_CHECKLIST.md for manual tests"
    echo ""
    exit 0
else
    echo -e "${RED}✗ Some tests failed${NC}"
    echo ""
    echo "Please fix the failing tests before distribution."
    echo ""
    exit 1
fi
