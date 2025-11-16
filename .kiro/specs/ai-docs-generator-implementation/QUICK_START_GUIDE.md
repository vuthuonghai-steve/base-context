# Hướng dẫn sử dụng AI Documentation Generator

**Phiên bản:** 1.0.0
**Ngày cập nhật:** 2025-11-16

## Tổng quan

AI Documentation Generator là công cụ giúp tạo tự động documentation có cấu trúc cho dự án phần mềm, được thiết kế đặc biệt để AI coding assistant (như Claude) hiểu rõ codebase của bạn.

### Tính năng chính

✅ **Interactive Setup** - Wizard hướng dẫn từng bước
✅ **Smart Suggestions** - Gợi ý dựa trên tech stack
✅ **Conflict Detection** - Phát hiện lựa chọn không tương thích
✅ **Vietnamese Support** - Hỗ trợ tiếng Việt đầy đủ
✅ **Template Customization** - Tùy chỉnh template theo dự án
✅ **Config File** - Automation và reusability

---

## Cài đặt

### Option 1: Không cần cài đặt (Khuyên dùng)

```bash
# Chạy trực tiếp với npx
npx @your-org/ai-docs-generator init
```

### Option 2: Cài đặt global

```bash
# Cài đặt global (dùng cho nhiều dự án)
npm install -g @your-org/ai-docs-generator

# Sử dụng
ai-docs-gen init
```

### Option 3: Cài đặt trong dự án

```bash
# Cài đặt như dev dependency
npm install --save-dev @your-org/ai-docs-generator

# Thêm vào package.json scripts
{
  "scripts": {
    "docs:init": "ai-docs-gen init",
    "docs:validate": "ai-docs-gen validate",
    "docs:update": "ai-docs-gen update"
  }
}

# Sử dụng
npm run docs:init
```

---

## Sử dụng cơ bản

### 1. Setup dự án mới

```bash
# Tạo dự án
npx create-next-app@latest my-app
cd my-app

# Khởi tạo documentation
npx @your-org/ai-docs-generator init
```

**Output:**
```
╭─────────────────────────────────────────────────────╮
│   AI Documentation Generator                        │
│   Version 1.0.0                                     │
╰─────────────────────────────────────────────────────╯

Chào mừng! Tôi sẽ giúp bạn thiết lập documentation cho dự án.

? Tên dự án: my-app
? Loại dự án: Full-stack (Frontend + Backend)
? Ngôn ngữ documentation: Tiếng Việt (Vietnamese)

══════════════ FRONTEND ══════════════

? Frontend framework: Next.js
? Frontend language: TypeScript
? State management: Redux
? Styling: Tailwind CSS

💡 Gợi ý: Với Next.js, bạn nên host trên Vercel

══════════════ BACKEND ══════════════

? Backend framework: Next.js (API Routes)
? Database: PostgreSQL
? ORM/ODM: Prisma

💡 Gợi ý: Prisma hoạt động tuyệt vời với PostgreSQL

... (continue setup)

✓ Đã tạo 25 file documentation trong .claude/
✓ Documentation đã sẵn sàng!

Next steps:
1. Review và edit .claude/CORE.md
2. Fill in placeholders trong các file
3. Commit documentation vào git
```

### 2. Thêm vào dự án existing

```bash
cd existing-project

# Chạy init
npx @your-org/ai-docs-generator init

# Review output
ls .claude/

# Edit và customize
code .claude/CORE.md

# Validate
npx @your-org/ai-docs-generator validate
```

---

## Sử dụng nâng cao

### 1. Config file (Non-interactive)

**Tạo config file:**

```bash
# Generate config from interactive session
npx @your-org/ai-docs-generator init --save-config
```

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
      "language": "TypeScript",
      "stateManagement": "Redux",
      "styling": "Tailwind CSS"
    },
    "backend": {
      "framework": "Express",
      "database": "PostgreSQL",
      "orm": "Prisma"
    }
  }
}
```

**Sử dụng config:**
```bash
# Generate từ config file
npx @your-org/ai-docs-generator generate \
  --config ai-docs.config.json

# Hoặc với npx
npx @your-org/ai-docs-generator generate -c ai-docs.config.json
```

### 2. Custom templates

**Export default templates:**
```bash
# Export templates để customize
npx @your-org/ai-docs-generator template export \
  --output ./custom-templates
```

**Customize:**
```bash
# Edit custom template
code ./custom-templates/vi/CORE.md

# Generate với custom template
npx @your-org/ai-docs-generator generate \
  --config ai-docs.config.json \
  --templates ./custom-templates
```

**Hoặc trong config:**
```json
{
  "output": {
    "path": ".claude",
    "templatesPath": "./custom-templates"
  }
}
```

### 3. Validation

```bash
# Validate documentation
npx @your-org/ai-docs-generator validate

# Output:
✓ Structure validation passed
✓ All directories have _INDEX.md
✓ CLAUDE.md exists
✓ CORE.md exists
✓ No dead links found
✓ Token limits respected
✗ Found 3 placeholders needing completion

Files needing review:
  .claude/CORE.md (2 placeholders)
  .claude/architecture/DATABASE.md (1 placeholder)
```

### 4. Update templates

```bash
# Kiểm tra version mới
npx @your-org/ai-docs-generator update --dry-run

# Output:
Found new version: 1.2.0 (current: 1.0.0)

Changes:
  Modified: .claude/CORE.md
  Added: .claude/architecture/SECURITY.md

Customizations detected:
  .claude/CORE.md - custom content will be preserved

# Update
npx @your-org/ai-docs-generator update --preserve

✓ Updated to version 1.2.0
✓ Preserved 1 customization
```

---

## Workflow cho team

### Setup initial documentation

**Developer A (Initial setup):**
```bash
# Tạo documentation
npx @your-org/ai-docs-generator init

# Review và edit
code .claude/

# Commit
git add .claude/
git commit -m "docs: Add AI documentation structure"
git push
```

### Team members sử dụng

**Developer B (Clone và validate):**
```bash
# Clone project
git clone <repo>
cd project

# Install dependencies
npm install

# Validate documentation
npm run docs:validate
```

### Update documentation

**Developer C (Update khi có changes):**
```bash
# Khi có new feature hoặc tech stack change
npx @your-org/ai-docs-generator update

# Hoặc chỉnh sửa thủ công
code .claude/flows/NEW_FEATURE.md

# Validate trước khi commit
npm run docs:validate

# Commit
git add .claude/
git commit -m "docs: Update for new authentication flow"
```

---

## CI/CD Integration

### GitHub Actions

**.github/workflows/docs-validation.yml:**
```yaml
name: Validate Documentation

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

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

### Auto-generate on setup

**.github/workflows/auto-docs.yml:**
```yaml
name: Auto-generate Documentation

on:
  workflow_dispatch:  # Manual trigger

jobs:
  generate-docs:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '16'

      - name: Generate documentation
        run: npx @your-org/ai-docs-generator generate \
          --config .github/ai-docs.config.json

      - name: Create Pull Request
        uses: peter-evans/create-pull-request@v5
        with:
          title: "docs: Auto-generated documentation update"
          commit-message: "docs: Update generated documentation"
          branch: docs/auto-update
```

---

## Sử dụng trong nhiều dự án

### Strategy 1: Shared config template

**Tạo organization-wide config:**

```bash
# Tạo config template cho organization
mkdir -p ~/.ai-docs-templates/
code ~/.ai-docs-templates/default-config.json
```

**~/.ai-docs-templates/default-config.json:**
```json
{
  "language": "vi",
  "teamContext": {
    "size": "small",
    "experienceLevel": "mixed",
    "developmentPace": "production-grade"
  },
  "constraints": {
    "security": "high",
    "performance": "standard"
  }
}
```

**Sử dụng:**
```bash
# Copy config cho dự án mới
cp ~/.ai-docs-templates/default-config.json ./ai-docs.config.json

# Edit cho specific project
code ai-docs.config.json

# Generate
npx @your-org/ai-docs-generator generate -c ai-docs.config.json
```

### Strategy 2: Custom templates repository

**Tạo templates repo:**
```bash
# Clone templates từ organization
git clone https://github.com/your-org/ai-docs-templates.git ~/.ai-docs-templates

# Sử dụng trong dự án
npx @your-org/ai-docs-generator generate \
  --templates ~/.ai-docs-templates/custom-vi
```

### Strategy 3: Package.json scripts

**Thêm vào mỗi dự án:**

```json
{
  "scripts": {
    "docs:init": "ai-docs-gen init",
    "docs:generate": "ai-docs-gen generate -c ai-docs.config.json",
    "docs:validate": "ai-docs-gen validate",
    "docs:update": "ai-docs-gen update --preserve",
    "docs:export-templates": "ai-docs-gen template export -o custom-templates"
  },
  "devDependencies": {
    "@your-org/ai-docs-generator": "^1.0.0"
  }
}
```

**Team workflow:**
```bash
# Dự án A
cd project-a
npm run docs:init

# Dự án B (reuse config)
cd ../project-b
cp ../project-a/ai-docs.config.json .
npm run docs:generate
```

---

## Best Practices

### 1. Documentation maintenance

✅ **DO:**
- Validate documentation trước mỗi commit
- Update documentation khi tech stack thay đổi
- Review và fill placeholders định kỳ
- Commit documentation cùng với code changes

❌ **DON'T:**
- Commit generated docs without review
- Ignore validation warnings
- Let documentation become outdated
- Skip placeholder completion

### 2. Custom templates

✅ **DO:**
- Export và version control custom templates
- Document customizations trong README
- Test custom templates before committing
- Preserve customizations khi update version

❌ **DON'T:**
- Edit bundled templates trực tiếp
- Forget to specify custom templates path
- Skip validation after template changes

### 3. Team collaboration

✅ **DO:**
- Share config file trong repo
- Document team-specific conventions
- Use CI/CD để validate docs
- Review documentation changes trong PR

❌ **DON'T:**
- Keep config files local only
- Skip documentation review
- Allow inconsistent documentation

---

## Troubleshooting

### Issue: Command not found

```bash
# Error
ai-docs-gen: command not found

# Solution 1: Use npx
npx @your-org/ai-docs-generator init

# Solution 2: Install global
npm install -g @your-org/ai-docs-generator

# Solution 3: Check PATH
echo $PATH
which ai-docs-gen
```

### Issue: Templates not found

```bash
# Error
Error: Template not found: vi/CORE.md

# Solution: Verify package installation
npm list @your-org/ai-docs-generator

# Re-install if needed
npm uninstall -g @your-org/ai-docs-generator
npm install -g @your-org/ai-docs-generator
```

### Issue: Config validation failed

```bash
# Error
Config validation failed: Invalid project type

# Solution: Check config schema
npx @your-org/ai-docs-generator validate-config \
  --config ai-docs.config.json

# Use example config as reference
npx @your-org/ai-docs-generator template export-config
```

### Issue: Permission denied

```bash
# Error
EACCES: permission denied, mkdir '.claude'

# Solution: Check directory permissions
ls -la

# Create directory manually
mkdir .claude
chmod 755 .claude

# Run again
npx @your-org/ai-docs-generator init
```

---

## Examples

### Example 1: Next.js full-stack project

```bash
npx create-next-app@latest my-saas
cd my-saas

npx @your-org/ai-docs-generator init
# Chọn: Full-stack, Next.js, TypeScript, PostgreSQL, Prisma

ls .claude/
# Output:
# CORE.md
# rules/CODING.md, TYPESCRIPT.md, REACT.md, API.md
# architecture/OVERVIEW.md, FRONTEND.md, BACKEND.md, DATABASE.md
# flows/_TEMPLATE.md
# references/
# examples/
```

### Example 2: React frontend-only

```bash
npx create-react-app my-app --template typescript
cd my-app

npx @your-org/ai-docs-generator init
# Chọn: Frontend-only, React, TypeScript, Redux, Tailwind

ls .claude/
# Output: (No backend/database files)
# CORE.md
# rules/CODING.md, TYPESCRIPT.md, REACT.md
# architecture/OVERVIEW.md, FRONTEND.md
```

### Example 3: Express API backend

```bash
mkdir my-api && cd my-api
npm init -y

npx @your-org/ai-docs-generator init
# Chọn: Backend-only, Express, TypeScript, MongoDB, Mongoose

ls .claude/
# Output: (No frontend files)
# CORE.md
# rules/CODING.md, TYPESCRIPT.md, API.md
# architecture/OVERVIEW.md, BACKEND.md, DATABASE.md
```

---

## Resources

### Documentation
- 📖 [Full Documentation](https://github.com/your-org/ai-docs-generator)
- 📝 [API Reference](https://github.com/your-org/ai-docs-generator/wiki)
- 🎓 [Tutorials](https://github.com/your-org/ai-docs-generator/docs)

### Support
- 🐛 [Report Issues](https://github.com/your-org/ai-docs-generator/issues)
- 💬 [Discussions](https://github.com/your-org/ai-docs-generator/discussions)
- 📧 [Email Support](mailto:support@your-org.com)

### Community
- 🌟 [Examples Repository](https://github.com/your-org/ai-docs-examples)
- 🎨 [Custom Templates](https://github.com/your-org/ai-docs-templates)
- 📚 [Blog Posts](https://blog.your-org.com/tag/ai-docs)

---

## Next Steps

1. **Try it now:**
   ```bash
   npx @your-org/ai-docs-generator init
   ```

2. **Read the specs:**
   - [requirements.md](./requirements.md)
   - [design.md](./design.md)
   - [PACKAGING_STRATEGY.md](./PACKAGING_STRATEGY.md)

3. **Contribute:**
   - Fork repository
   - Create feature branch
   - Submit pull request

---

**Version:** 1.0.0
**Last Updated:** 2025-11-16
**License:** MIT
