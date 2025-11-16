# Template Engine

The Template Engine component loads, parses, and renders documentation templates with variable substitution and conditional sections.

## Features

- **Template Loading**: Load templates from file system with language support (Vietnamese/English)
- **Variable Substitution**: Replace `{{variable.name}}` placeholders with context values
- **Conditional Sections**: Include/exclude sections based on conditions using `{{#if condition}}...{{/if}}`
- **Optional Sections**: Mark sections as optional using `{{#optional name}}...{{/optional}}`
- **Token Counting**: Approximate token counting using word count * 1.3
- **Token Validation**: Validate content against token limits with warnings
- **Template Caching**: Cache loaded templates for performance

## Template Syntax

### Variables

Use double curly braces for variable substitution:

```markdown
# {{projectInfo.name}}

Project Type: {{projectInfo.type}}
Language: {{projectInfo.language}}
```

Supports nested properties using dot notation.

### Conditional Sections

Include content only when a condition is true:

```markdown
{{#if techStack.frontend}}
## Frontend Stack

Framework: {{techStack.frontend.framework}}
Language: {{techStack.frontend.language}}
{{/if}}
```

### Optional Sections

Mark sections as optional (always included unless explicitly excluded):

```markdown
{{#optional team_info}}
## Team Information

Size: {{teamContext.size}}
Experience: {{teamContext.experienceLevel}}
{{/optional}}
```

## Usage

### Basic Rendering

```typescript
import { DocumentationTemplateEngine } from './components/template';
import { Language } from './types';

const engine = new DocumentationTemplateEngine();

// Load template
const template = engine.loadTemplate('SAMPLE', Language.VIETNAMESE);

// Render with context
const rendered = engine.render(template, context);

// Count tokens
const tokenCount = engine.countTokens(rendered);
```

### Rendering with Validation

```typescript
// Render with token limit validation
const result = engine.renderWithValidation(template, context, {
  tokenLimit: 1000,
  warnThreshold: 0.9  // Warn at 90% of limit
});

console.log(`Tokens: ${result.tokenCount}`);
console.log(`Exceeds limit: ${result.exceedsLimit}`);
result.warnings.forEach(w => console.log(w));
```

## Template Directory Structure

```
templates/
├── vi/                    # Vietnamese templates
│   ├── SAMPLE.md
│   ├── CLAUDE.md
│   ├── CORE.md
│   └── ...
└── en/                    # English templates
    ├── SAMPLE.md
    ├── CLAUDE.md
    ├── CORE.md
    └── ...
```

## Context Structure

The template context should follow this structure:

```typescript
interface TemplateContext {
  projectInfo: ProjectInfo;
  analysis: AnalysisResult;
  techStack: TechStack;
  customData: Record<string, any>;
}
```

## Token Limits

Recommended token limits for different file types:

- **CORE.md**: 1000 tokens
- **Rules files**: 3000 tokens
- **Architecture files**: 4000 tokens
- **Flow files**: 2500 tokens

## Error Handling

The template engine throws `DocumentationGeneratorError` for:

- Template not found
- Failed to load template
- Invalid template syntax

## Performance

- Templates are cached after first load
- Use `clearCache()` to clear the cache if needed
- Token counting is approximate but fast (O(n) where n is word count)
