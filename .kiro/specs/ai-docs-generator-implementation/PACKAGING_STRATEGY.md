# Packaging & Distribution Strategy

**Ngày tạo:** 2025-11-16
**Mục đích:** Định nghĩa cách đóng gói và phân phối AI Documentation Generator để sử dụng cho nhiều dự án

## Tổng quan

AI Documentation Generator cần được đóng gói thành công cụ có thể:
- ✅ Cài đặt dễ dàng trên mọi dự án
- ✅ Sử dụng mà không cần cài đặt (npx)
- ✅ Chạy trên nhiều platform (Linux, Mac, Windows)
- ✅ Update version dễ dàng
- ✅ Customize theo từng dự án

## Các phương án đóng gói

### 1. NPM Package (Global CLI) ⭐ RECOMMENDED

**Cách hoạt động:**
```bash
# Cài đặt global
npm install -g @your-org/ai-docs-generator

# Hoặc cài đặt trong dự án
npm install --save-dev @your-org/ai-docs-generator

# Sử dụng
ai-docs-gen init
ai-docs-gen generate
ai-docs-gen validate
```

**Ưu điểm:**
- ✅ Phổ biến và quen thuộc với developer
- ✅ Dễ update version (`npm update -g`)
- ✅ Có thể publish lên npm registry
- ✅ Hỗ trợ versioning tốt (semver)
- ✅ Dễ quản lý dependencies

**Nhược điểm:**
- ❌ Cần Node.js installed
- ❌ Global install có thể conflict version

**Use cases:**
- Team sử dụng Node.js/TypeScript
- Dự án JavaScript/TypeScript
- CI/CD pipeline với Node.js

**Package structure:**
```
ai-docs-generator/
├── package.json          # NPM metadata
├── bin/
│   └── ai-docs-gen      # CLI entry point (#!/usr/bin/env node)
├── dist/                # Compiled JavaScript
│   ├── index.js
│   ├── cli.js
│   └── ...
├── templates/           # Documentation templates
│   ├── en/
│   └── vi/
├── README.md
└── LICENSE
```

**package.json example:**
```json
{
  "name": "@your-org/ai-docs-generator",
  "version": "1.0.0",
  "description": "AI Documentation Generator for software projects",
  "bin": {
    "ai-docs-gen": "./bin/ai-docs-gen"
  },
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "files": [
    "dist/",
    "templates/",
    "bin/"
  ],
  "scripts": {
    "build": "tsc",
    "prepublishOnly": "npm run build"
  },
  "keywords": ["documentation", "ai", "generator", "claude"],
  "engines": {
    "node": ">=16.0.0"
  }
}
```

---

### 2. NPX (Zero-install) ⭐ RECOMMENDED

**Cách hoạt động:**
```bash
# Không cần install, chạy trực tiếp
npx @your-org/ai-docs-generator init

# Hoặc chỉ định version
npx @your-org/ai-docs-generator@latest init
```

**Ưu điểm:**
- ✅ Không cần install global
- ✅ Luôn dùng version mới nhất
- ✅ Không conflict với version khác
- ✅ Dễ dùng cho one-time setup

**Nhược điểm:**
- ❌ Download mỗi lần chạy (nếu chưa cache)
- ❌ Cần internet connection

**Use cases:**
- Setup dự án mới
- Developer không muốn install global
- CI/CD tự động

---

### 3. Standalone Executable (Binary)

**Cách hoạt động:**
```bash
# Download binary cho platform
curl -fsSL https://install.ai-docs-gen.com | sh

# Hoặc download manual
wget https://releases.ai-docs-gen.com/v1.0.0/ai-docs-gen-linux-x64

# Chạy trực tiếp
./ai-docs-gen init
```

**Build với pkg hoặc nexe:**
```bash
# Sử dụng pkg
npm install -g pkg
pkg package.json

# Tạo binary cho nhiều platform
pkg . --targets node16-linux-x64,node16-macos-x64,node16-win-x64
```

**Ưu điểm:**
- ✅ Không cần Node.js
- ✅ Single file, dễ distribute
- ✅ Fast startup
- ✅ Phù hợp cho non-Node.js project

**Nhược điểm:**
- ❌ File size lớn (~50-100MB)
- ❌ Cần build cho từng platform
- ❌ Update khó hơn

**Use cases:**
- Team không dùng Node.js
- Embedded trong CI/CD tools
- Desktop application

---

### 4. Docker Container

**Cách hoạt động:**
```bash
# Pull image
docker pull your-org/ai-docs-generator:latest

# Chạy interactive
docker run -it -v $(pwd):/workspace \
  your-org/ai-docs-generator:latest init

# Chạy với config file
docker run -v $(pwd):/workspace \
  your-org/ai-docs-generator:latest \
  generate --config /workspace/ai-docs.config.json
```

**Dockerfile:**
```dockerfile
FROM node:16-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci --only=production

# Copy source
COPY dist/ ./dist/
COPY templates/ ./templates/
COPY bin/ ./bin/

# Set up CLI
RUN chmod +x /app/bin/ai-docs-gen
ENV PATH="/app/bin:${PATH}"

WORKDIR /workspace

ENTRYPOINT ["ai-docs-gen"]
CMD ["--help"]
```

**Ưu điểm:**
- ✅ Isolated environment
- ✅ Consistent cross-platform
- ✅ Easy versioning (tags)
- ✅ Không conflict với local tools

**Nhược điểm:**
- ❌ Cần Docker installed
- ❌ Volume mounting phức tạp hơn
- ❌ Slower startup

**Use cases:**
- CI/CD pipelines
- Microservice environment
- Standardized toolchain

---

### 5. VS Code Extension

**Cách hoạt động:**
```
1. Install extension từ VS Code Marketplace
2. Ctrl+Shift+P → "AI Docs: Initialize Project"
3. Follow wizard trong editor
4. Documentation được tạo tự động
```

**Extension structure:**
```
vscode-ai-docs-generator/
├── package.json          # VS Code extension manifest
├── extension.js          # Extension entry point
├── src/
│   ├── commands/
│   │   ├── init.ts
│   │   ├── generate.ts
│   │   └── validate.ts
│   └── views/
│       └── wizard.ts     # Setup wizard UI
└── core/                 # Core generator (shared với CLI)
    └── ...
```

**Ưu điểm:**
- ✅ Tích hợp trực tiếp vào workflow
- ✅ GUI friendly
- ✅ Auto-suggest trong editor
- ✅ Real-time validation

**Nhược điểm:**
- ❌ Chỉ cho VS Code users
- ❌ Development phức tạp hơn
- ❌ Không phù hợp cho CI/CD

**Use cases:**
- Individual developer
- Small team dùng VS Code
- Interactive setup

---

## Chiến lược phân phối đề xuất

### Strategy 1: Multi-Channel Distribution ⭐ BEST

Kết hợp nhiều phương án để phục vụ nhiều use case:

```
┌─────────────────────────────────────────────────────┐
│           AI Documentation Generator                │
├─────────────────────────────────────────────────────┤
│                                                     │
│  1. NPM Package (@your-org/ai-docs-generator)      │
│     → npm install -g @your-org/ai-docs-generator   │
│     → Use case: Node.js projects, global CLI       │
│                                                     │
│  2. NPX (Zero-install)                             │
│     → npx @your-org/ai-docs-generator init         │
│     → Use case: One-time setup, CI/CD              │
│                                                     │
│  3. Docker Image (optional)                        │
│     → docker run your-org/ai-docs-generator        │
│     → Use case: Containerized environments         │
│                                                     │
│  4. Standalone Binary (future)                     │
│     → ./ai-docs-gen init                           │
│     → Use case: Non-Node.js projects               │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Implementation priority:**
1. **Phase 1:** NPM Package + NPX (Core functionality)
2. **Phase 2:** Docker Image (For CI/CD)
3. **Phase 3:** Standalone Binary (Wider adoption)
4. **Phase 4:** VS Code Extension (Enhanced UX)

---

## Package Configuration

### Config file support

Cho phép user customize behavior qua config file:

**ai-docs.config.json:**
```json
{
  "version": "1.0",
  "language": "vi",
  "projectInfo": {
    "name": "my-project",
    "type": "fullstack"
  },
  "techStack": {
    "frontend": {
      "framework": "Next.js",
      "language": "TypeScript"
    },
    "backend": {
      "framework": "Express",
      "language": "TypeScript"
    }
  },
  "output": {
    "path": ".claude",
    "templatesPath": "./custom-templates"
  },
  "customization": {
    "includeExamples": true,
    "flowSuggestions": ["user-login", "data-export"]
  }
}
```

**ai-docs.config.js (cho advanced user):**
```javascript
module.exports = {
  language: 'vi',
  projectInfo: {
    name: process.env.PROJECT_NAME || 'my-project',
    type: 'fullstack'
  },
  hooks: {
    beforeGenerate: async (context) => {
      // Custom logic
      console.log('Generating docs for', context.projectName);
    },
    afterGenerate: async (result) => {
      // Post-processing
      console.log('Generated', result.files.length, 'files');
    }
  },
  plugins: [
    '@ai-docs/plugin-graphql',
    '@ai-docs/plugin-prisma'
  ]
};
```

---

## CLI Commands Structure

```bash
ai-docs-gen <command> [options]

Commands:
  init              Initialize documentation for a new project
  generate          Generate documentation from config file
  validate          Validate existing documentation
  update            Update documentation to latest template version
  template          Manage custom templates
  config            Create or update config file

Options:
  --version, -v     Show version number
  --help, -h        Show help
  --config, -c      Path to config file (default: ai-docs.config.json)
  --language, -l    Documentation language (en|vi)
  --output, -o      Output directory (default: .claude)
  --verbose         Show detailed output
  --dry-run         Preview changes without writing files

Examples:
  # Interactive setup
  ai-docs-gen init

  # Generate from config
  ai-docs-gen generate --config ./my-config.json

  # Validate existing docs
  ai-docs-gen validate

  # Update to latest templates
  ai-docs-gen update --dry-run
```

---

## Publishing Workflow

### 1. Build & Test
```bash
# Build TypeScript
npm run build

# Run tests
npm test

# Test CLI locally
npm link
ai-docs-gen init  # Test in real project

# Unlink
npm unlink
```

### 2. Version & Publish
```bash
# Update version
npm version patch  # hoặc minor, major

# Publish to npm
npm publish --access public

# Tag git release
git tag v1.0.0
git push origin v1.0.0
```

### 3. CI/CD Automation

**GitHub Actions (.github/workflows/publish.yml):**
```yaml
name: Publish Package

on:
  push:
    tags:
      - 'v*'

jobs:
  publish-npm:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '16'
          registry-url: 'https://registry.npmjs.org'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Test
        run: npm test

      - name: Publish to npm
        run: npm publish --access public
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}

  publish-docker:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Build Docker image
        run: docker build -t your-org/ai-docs-generator:${{ github.ref_name }} .

      - name: Login to Docker Hub
        uses: docker/login-action@v2
        with:
          username: ${{ secrets.DOCKER_USERNAME }}
          password: ${{ secrets.DOCKER_PASSWORD }}

      - name: Push to Docker Hub
        run: docker push your-org/ai-docs-generator:${{ github.ref_name }}
```

---

## Usage trong các dự án khác

### Scenario 1: Setup dự án mới

```bash
# Khởi tạo dự án Next.js
npx create-next-app@latest my-app
cd my-app

# Setup documentation
npx @your-org/ai-docs-generator init

# Follow interactive wizard...
# Documentation được tạo trong .claude/

# Commit vào git
git add .claude/
git commit -m "docs: Add AI documentation structure"
```

### Scenario 2: Thêm vào dự án existing

```bash
cd existing-project

# Chạy với config file có sẵn
npx @your-org/ai-docs-generator generate \
  --config ./docs-config.json \
  --output ./.claude

# Review và edit
code .claude/CORE.md

# Validate
npx @your-org/ai-docs-generator validate
```

### Scenario 3: CI/CD Integration

**GitHub Actions (.github/workflows/docs.yml):**
```yaml
name: Validate Documentation

on: [push, pull_request]

jobs:
  validate-docs:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '16'

      - name: Validate documentation
        run: npx @your-org/ai-docs-generator validate

      - name: Check for outdated docs
        run: npx @your-org/ai-docs-generator update --dry-run
```

### Scenario 4: Team workflow

**package.json scripts:**
```json
{
  "scripts": {
    "docs:init": "ai-docs-gen init",
    "docs:generate": "ai-docs-gen generate",
    "docs:validate": "ai-docs-gen validate",
    "docs:update": "ai-docs-gen update"
  },
  "devDependencies": {
    "@your-org/ai-docs-generator": "^1.0.0"
  }
}
```

**Team sử dụng:**
```bash
# Developer A: Setup lần đầu
npm run docs:init

# Developer B: Clone và update
git clone ...
npm install
npm run docs:validate  # Check docs consistency

# Developer C: Update template khi có version mới
npm run docs:update
```

---

## Template Customization

### Custom templates folder

```bash
# Tạo custom templates
mkdir -p .claude-templates/vi/
cp node_modules/@your-org/ai-docs-generator/templates/vi/CORE.md \
   .claude-templates/vi/CORE.md

# Edit custom template
code .claude-templates/vi/CORE.md

# Generate với custom templates
ai-docs-gen generate --templates ./.claude-templates
```

### Plugin system (Future)

```javascript
// ai-docs.config.js
module.exports = {
  plugins: [
    // Plugin cho GraphQL
    {
      name: '@ai-docs/plugin-graphql',
      options: {
        schemaPath: './schema.graphql',
        generateResolverDocs: true
      }
    },
    // Plugin cho Prisma
    {
      name: '@ai-docs/plugin-prisma',
      options: {
        schemaPath: './prisma/schema.prisma',
        generateERD: true
      }
    }
  ]
};
```

---

## Update Strategy

### Semantic Versioning

```
v1.0.0 - Initial release
v1.1.0 - Add new template sections (minor)
v1.0.1 - Fix template typos (patch)
v2.0.0 - Breaking changes in config format (major)
```

### Migration guide

Khi có breaking changes, cung cấp migration script:

```bash
# Migrate từ v1 → v2
npx @your-org/ai-docs-generator migrate \
  --from 1.0.0 \
  --to 2.0.0 \
  --config ai-docs.config.json
```

---

## Distribution Checklist

### Pre-release:
- [ ] Build TypeScript (`npm run build`)
- [ ] Run all tests (`npm test`)
- [ ] Test CLI commands manually
- [ ] Update CHANGELOG.md
- [ ] Update README.md
- [ ] Test npx execution
- [ ] Verify templates included in package

### Release:
- [ ] Bump version (`npm version`)
- [ ] Publish to npm (`npm publish`)
- [ ] Create GitHub release
- [ ] Build Docker image (if applicable)
- [ ] Update documentation site

### Post-release:
- [ ] Monitor npm downloads
- [ ] Check for issues
- [ ] Update examples repository
- [ ] Announce on social media/blog

---

## Tóm tắt đề xuất

### Immediate (Phase 1):
✅ **NPM Package** - Main distribution
✅ **NPX support** - Zero-install usage
✅ **Config file** - Customization
✅ **Basic CLI** - Essential commands

### Short-term (Phase 2):
🔄 **Docker Image** - CI/CD support
🔄 **Plugin system** - Extensibility
🔄 **Migration tool** - Version updates

### Long-term (Phase 3):
🔮 **Standalone binary** - Wider adoption
🔮 **VS Code extension** - Enhanced UX
🔮 **Web UI** - Browser-based generator

---

**Status:** 📝 Phân tích hoàn tất, sẵn sàng implementation
**Priority:** High - Cần thiết cho adoption
**Estimated Effort:** 2-3 weeks
