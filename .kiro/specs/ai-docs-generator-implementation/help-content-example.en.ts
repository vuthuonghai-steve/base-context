/**
 * Help Content Database (English)
 *
 * This file contains detailed help information for all setup questions.
 * Each question has descriptions, options with use cases, pros/cons, and related suggestions.
 */

import { QuestionHelp, OptionHelp, ControlGuide } from './types';

// Control guides for multi-select questions
const MULTI_SELECT_CONTROLS: ControlGuide = {
  select: "Press <space> to select/deselect",
  toggleAll: "Press <a> to toggle all",
  invert: "Press <i> to invert selection",
  proceed: "Press <enter> to proceed"
};

// ==================== PROJECT INFO QUESTIONS ====================

const PROJECT_TYPE_HELP: QuestionHelp = {
  title: "Project Type",
  description: "Select the architecture type for your project. This determines which documentation files will be generated.",
  options: [
    {
      value: "fullstack",
      label: "Full-stack (Frontend + Backend)",
      description: "Complete web application with both client and server components",
      useCases: [
        "Web applications with user interface and API backend",
        "SaaS products with database and business logic",
        "E-commerce platforms with admin panels"
      ],
      pros: [
        "Complete documentation coverage",
        "Unified codebase context",
        "Full architecture visibility"
      ],
      cons: [
        "More complex setup",
        "Larger documentation structure"
      ],
      relatedChoices: [
        {
          questionId: "frontend-framework",
          suggestedValue: "Next.js",
          reason: "Next.js provides excellent full-stack capabilities with API routes",
          confidence: 0.8
        }
      ],
      tags: ["popular", "comprehensive"]
    },
    {
      value: "frontend-only",
      label: "Frontend-only",
      description: "Client-side application without backend (may consume external APIs)",
      useCases: [
        "Single Page Applications (SPA)",
        "Static websites with dynamic content",
        "Frontend consuming third-party APIs"
      ],
      pros: [
        "Simpler deployment",
        "Focused frontend documentation",
        "Faster setup"
      ],
      cons: [
        "No backend architecture docs",
        "Limited server-side logic documentation"
      ],
      relatedChoices: [
        {
          questionId: "frontend-framework",
          suggestedValue: "React",
          reason: "React is excellent for frontend-only applications",
          confidence: 0.7
        }
      ],
      tags: ["beginner-friendly", "simple"]
    },
    {
      value: "backend-only",
      label: "Backend-only",
      description: "API server or backend service without user interface",
      useCases: [
        "RESTful API services",
        "Microservices",
        "Backend for mobile apps",
        "GraphQL servers"
      ],
      pros: [
        "API-focused documentation",
        "Database and architecture emphasis",
        "Service layer details"
      ],
      cons: [
        "No UI documentation",
        "Frontend patterns excluded"
      ],
      relatedChoices: [
        {
          questionId: "backend-framework",
          suggestedValue: "Express",
          reason: "Express is a popular choice for Node.js API servers",
          confidence: 0.75
        }
      ],
      tags: ["api-focused", "microservices"]
    }
  ]
};

// ==================== DATABASE QUESTIONS ====================

const DATABASE_HELP: QuestionHelp = {
  title: "Primary Database",
  description: "Choose the main database system for storing your application data. This affects ORM suggestions and architecture documentation.",
  options: [
    {
      value: "postgresql",
      label: "PostgreSQL",
      description: "Powerful open-source relational database with advanced features and ACID compliance",
      useCases: [
        "Applications requiring complex queries and transactions",
        "Data with clear relationships and structure",
        "Enterprise applications needing reliability",
        "Analytics and reporting systems"
      ],
      pros: [
        "ACID compliant with strong data integrity",
        "Advanced query capabilities (JSON, full-text search)",
        "Excellent performance for complex queries",
        "Large ecosystem and community support"
      ],
      cons: [
        "Steeper learning curve than MySQL",
        "Horizontal scaling requires more effort",
        "Resource intensive for simple use cases"
      ],
      relatedChoices: [
        {
          questionId: "orm",
          suggestedValue: "Prisma",
          reason: "Prisma provides excellent TypeScript support and works great with PostgreSQL",
          confidence: 0.9
        },
        {
          questionId: "orm",
          suggestedValue: "Drizzle",
          reason: "Drizzle is a lightweight, type-safe ORM perfect for PostgreSQL",
          confidence: 0.8
        }
      ],
      tags: ["popular", "enterprise", "relational"]
    },
    {
      value: "mongodb",
      label: "MongoDB",
      description: "NoSQL document database with flexible schema, great for rapid development",
      useCases: [
        "Rapid prototyping with evolving schema",
        "Applications with unstructured or variable data",
        "Real-time applications",
        "Content management systems"
      ],
      pros: [
        "Flexible schema allows easy iteration",
        "Horizontal scaling built-in",
        "Fast development with JSON-like documents",
        "Good performance for simple queries"
      ],
      cons: [
        "Limited transaction support (improved in v4+)",
        "Difficult to model complex relationships",
        "Can lead to data duplication",
        "Eventual consistency model"
      ],
      relatedChoices: [
        {
          questionId: "orm",
          suggestedValue: "Mongoose",
          reason: "Mongoose is the standard ODM for MongoDB with schema validation",
          confidence: 0.95
        }
      ],
      tags: ["popular", "nosql", "flexible", "beginner-friendly"]
    },
    {
      value: "mysql",
      label: "MySQL / MariaDB",
      description: "Popular open-source relational database, widely used and easy to learn",
      useCases: [
        "Web applications with straightforward data models",
        "Content-driven websites and blogs",
        "E-commerce platforms",
        "Applications requiring broad hosting support"
      ],
      pros: [
        "Easy to learn and use",
        "Excellent performance for read-heavy workloads",
        "Wide hosting support",
        "Mature ecosystem"
      ],
      cons: [
        "Fewer advanced features than PostgreSQL",
        "Less flexible JSON support",
        "Some limitations in complex queries"
      ],
      relatedChoices: [
        {
          questionId: "orm",
          suggestedValue: "Prisma",
          reason: "Prisma supports MySQL with great TypeScript integration",
          confidence: 0.85
        }
      ],
      tags: ["popular", "beginner-friendly", "relational"]
    },
    {
      value: "sqlite",
      label: "SQLite",
      description: "Lightweight serverless database, perfect for prototyping and small applications",
      useCases: [
        "Prototypes and MVPs",
        "Development and testing environments",
        "Small applications with limited users",
        "Embedded applications"
      ],
      pros: [
        "Zero configuration required",
        "Very lightweight",
        "Perfect for development",
        "No separate server process"
      ],
      cons: [
        "Not suitable for production at scale",
        "Limited concurrent write support",
        "No built-in user management"
      ],
      relatedChoices: [
        {
          questionId: "orm",
          suggestedValue: "Prisma",
          reason: "Prisma works well with SQLite for development",
          confidence: 0.8
        }
      ],
      tags: ["lightweight", "development", "embedded"]
    }
  ]
};

// ==================== ORM/ODM QUESTIONS ====================

const ORM_HELP: QuestionHelp = {
  title: "ORM/ODM (Optional)",
  description: "Object-Relational Mapper (for SQL) or Object-Document Mapper (for NoSQL) provides a high-level API for database operations. You can skip this if you prefer raw queries.",
  options: [
    {
      value: "prisma",
      label: "Prisma",
      description: "Modern ORM with excellent TypeScript support, type-safe queries, and great DX",
      useCases: [
        "TypeScript projects requiring type safety",
        "SQL databases (PostgreSQL, MySQL, SQLite)",
        "Teams wanting auto-generated types",
        "Projects needing migrations"
      ],
      pros: [
        "Excellent TypeScript support with auto-completion",
        "Type-safe database queries",
        "Great developer experience",
        "Built-in migration system",
        "Prisma Studio for data visualization"
      ],
      cons: [
        "Limited MongoDB support",
        "Query flexibility less than raw SQL",
        "Additional build step required"
      ],
      relatedChoices: [],
      tags: ["popular", "typescript", "type-safe", "modern"]
    },
    {
      value: "mongoose",
      label: "Mongoose",
      description: "The standard ODM for MongoDB, providing schema validation and modeling",
      useCases: [
        "MongoDB projects",
        "Applications needing schema validation on NoSQL",
        "Projects with complex data relationships in MongoDB"
      ],
      pros: [
        "Industry standard for MongoDB",
        "Schema validation",
        "Middleware and hooks support",
        "Population for relationships",
        "Large community"
      ],
      cons: [
        "Only works with MongoDB",
        "Can be verbose for simple operations",
        "Performance overhead vs raw MongoDB"
      ],
      relatedChoices: [],
      tags: ["mongodb", "popular", "nosql"]
    },
    {
      value: "drizzle",
      label: "Drizzle ORM",
      description: "Lightweight TypeScript ORM with minimal overhead and maximum type safety",
      useCases: [
        "Performance-critical applications",
        "TypeScript projects wanting thin ORM layer",
        "SQL databases with complex queries"
      ],
      pros: [
        "Lightweight and fast",
        "Excellent TypeScript support",
        "SQL-like syntax",
        "Minimal abstraction"
      ],
      cons: [
        "Newer, smaller ecosystem",
        "Less documentation than Prisma",
        "Fewer built-in features"
      ],
      relatedChoices: [],
      tags: ["typescript", "lightweight", "modern", "performance"]
    },
    {
      value: "typeorm",
      label: "TypeORM",
      description: "Mature ORM supporting multiple databases with decorator-based models",
      useCases: [
        "Multi-database support needed",
        "Enterprise applications",
        "Projects using decorators/annotations"
      ],
      pros: [
        "Supports many databases",
        "Mature and battle-tested",
        "Active record and data mapper patterns",
        "Decorators for clean model definition"
      ],
      cons: [
        "Heavier than modern alternatives",
        "TypeScript support not as good as Prisma",
        "Complex configuration"
      ],
      relatedChoices: [],
      tags: ["mature", "enterprise", "multi-database"]
    },
    {
      value: "none",
      label: "None (Raw queries)",
      description: "Use database driver directly without ORM abstraction",
      useCases: [
        "Maximum performance needed",
        "Complex custom queries",
        "Small projects with simple data access",
        "When you prefer SQL/NoSQL directly"
      ],
      pros: [
        "Maximum flexibility and control",
        "Best performance",
        "No abstraction overhead",
        "Direct SQL/query language use"
      ],
      cons: [
        "More boilerplate code",
        "No type safety for queries",
        "Manual migration management",
        "More potential for SQL injection if not careful"
      ],
      relatedChoices: [],
      tags: ["performance", "flexibility", "advanced"]
    }
  ]
};

// ==================== HOSTING QUESTIONS ====================

const HOSTING_HELP: QuestionHelp = {
  title: "Hosting Platform",
  description: "Choose where you'll deploy and host your application. This affects infrastructure documentation.",
  options: [
    {
      value: "vercel",
      label: "Vercel",
      description: "Serverless platform optimized for Next.js and frontend frameworks with global CDN",
      useCases: [
        "Next.js applications (built by Vercel team)",
        "Frontend applications and JAMstack sites",
        "Projects needing automatic preview deployments",
        "Serverless functions"
      ],
      pros: [
        "Zero configuration for Next.js",
        "Automatic CI/CD from Git",
        "Global CDN and edge network",
        "Excellent developer experience",
        "Free tier available"
      ],
      cons: [
        "Can be expensive at scale",
        "Vendor lock-in for some features",
        "Limited backend capabilities (serverless functions only)"
      ],
      relatedChoices: [],
      tags: ["popular", "serverless", "nextjs", "beginner-friendly"]
    },
    {
      value: "netlify",
      label: "Netlify",
      description: "Platform for modern web projects with built-in CI/CD and serverless functions",
      useCases: [
        "Static sites and JAMstack applications",
        "React, Vue, Angular applications",
        "Sites with serverless backend needs"
      ],
      pros: [
        "Great for static sites",
        "Built-in forms and identity",
        "Automatic HTTPS",
        "Split testing built-in",
        "Generous free tier"
      ],
      cons: [
        "Less optimized for Next.js than Vercel",
        "Build time limitations on free tier"
      ],
      relatedChoices: [],
      tags: ["popular", "jamstack", "static-sites"]
    },
    {
      value: "aws",
      label: "AWS (Amazon Web Services)",
      description: "Comprehensive cloud platform with full infrastructure control and scalability",
      useCases: [
        "Enterprise applications",
        "Complex architectures requiring multiple services",
        "Applications needing specific compliance",
        "High scalability requirements"
      ],
      pros: [
        "Complete infrastructure control",
        "Massive ecosystem of services",
        "Excellent scalability",
        "Strong security and compliance options"
      ],
      cons: [
        "Complex setup and learning curve",
        "Can be expensive",
        "Requires DevOps expertise",
        "Configuration overhead"
      ],
      relatedChoices: [],
      tags: ["enterprise", "scalable", "complex", "comprehensive"]
    },
    {
      value: "heroku",
      label: "Heroku",
      description: "Platform-as-a-Service (PaaS) with simple deployment and managed infrastructure",
      useCases: [
        "Rapid prototyping and MVPs",
        "Small to medium applications",
        "Teams wanting managed infrastructure",
        "Projects using buildpacks"
      ],
      pros: [
        "Very easy to deploy (git push)",
        "Managed database options",
        "Add-ons ecosystem",
        "Good for prototyping"
      ],
      cons: [
        "Can be expensive for production",
        "Free tier sleeps after inactivity",
        "Less control than AWS",
        "Performance limitations"
      ],
      relatedChoices: [],
      tags: ["beginner-friendly", "paas", "prototyping"]
    }
  ]
};

// ==================== COMPLIANCE QUESTIONS ====================

const COMPLIANCE_HELP: QuestionHelp = {
  title: "Compliance Requirements",
  description: "Select any legal or regulatory compliance requirements your project must meet. This affects security documentation and best practices.",
  controls: MULTI_SELECT_CONTROLS,
  options: [
    {
      value: "none",
      label: "None",
      description: "No specific compliance requirements beyond standard security practices",
      useCases: [
        "Internal tools and prototypes",
        "Personal projects",
        "Applications with no sensitive data",
        "Early-stage MVPs"
      ],
      pros: [
        "Simpler development process",
        "Fewer documentation requirements",
        "Faster iteration"
      ],
      cons: [
        "May need updates if requirements change later"
      ],
      relatedChoices: [],
      tags: ["simple", "flexible"]
    },
    {
      value: "gdpr",
      label: "GDPR (EU Data Protection)",
      description: "European Union data protection and privacy regulation",
      useCases: [
        "Applications serving EU users",
        "Any service collecting personal data from EU residents",
        "Global SaaS products"
      ],
      pros: [
        "Builds user trust",
        "Good privacy practices",
        "Required for EU market"
      ],
      cons: [
        "Requires data handling documentation",
        "Cookie consent implementation needed",
        "Data deletion workflows required",
        "Potential fines for non-compliance"
      ],
      relatedChoices: [
        {
          questionId: "security-requirements",
          suggestedValue: "high",
          reason: "GDPR compliance typically requires high security standards",
          confidence: 0.8
        }
      ],
      tags: ["privacy", "europe", "required-for-eu"]
    },
    {
      value: "hipaa",
      label: "HIPAA (Healthcare)",
      description: "US healthcare data privacy and security regulation",
      useCases: [
        "Healthcare applications",
        "Medical records systems",
        "Health insurance platforms",
        "Telemedicine applications"
      ],
      pros: [
        "Enables healthcare market entry",
        "Strong security standards"
      ],
      cons: [
        "Very strict requirements",
        "Extensive audit logging needed",
        "Encryption requirements",
        "Expensive compliance process",
        "Heavy penalties for violations"
      ],
      relatedChoices: [
        {
          questionId: "security-requirements",
          suggestedValue: "high",
          reason: "HIPAA requires the highest security standards",
          confidence: 0.95
        }
      ],
      tags: ["healthcare", "strict", "us-regulation"]
    },
    {
      value: "soc2",
      label: "SOC 2 (Security Controls)",
      description: "Security compliance framework for service organizations",
      useCases: [
        "B2B SaaS platforms",
        "Enterprise software products",
        "Cloud service providers",
        "Applications handling customer data"
      ],
      pros: [
        "Increases enterprise customer trust",
        "Demonstrates security maturity",
        "Competitive advantage in B2B"
      ],
      cons: [
        "Expensive audit process",
        "Requires comprehensive documentation",
        "Ongoing compliance monitoring",
        "Annual audits needed"
      ],
      relatedChoices: [
        {
          questionId: "monitoring",
          suggestedValue: "comprehensive",
          reason: "SOC 2 requires comprehensive monitoring and logging",
          confidence: 0.9
        }
      ],
      tags: ["enterprise", "b2b", "security"]
    }
  ]
};

// ==================== EXPORT ALL HELP CONTENT ====================

export const QUESTION_HELP_EN: Record<string, QuestionHelp> = {
  'project-type': PROJECT_TYPE_HELP,
  'database': DATABASE_HELP,
  'orm': ORM_HELP,
  'hosting': HOSTING_HELP,
  'compliance': COMPLIANCE_HELP,

  // Add more questions here following the same pattern...
  // 'frontend-framework': FRONTEND_FRAMEWORK_HELP,
  // 'state-management': STATE_MANAGEMENT_HELP,
  // 'authentication': AUTHENTICATION_HELP,
  // etc.
};
