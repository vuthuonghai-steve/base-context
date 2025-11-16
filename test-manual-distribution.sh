#!/bin/bash

# Manual Distribution Testing Script
# This script helps test various installation and usage scenarios manually
# Run each section separately to test different scenarios

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

section() {
    echo ""
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo ""
}

info() {
    echo -e "${YELLOW}ℹ${NC} $1"
}

success() {
    echo -e "${GREEN}✓${NC} $1"
}

error() {
    echo -e "${RED}✗${NC} $1"
}

# Check if package exists
if [ ! -f "ai-docs-generator-1.0.0.tgz" ]; then
    error "Package file not found. Run 'npm pack' first."
    exit 1
fi

PACKAGE_FILE="ai-docs-generator-1.0.0.tgz"
success "Found package: $PACKAGE_FILE"

# Function to show menu
show_menu() {
    section "Manual Distribution Test Menu"
    echo "Choose a test scenario:"
    echo ""
    echo "  1) Test Global Installation"
    echo "  2) Test Local Installation (in test project)"
    echo "  3) Test NPX Execution (no installation)"
    echo "  4) Test with JSON Config"
    echo "  5) Test with JavaScript Config"
    echo "  6) Test Custom Templates"
    echo "  7) Test All CLI Commands"
    echo "  8) Test on Different Node.js Version"
    echo "  9) Cleanup Test Artifacts"
    echo "  0) Exit"
    echo ""
}

# Test 1: Global Installation
test_global_install() {
    section "Test 1: Global Installation"
    
    info "Installing package globally..."
    npm install -g "./$PACKAGE_FILE"
    
    info "Checking if command is available..."
    which ai-docs-gen
    
    info "Testing version command..."
    ai-docs-gen --version
    
    info "Testing help command..."
    ai-docs-gen --help
    
    info "Creating test directory..."
    mkdir -p test-global-install
    cd test-global-install
    
    info "Running init command (will prompt for input)..."
    echo "Note: You can Ctrl+C to skip interactive prompts"
    ai-docs-gen init || true
    
    cd ..
    
    success "Global installation test complete!"
    echo ""
    echo "To uninstall: npm uninstall -g ai-docs-generator"
}

# Test 2: Local Installation
test_local_install() {
    section "Test 2: Local Installation"
    
    info "Creating test project..."
    mkdir -p test-local-install
    cd test-local-install
    
    info "Initializing npm project..."
    npm init -y
    
    info "Installing package as dev dependency..."
    npm install --save-dev "../$PACKAGE_FILE"
    
    info "Checking installation..."
    ls -la node_modules/ai-docs-generator/
    
    info "Testing via npx..."
    npx ai-docs-gen --version
    
    info "Adding npm scripts..."
    npm pkg set scripts.docs:init="ai-docs-gen init"
    npm pkg set scripts.docs:generate="ai-docs-gen generate"
    npm pkg set scripts.docs:validate="ai-docs-gen validate"
    
    info "Testing npm script..."
    npm run docs:init -- --help
    
    cd ..
    
    success "Local installation test complete!"
}

# Test 3: NPX Execution
test_npx() {
    section "Test 3: NPX Execution (No Installation)"
    
    info "Creating test directory..."
    mkdir -p test-npx
    cd test-npx
    
    info "Testing version via npx..."
    npx "../$PACKAGE_FILE" --version
    
    info "Testing help via npx..."
    npx "../$PACKAGE_FILE" --help
    
    info "Testing init command via npx (will prompt)..."
    echo "Note: You can Ctrl+C to skip interactive prompts"
    npx "../$PACKAGE_FILE" init || true
    
    cd ..
    
    success "NPX execution test complete!"
}

# Test 4: JSON Config
test_json_config() {
    section "Test 4: JSON Configuration"
    
    info "Creating test directory..."
    mkdir -p test-json-config
    cd test-json-config
    
    info "Creating test config..."
    cat > ai-docs.config.json << 'EOF'
{
  "projectName": "test-json-project",
  "projectType": "fullstack",
  "language": "en",
  "techStack": {
    "frontend": {
      "framework": "React",
      "language": "TypeScript",
      "styling": "Tailwind CSS"
    },
    "backend": {
      "runtime": "Node.js",
      "framework": "Express",
      "language": "TypeScript"
    },
    "database": {
      "type": "PostgreSQL"
    }
  }
}
EOF
    
    info "Testing generate with config (dry-run)..."
    npx "../$PACKAGE_FILE" generate --config ai-docs.config.json --dry-run
    
    info "Testing generate with config (actual)..."
    npx "../$PACKAGE_FILE" generate --config ai-docs.config.json
    
    info "Checking generated files..."
    ls -la .claude/ || error "No .claude directory generated"
    
    cd ..
    
    success "JSON config test complete!"
}

# Test 5: JavaScript Config
test_js_config() {
    section "Test 5: JavaScript Configuration"
    
    info "Creating test directory..."
    mkdir -p test-js-config
    cd test-js-config
    
    info "Creating JavaScript config with hooks..."
    cat > ai-docs.config.js << 'EOF'
module.exports = {
  projectName: 'test-js-project',
  projectType: 'backend-only',
  language: 'vi',
  techStack: {
    backend: {
      runtime: 'Node.js',
      framework: 'Express',
      language: 'TypeScript'
    },
    database: {
      type: 'MongoDB'
    }
  },
  hooks: {
    beforeGenerate: (context) => {
      console.log('🔧 Before generate hook called');
      console.log('Project:', context.projectName);
      return context;
    },
    afterGenerate: (result) => {
      console.log('✅ After generate hook called');
      console.log('Files generated:', result.summary.filesGenerated);
      return result;
    }
  }
};
EOF
    
    info "Testing generate with JS config..."
    npx "../$PACKAGE_FILE" generate --config ai-docs.config.js
    
    info "Checking generated files..."
    ls -la .claude/ || error "No .claude directory generated"
    
    cd ..
    
    success "JavaScript config test complete!"
}

# Test 6: Custom Templates
test_custom_templates() {
    section "Test 6: Custom Templates"
    
    info "Creating test directory..."
    mkdir -p test-custom-templates
    cd test-custom-templates
    
    info "Exporting default templates..."
    npx "../$PACKAGE_FILE" template --output ./my-templates --language en
    
    info "Modifying a template..."
    echo "" >> my-templates/en/CORE.md
    echo "<!-- CUSTOM MODIFICATION -->" >> my-templates/en/CORE.md
    
    info "Creating config with custom templates path..."
    cat > ai-docs.config.json << 'EOF'
{
  "projectName": "custom-template-test",
  "projectType": "frontend-only",
  "language": "en",
  "templatesPath": "./my-templates",
  "techStack": {
    "frontend": {
      "framework": "Vue",
      "language": "TypeScript"
    }
  }
}
EOF
    
    info "Generating with custom templates..."
    npx "../$PACKAGE_FILE" generate --config ai-docs.config.json
    
    info "Checking if custom modification is present..."
    if grep -q "CUSTOM MODIFICATION" .claude/CORE.md; then
        success "Custom template was used!"
    else
        error "Custom template was not used"
    fi
    
    cd ..
    
    success "Custom templates test complete!"
}

# Test 7: All CLI Commands
test_all_commands() {
    section "Test 7: All CLI Commands"
    
    info "Creating test directory..."
    mkdir -p test-all-commands
    cd test-all-commands
    
    info "Testing init command..."
    npx "../$PACKAGE_FILE" init --help
    
    info "Testing generate command..."
    npx "../$PACKAGE_FILE" generate --help
    
    info "Testing validate command..."
    npx "../$PACKAGE_FILE" validate --help
    
    info "Testing update command..."
    npx "../$PACKAGE_FILE" update --help
    
    info "Testing template command..."
    npx "../$PACKAGE_FILE" template --help
    
    info "Testing migrate command..."
    npx "../$PACKAGE_FILE" migrate --help
    
    cd ..
    
    success "All CLI commands test complete!"
}

# Test 8: Different Node.js Version
test_node_version() {
    section "Test 8: Node.js Version Compatibility"
    
    info "Current Node.js version:"
    node --version
    
    info "Checking if nvm is available..."
    if command -v nvm &> /dev/null; then
        success "nvm is available"
        
        echo ""
        echo "Available Node.js versions:"
        nvm list
        
        echo ""
        echo "To test with different versions:"
        echo "  nvm use 16 && npx ./$PACKAGE_FILE --version"
        echo "  nvm use 18 && npx ./$PACKAGE_FILE --version"
        echo "  nvm use 20 && npx ./$PACKAGE_FILE --version"
    else
        info "nvm not found. Install nvm to test multiple Node.js versions"
        echo "Visit: https://github.com/nvm-sh/nvm"
    fi
    
    success "Node.js version check complete!"
}

# Test 9: Cleanup
cleanup() {
    section "Cleanup Test Artifacts"
    
    info "Removing test directories..."
    rm -rf test-global-install test-local-install test-npx test-json-config test-js-config test-custom-templates test-all-commands
    
    info "Checking for global installation..."
    if command -v ai-docs-gen &> /dev/null; then
        echo "Global installation found. To uninstall:"
        echo "  npm uninstall -g ai-docs-generator"
    else
        success "No global installation found"
    fi
    
    success "Cleanup complete!"
}

# Main menu loop
while true; do
    show_menu
    read -p "Enter your choice [0-9]: " choice
    
    case $choice in
        1) test_global_install ;;
        2) test_local_install ;;
        3) test_npx ;;
        4) test_json_config ;;
        5) test_js_config ;;
        6) test_custom_templates ;;
        7) test_all_commands ;;
        8) test_node_version ;;
        9) cleanup ;;
        0) 
            echo ""
            success "Exiting. Thank you!"
            exit 0
            ;;
        *)
            error "Invalid choice. Please try again."
            ;;
    esac
    
    echo ""
    read -p "Press Enter to continue..."
done
