/**
 * English Help Content Database
 * Comprehensive help information for all setup questions
 */

import { QuestionHelp, ControlGuide } from '../types';

// Control guide for multi-select questions
const MULTI_SELECT_CONTROLS: ControlGuide = {
  select: 'Press <space> to select/deselect',
  toggleAll: 'Press <a> to toggle all',
  invert: 'Press <i> to invert selection',
  proceed: 'Press <enter> to proceed'
};

export const HELP_CONTENT_EN: Record<string, QuestionHelp> = {
  'project-name': {
    title: 'Project Name',
    description: 'Enter a unique name for your project. This will be used in documentation and file paths.',
    options: [],
    examples: ['my-awesome-app', 'ecommerce-platform', 'task-manager']
  },

  'project-type': {
    title: 'Project Type',
    description: 'Select the type of project you are building. This determines the documentation structure and relevant files.',
    options: [
      {
        value: 'fullstack',
        label: 'Full-stack (Frontend + Backend)',
        description: 'A complete application with both user interface and server-side logic.',
        useCases: [
          'Web applications with database',
          'E-commerce platforms',
          'Social media applications',
          'SaaS products'
        ],
        pros: [
          'Complete control over entire stack',
          'Unified codebase and deployment',
          'Better integration between frontend and backend'
        ],
        cons: [
          'More complex to develop and maintain',
          'Requires broader skill set',
          'Longer development time'
        ],
        tags: ['popular', 'comprehensive']
      },
      {
        value: 'frontend-only',
        label: 'Frontend only',
        description: 'A client-side application that may consume external APIs but has no backend code.',
        useCases: [
          'Static websites',
          'Single-page applications (SPAs)',
          'Progressive web apps (PWAs)',
          'Applications consuming third-party APIs'
        ],
        pros: [
          'Simpler deployment (static hosting)',
          'Faster development for UI-focused apps',
          'Lower hosting costs'
        ],
        cons: [
          'Limited server-side logic',
          'Depends on external APIs',
          'Security limitations'
        ],
        relatedChoices: [
          {
            questionId: 'hosting',
            suggestedValue: 'Vercel',
            reason: 'Vercel offers excellent static site hosting with automatic deployments',
            confidence: 0.85
          },
          {
            questionId: 'hosting',
            suggestedValue: 'Netlify',
            reason: 'Netlify provides great static hosting with CI/CD integration',
            confidence: 0.85
          }
        ],
        tags: ['beginner-friendly', 'fast-deployment']
      },
      {
        value: 'backend-only',
        label: 'Backend only',
        description: 'A server-side application providing APIs, business logic, and data management.',
        useCases: [
          'REST APIs',
          'GraphQL servers',
          'Microservices',
          'Data processing services'
        ],
        pros: [
          'Focus on business logic and data',
          'Can serve multiple frontends',
          'Easier to scale independently'
        ],
        cons: [
          'No user interface',
          'Requires separate frontend development',
          'More complex deployment'
        ],
        tags: ['api', 'microservices']
      },
      {
        value: 'mobile',
        label: 'Mobile application',
        description: 'A native or cross-platform mobile app for iOS and Android devices.',
        useCases: [
          'iOS and Android apps',
          'React Native applications',
          'Flutter applications',
          'Hybrid mobile apps'
        ],
        pros: [
          'Native mobile experience',
          'Access to device features',
          'Offline capabilities'
        ],
        cons: [
          'Platform-specific considerations',
          'App store deployment complexity',
          'Different testing requirements'
        ],
        tags: ['mobile', 'cross-platform']
      },
      {
        value: 'desktop',
        label: 'Desktop application',
        description: 'A desktop application for Windows, macOS, or Linux.',
        useCases: [
          'Electron applications',
          'Native desktop apps',
          'Development tools',
          'Enterprise software'
        ],
        pros: [
          'Full system access',
          'Offline-first capabilities',
          'Better performance for heavy tasks'
        ],
        cons: [
          'Platform-specific builds',
          'Distribution complexity',
          'Update management'
        ],
        tags: ['desktop', 'enterprise']
      }
    ]
  },

  'language': {
    title: 'Documentation Language',
    description: 'Choose the primary language for generated documentation. Technical terms will remain in English.',
    options: [
      {
        value: 'vi',
        label: 'Tiếng Việt (Vietnamese)',
        description: 'Generate all documentation in Vietnamese with English technical terms.',
        useCases: [
          'Vietnamese development teams',
          'Local projects in Vietnam',
          'Teams preferring native language documentation'
        ],
        pros: [
          'Better understanding for Vietnamese speakers',
          'Easier onboarding for local developers',
          'Clearer communication'
        ],
        tags: ['vietnamese', 'localized']
      },
      {
        value: 'en',
        label: 'English',
        description: 'Generate all documentation in English.',
        useCases: [
          'International teams',
          'Open-source projects',
          'Global companies',
          'English-speaking teams'
        ],
        pros: [
          'Universal language for developers',
          'Better for international collaboration',
          'More resources and examples available'
        ],
        tags: ['english', 'international']
      }
    ]
  },

  'frontend-framework': {
    title: 'Frontend Framework',
    description: 'Select the primary framework for building your user interface.',
    options: [
      {
        value: 'React',
        label: 'React',
        description: 'A popular JavaScript library for building user interfaces with component-based architecture.',
        useCases: [
          'Single-page applications',
          'Complex interactive UIs',
          'Large-scale applications',
          'Projects requiring rich ecosystem'
        ],
        pros: [
          'Huge ecosystem and community',
          'Flexible and unopinionated',
          'Excellent tooling and DevEx',
          'Strong job market'
        ],
        cons: [
          'Requires additional libraries for routing, state',
          'Frequent updates and changes',
          'Learning curve for beginners'
        ],
        relatedChoices: [
          {
            questionId: 'state-management',
            suggestedValue: 'Redux',
            reason: 'Redux is the most popular state management solution for React',
            confidence: 0.7
          },
          {
            questionId: 'state-management',
            suggestedValue: 'Zustand',
            reason: 'Zustand is a modern, lightweight alternative for React state management',
            confidence: 0.75
          }
        ],
        tags: ['popular', 'flexible', 'component-based']
      },
      {
        value: 'Next.js',
        label: 'Next.js',
        description: 'A React framework with server-side rendering, static generation, and API routes built-in.',
        useCases: [
          'SEO-critical applications',
          'E-commerce sites',
          'Marketing websites',
          'Full-stack applications'
        ],
        pros: [
          'Excellent SEO support',
          'Built-in routing and API',
          'Great developer experience',
          'Automatic code splitting'
        ],
        cons: [
          'Steeper learning curve',
          'Opinionated structure',
          'Vendor lock-in considerations'
        ],
        relatedChoices: [
          {
            questionId: 'hosting',
            suggestedValue: 'Vercel',
            reason: 'Vercel is built by the Next.js team and optimized for Next.js apps',
            confidence: 0.9
          },
          {
            questionId: 'styling',
            suggestedValue: 'Tailwind CSS',
            reason: 'Tailwind CSS works excellently with Next.js and is officially recommended',
            confidence: 0.85
          }
        ],
        tags: ['popular', 'full-stack', 'seo-friendly', 'ssr']
      },
      {
        value: 'Vue',
        label: 'Vue',
        description: 'A progressive JavaScript framework that is approachable, versatile, and performant.',
        useCases: [
          'Progressive enhancement',
          'Single-page applications',
          'Prototyping',
          'Small to medium projects'
        ],
        pros: [
          'Easy to learn',
          'Great documentation',
          'Flexible and progressive',
          'Good performance'
        ],
        cons: [
          'Smaller ecosystem than React',
          'Less corporate backing',
          'Fewer job opportunities'
        ],
        relatedChoices: [
          {
            questionId: 'state-management',
            suggestedValue: 'Pinia',
            reason: 'Pinia is the official state management library for Vue 3',
            confidence: 0.95
          }
        ],
        tags: ['beginner-friendly', 'progressive', 'performant']
      },
      {
        value: 'Angular',
        label: 'Angular',
        description: 'A comprehensive TypeScript-based framework with everything built-in for enterprise applications.',
        useCases: [
          'Enterprise applications',
          'Large-scale projects',
          'Teams preferring opinionated frameworks',
          'Projects requiring comprehensive tooling'
        ],
        pros: [
          'Complete solution out of the box',
          'Strong TypeScript support',
          'Excellent for large teams',
          'Comprehensive CLI'
        ],
        cons: [
          'Steep learning curve',
          'Verbose syntax',
          'Heavy bundle size',
          'Less flexible'
        ],
        tags: ['enterprise', 'typescript', 'comprehensive']
      },
      {
        value: 'Svelte',
        label: 'Svelte',
        description: 'A compiler-based framework that shifts work to compile time, resulting in highly optimized vanilla JavaScript.',
        useCases: [
          'Performance-critical applications',
          'Small to medium projects',
          'Interactive visualizations',
          'Lightweight applications'
        ],
        pros: [
          'Excellent performance',
          'Small bundle sizes',
          'Simple and intuitive syntax',
          'No virtual DOM overhead'
        ],
        cons: [
          'Smaller ecosystem',
          'Fewer learning resources',
          'Less mature tooling',
          'Smaller community'
        ],
        tags: ['performant', 'modern', 'lightweight']
      }
    ]
  },

  'frontend-language': {
    title: 'Frontend Language',
    description: 'Choose the programming language for your frontend code.',
    options: [
      {
        value: 'TypeScript',
        label: 'TypeScript',
        description: 'JavaScript with static type checking for better code quality and developer experience.',
        useCases: [
          'Large codebases',
          'Team projects',
          'Projects requiring maintainability',
          'Enterprise applications'
        ],
        pros: [
          'Catch errors at compile time',
          'Better IDE support and autocomplete',
          'Improved code documentation',
          'Easier refactoring'
        ],
        cons: [
          'Additional learning curve',
          'More verbose code',
          'Compilation step required'
        ],
        tags: ['recommended', 'type-safe', 'enterprise']
      },
      {
        value: 'JavaScript',
        label: 'JavaScript',
        description: 'The standard scripting language for web development, dynamic and flexible.',
        useCases: [
          'Quick prototypes',
          'Small projects',
          'Learning projects',
          'Simple applications'
        ],
        pros: [
          'No compilation needed',
          'Faster development for small projects',
          'Lower learning curve',
          'More flexible'
        ],
        cons: [
          'Runtime errors',
          'Less IDE support',
          'Harder to maintain large codebases',
          'No type safety'
        ],
        tags: ['beginner-friendly', 'flexible', 'dynamic']
      }
    ]
  },

  'state-management': {
    title: 'State Management',
    description: 'Choose a library for managing application state across components.',
    options: [
      {
        value: 'Redux',
        label: 'Redux',
        description: 'A predictable state container with a single source of truth and time-travel debugging.',
        useCases: [
          'Large applications with complex state',
          'Applications requiring state persistence',
          'Projects needing predictable state updates',
          'Teams familiar with Flux architecture'
        ],
        pros: [
          'Predictable state management',
          'Excellent DevTools',
          'Large ecosystem',
          'Well-documented patterns'
        ],
        cons: [
          'Boilerplate code',
          'Learning curve',
          'Can be overkill for simple apps'
        ],
        tags: ['popular', 'enterprise', 'predictable']
      },
      {
        value: 'Zustand',
        label: 'Zustand',
        description: 'A small, fast, and scalable state management solution with minimal boilerplate.',
        useCases: [
          'Modern React applications',
          'Projects wanting less boilerplate',
          'Small to medium applications',
          'Teams preferring simplicity'
        ],
        pros: [
          'Minimal boilerplate',
          'Easy to learn',
          'Great TypeScript support',
          'Small bundle size'
        ],
        cons: [
          'Smaller community',
          'Fewer middleware options',
          'Less mature ecosystem'
        ],
        tags: ['modern', 'lightweight', 'simple']
      },
      {
        value: 'Pinia',
        label: 'Pinia',
        description: 'The official state management library for Vue 3, intuitive and type-safe.',
        useCases: [
          'Vue 3 applications',
          'Projects requiring Vue DevTools integration',
          'TypeScript Vue projects',
          'Modern Vue development'
        ],
        pros: [
          'Official Vue solution',
          'Excellent TypeScript support',
          'Intuitive API',
          'Great DevTools integration'
        ],
        cons: [
          'Vue-specific only',
          'Newer than Vuex',
          'Smaller community than Redux'
        ],
        tags: ['vue', 'official', 'type-safe']
      },
      {
        value: 'MobX',
        label: 'MobX',
        description: 'Simple, scalable state management using reactive programming principles.',
        useCases: [
          'Applications with complex derived state',
          'Projects preferring reactive programming',
          'Teams familiar with observables',
          'Rapid prototyping'
        ],
        pros: [
          'Less boilerplate than Redux',
          'Automatic dependency tracking',
          'Easy to learn',
          'Flexible'
        ],
        cons: [
          'Less predictable than Redux',
          'Can be harder to debug',
          'Smaller community'
        ],
        tags: ['reactive', 'flexible', 'simple']
      }
    ]
  },

  'styling': {
    title: 'Styling Approach',
    description: 'Select how you want to style your application components.',
    options: [
      {
        value: 'Tailwind CSS',
        label: 'Tailwind CSS',
        description: 'A utility-first CSS framework for rapidly building custom designs.',
        useCases: [
          'Rapid UI development',
          'Custom designs',
          'Projects requiring consistency',
          'Modern web applications'
        ],
        pros: [
          'Fast development',
          'Highly customizable',
          'Small production bundle',
          'Great documentation'
        ],
        cons: [
          'HTML can look cluttered',
          'Learning curve for utility classes',
          'Requires build step'
        ],
        tags: ['popular', 'utility-first', 'modern']
      },
      {
        value: 'CSS Modules',
        label: 'CSS Modules',
        description: 'Scoped CSS files that prevent naming conflicts and enable modular styling.',
        useCases: [
          'Component-based styling',
          'Projects avoiding CSS conflicts',
          'Teams preferring traditional CSS',
          'Gradual adoption scenarios'
        ],
        pros: [
          'Scoped styles by default',
          'No runtime overhead',
          'Works with existing CSS',
          'Simple to understand'
        ],
        cons: [
          'Requires build configuration',
          'Less dynamic than CSS-in-JS',
          'Manual theming'
        ],
        tags: ['scoped', 'traditional', 'simple']
      },
      {
        value: 'Styled Components',
        label: 'Styled Components',
        description: 'CSS-in-JS library that allows writing CSS directly in JavaScript with component scoping.',
        useCases: [
          'React applications',
          'Dynamic styling needs',
          'Component libraries',
          'Theming requirements'
        ],
        pros: [
          'Component-scoped styles',
          'Dynamic styling with props',
          'Automatic vendor prefixing',
          'Great TypeScript support'
        ],
        cons: [
          'Runtime overhead',
          'Larger bundle size',
          'Learning curve',
          'SSR complexity'
        ],
        tags: ['css-in-js', 'react', 'dynamic']
      },
      {
        value: 'SASS/SCSS',
        label: 'SASS/SCSS',
        description: 'CSS preprocessor with variables, nesting, mixins, and other powerful features.',
        useCases: [
          'Large stylesheets',
          'Projects requiring CSS preprocessing',
          'Teams familiar with SASS',
          'Complex styling logic'
        ],
        pros: [
          'Powerful features',
          'Mature and stable',
          'Large community',
          'Good tooling'
        ],
        cons: [
          'Compilation required',
          'Can lead to complex stylesheets',
          'Not as modern as newer solutions'
        ],
        tags: ['preprocessor', 'mature', 'powerful']
      }
    ]
  },

  'backend-runtime': {
    title: 'Backend Runtime',
    description: 'Select the runtime environment for your backend application.',
    options: [
      {
        value: 'Node.js',
        label: 'Node.js',
        description: 'JavaScript runtime built on Chrome\'s V8 engine, enabling server-side JavaScript.',
        useCases: [
          'Real-time applications',
          'API servers',
          'Microservices',
          'Full-stack JavaScript projects'
        ],
        pros: [
          'Same language as frontend',
          'Large ecosystem (npm)',
          'Great for I/O-intensive tasks',
          'Active community'
        ],
        cons: [
          'Single-threaded limitations',
          'Not ideal for CPU-intensive tasks',
          'Callback complexity'
        ],
        relatedChoices: [
          {
            questionId: 'backend-framework',
            suggestedValue: 'Express',
            reason: 'Express is the most popular Node.js framework',
            confidence: 0.85
          },
          {
            questionId: 'backend-framework',
            suggestedValue: 'NestJS',
            reason: 'NestJS provides a structured, TypeScript-first approach for Node.js',
            confidence: 0.8
          }
        ],
        tags: ['popular', 'javascript', 'async']
      },
      {
        value: 'Python',
        label: 'Python',
        description: 'High-level programming language known for readability and extensive libraries.',
        useCases: [
          'Data-intensive applications',
          'Machine learning integration',
          'Rapid development',
          'Scientific computing'
        ],
        pros: [
          'Easy to learn and read',
          'Extensive libraries',
          'Great for data science',
          'Strong community'
        ],
        cons: [
          'Slower than compiled languages',
          'GIL limitations for threading',
          'Less suitable for mobile'
        ],
        relatedChoices: [
          {
            questionId: 'backend-framework',
            suggestedValue: 'FastAPI',
            reason: 'FastAPI is modern, fast, and has excellent async support',
            confidence: 0.9
          },
          {
            questionId: 'backend-framework',
            suggestedValue: 'Django',
            reason: 'Django is a comprehensive framework with batteries included',
            confidence: 0.85
          }
        ],
        tags: ['beginner-friendly', 'data-science', 'versatile']
      },
      {
        value: 'Go',
        label: 'Go',
        description: 'Statically typed, compiled language designed for simplicity and high performance.',
        useCases: [
          'High-performance APIs',
          'Microservices',
          'Cloud-native applications',
          'System programming'
        ],
        pros: [
          'Excellent performance',
          'Built-in concurrency',
          'Fast compilation',
          'Simple deployment'
        ],
        cons: [
          'Less expressive than other languages',
          'Smaller ecosystem',
          'Verbose error handling'
        ],
        tags: ['performant', 'concurrent', 'compiled']
      }
    ]
  },

  'database-type': {
    title: 'Database Type',
    description: 'Choose the primary database for storing your application data.',
    options: [
      {
        value: 'PostgreSQL',
        label: 'PostgreSQL',
        description: 'Advanced open-source relational database with strong ACID compliance and rich features.',
        useCases: [
          'Complex queries and relationships',
          'Data integrity requirements',
          'ACID compliance needs',
          'Enterprise applications'
        ],
        pros: [
          'ACID compliant',
          'Rich feature set',
          'Excellent performance',
          'Strong community'
        ],
        cons: [
          'More complex setup',
          'Steeper learning curve',
          'Requires schema design'
        ],
        relatedChoices: [
          {
            questionId: 'orm',
            suggestedValue: 'Prisma',
            reason: 'Prisma works excellently with PostgreSQL and provides type-safe queries',
            confidence: 0.9
          },
          {
            questionId: 'orm',
            suggestedValue: 'TypeORM',
            reason: 'TypeORM is a mature ORM with great PostgreSQL support',
            confidence: 0.8
          }
        ],
        tags: ['relational', 'enterprise', 'acid']
      },
      {
        value: 'MongoDB',
        label: 'MongoDB',
        description: 'Popular NoSQL document database with flexible schema and horizontal scaling.',
        useCases: [
          'Flexible data models',
          'Rapid prototyping',
          'Real-time applications',
          'Content management systems'
        ],
        pros: [
          'Flexible schema',
          'Easy to scale horizontally',
          'Good for unstructured data',
          'Fast development'
        ],
        cons: [
          'No ACID transactions (older versions)',
          'Can lead to data duplication',
          'Requires careful schema design'
        ],
        relatedChoices: [
          {
            questionId: 'orm',
            suggestedValue: 'Mongoose',
            reason: 'Mongoose is the standard ODM for MongoDB with schema validation',
            confidence: 0.95
          }
        ],
        tags: ['nosql', 'flexible', 'scalable']
      },
      {
        value: 'MySQL',
        label: 'MySQL',
        description: 'Popular open-source relational database known for reliability and ease of use.',
        useCases: [
          'Web applications',
          'E-commerce platforms',
          'Content management',
          'Traditional applications'
        ],
        pros: [
          'Mature and stable',
          'Wide hosting support',
          'Good performance',
          'Large community'
        ],
        cons: [
          'Less features than PostgreSQL',
          'Licensing considerations',
          'Limited JSON support'
        ],
        relatedChoices: [
          {
            questionId: 'orm',
            suggestedValue: 'Prisma',
            reason: 'Prisma provides excellent MySQL support with type safety',
            confidence: 0.85
          }
        ],
        tags: ['relational', 'popular', 'mature']
      }
    ]
  },

  'hosting': {
    title: 'Hosting Platform',
    description: 'Select where you plan to deploy and host your application.',
    options: [
      {
        value: 'Vercel',
        label: 'Vercel',
        description: 'Platform optimized for frontend frameworks with automatic deployments and edge functions.',
        useCases: [
          'Next.js applications',
          'Static sites',
          'Jamstack applications',
          'Frontend-focused projects'
        ],
        pros: [
          'Excellent DX',
          'Automatic deployments',
          'Great performance',
          'Free tier available'
        ],
        cons: [
          'Limited backend capabilities',
          'Vendor lock-in',
          'Can be expensive at scale'
        ],
        tags: ['frontend', 'jamstack', 'easy']
      },
      {
        value: 'AWS',
        label: 'AWS (Amazon Web Services)',
        description: 'Comprehensive cloud platform with extensive services for any application need.',
        useCases: [
          'Enterprise applications',
          'Scalable systems',
          'Complex infrastructure',
          'Multi-service architectures'
        ],
        pros: [
          'Comprehensive services',
          'Highly scalable',
          'Global infrastructure',
          'Mature ecosystem'
        ],
        cons: [
          'Complex pricing',
          'Steep learning curve',
          'Can be expensive',
          'Overwhelming options'
        ],
        tags: ['enterprise', 'scalable', 'comprehensive']
      },
      {
        value: 'Netlify',
        label: 'Netlify',
        description: 'Platform for deploying static sites and serverless functions with continuous deployment.',
        useCases: [
          'Static websites',
          'Jamstack applications',
          'Frontend projects',
          'Serverless functions'
        ],
        pros: [
          'Easy to use',
          'Great CI/CD',
          'Good free tier',
          'Excellent documentation'
        ],
        cons: [
          'Limited backend support',
          'Build time limitations',
          'Less control than AWS'
        ],
        tags: ['static', 'jamstack', 'beginner-friendly']
      }
    ]
  },

  'team-size': {
    title: 'Team Size',
    description: 'Indicate the size of your development team to tailor documentation complexity.',
    options: [
      {
        value: 'solo',
        label: 'Solo developer',
        description: 'Working alone on the project.',
        useCases: [
          'Personal projects',
          'Side projects',
          'Freelance work',
          'Learning projects'
        ],
        pros: [
          'Full control',
          'Fast decisions',
          'No coordination overhead'
        ],
        cons: [
          'Limited bandwidth',
          'Single point of failure',
          'Harder to maintain'
        ],
        tags: ['individual', 'flexible']
      },
      {
        value: '2-5',
        label: 'Small team (2-5)',
        description: 'A small, agile team working together.',
        useCases: [
          'Startups',
          'Small products',
          'Agile projects',
          'MVP development'
        ],
        pros: [
          'Good communication',
          'Flexible processes',
          'Quick iterations'
        ],
        cons: [
          'Limited specialization',
          'Resource constraints',
          'Scaling challenges'
        ],
        tags: ['startup', 'agile']
      },
      {
        value: '6-10',
        label: 'Medium team (6-10)',
        description: 'A medium-sized team with some specialization.',
        useCases: [
          'Growing products',
          'Established startups',
          'Multiple features in parallel',
          'Specialized roles'
        ],
        pros: [
          'Role specialization',
          'Better coverage',
          'More expertise'
        ],
        cons: [
          'Coordination overhead',
          'Process requirements',
          'Communication challenges'
        ],
        tags: ['growing', 'specialized']
      },
      {
        value: '10+',
        label: 'Large team (10+)',
        description: 'A large team requiring formal processes and structure.',
        useCases: [
          'Enterprise projects',
          'Complex systems',
          'Multiple teams',
          'Large-scale applications'
        ],
        pros: [
          'High capacity',
          'Deep specialization',
          'Redundancy'
        ],
        cons: [
          'Complex coordination',
          'Formal processes needed',
          'Communication overhead'
        ],
        tags: ['enterprise', 'formal']
      }
    ]
  },

  'compliance': {
    title: 'Compliance Requirements',
    description: 'Select any regulatory compliance requirements your application must meet.',
    options: [
      {
        value: 'none',
        label: 'None',
        description: 'No specific compliance requirements.',
        useCases: [
          'Internal tools',
          'Non-sensitive data',
          'Personal projects',
          'General applications'
        ],
        tags: ['standard']
      },
      {
        value: 'gdpr',
        label: 'GDPR (EU data protection)',
        description: 'General Data Protection Regulation for handling EU citizen data.',
        useCases: [
          'EU users',
          'Personal data handling',
          'International applications',
          'Privacy-focused apps'
        ],
        pros: [
          'User trust',
          'Legal compliance',
          'Better data practices'
        ],
        cons: [
          'Implementation complexity',
          'Ongoing maintenance',
          'Legal requirements'
        ],
        tags: ['privacy', 'eu', 'legal']
      },
      {
        value: 'hipaa',
        label: 'HIPAA (Healthcare)',
        description: 'Health Insurance Portability and Accountability Act for healthcare data.',
        useCases: [
          'Healthcare applications',
          'Medical records',
          'Health data processing',
          'Telemedicine platforms'
        ],
        pros: [
          'Healthcare market access',
          'Patient trust',
          'Legal compliance'
        ],
        cons: [
          'Strict requirements',
          'High implementation cost',
          'Regular audits needed'
        ],
        tags: ['healthcare', 'security', 'legal']
      },
      {
        value: 'soc2',
        label: 'SOC2 (Security controls)',
        description: 'Service Organization Control 2 for security, availability, and confidentiality.',
        useCases: [
          'B2B SaaS',
          'Enterprise customers',
          'Security-critical applications',
          'Data processing services'
        ],
        pros: [
          'Enterprise trust',
          'Competitive advantage',
          'Better security practices'
        ],
        cons: [
          'Expensive certification',
          'Ongoing compliance',
          'Complex requirements'
        ],
        tags: ['enterprise', 'security', 'b2b']
      }
    ],
    controls: MULTI_SELECT_CONTROLS
  }
};
