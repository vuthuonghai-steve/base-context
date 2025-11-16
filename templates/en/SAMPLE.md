# {{projectInfo.name}}

## Project Overview

Project: {{projectInfo.name}}
Type: {{projectInfo.type}}
Language: {{projectInfo.language}}

{{#if techStack.frontend}}
## Frontend Stack

Framework: {{techStack.frontend.framework}}
Language: {{techStack.frontend.language}}
Styling: {{techStack.frontend.styling}}
{{/if}}

{{#if techStack.backend}}
## Backend Stack

Runtime: {{techStack.backend.runtime}}
Framework: {{techStack.backend.framework}}
Database: {{techStack.backend.database}}
API Type: {{techStack.backend.apiType}}
{{/if}}

{{#optional team_info}}
## Team Information

Size: {{teamContext.size}}
Experience: {{teamContext.experienceLevel}}
Development Pace: {{teamContext.developmentPace}}
{{/optional}}

## Security Requirements

Level: {{constraints.security}}
Performance: {{constraints.performance}}
