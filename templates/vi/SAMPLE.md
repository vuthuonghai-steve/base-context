# {{projectInfo.name}}

## Tổng quan dự án

Dự án: {{projectInfo.name}}
Loại: {{projectInfo.type}}
Ngôn ngữ: {{projectInfo.language}}

{{#if techStack.frontend}}
## Frontend Stack

Framework: {{techStack.frontend.framework}}
Ngôn ngữ: {{techStack.frontend.language}}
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
## Thông tin nhóm

Kích thước: {{teamContext.size}}
Kinh nghiệm: {{teamContext.experienceLevel}}
Tốc độ phát triển: {{teamContext.developmentPace}}
{{/optional}}

## Yêu cầu bảo mật

Mức độ: {{constraints.security}}
Hiệu suất: {{constraints.performance}}
