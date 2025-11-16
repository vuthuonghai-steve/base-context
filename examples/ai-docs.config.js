/**
 * AI Documentation Generator Configuration (JavaScript)
 * 
 * This format supports:
 * - Dynamic configuration
 * - Environment variable access
 * - Hooks for custom logic
 */

module.exports = {
  name: process.env.PROJECT_NAME || 'my-fullstack-app',
  type: 'fullstack',
  language: process.env.DOCS_LANGUAGE || 'vi',
  
  techStack: {
    frontend: {
      framework: 'React',
      version: '18.x',
      language: 'TypeScript',
      stateManagement: 'Redux Toolkit',
      styling: 'Tailwind CSS',
      uiComponents: 'shadcn/ui'
    },
    backend: {
      runtime: 'Node.js',
      version: '20.x',
      framework: 'Express',
      language: 'TypeScript',
      database: 'PostgreSQL',
      orm: 'Prisma',
      authentication: 'JWT',
      apiType: 'REST'
    },
    database: {
      type: 'PostgreSQL',
      version: '15.x',
      orm: 'Prisma'
    },
    infrastructure: {
      hosting: 'AWS',
      cicd: 'GitHub Actions',
      monitoring: 'CloudWatch',
      logging: 'Winston'
    }
  },
  
  teamContext: {
    size: '2-5',
    experienceLevel: 'mixed',
    developmentPace: 'production-grade'
  },
  
  constraints: {
    security: 'high',
    performance: 'high-traffic',
    compliance: ['GDPR']
  },
  
  // Optional: Custom templates directory
  // templatesPath: './custom-templates',
  
  // Optional: Hooks for custom logic
  hooks: {
    /**
     * Called before documentation generation
     * Can modify configuration dynamically
     */
    beforeGenerate: async (config) => {
      console.log('🔧 Running beforeGenerate hook...');
      console.log(`   Generating docs for: ${config.name}`);
      
      // Example: Add timestamp to project name
      // config.name = `${config.name}-${Date.now()}`;
      
      return config;
    },
    
    /**
     * Called after documentation generation
     * Can perform post-processing tasks
     */
    afterGenerate: async (config, result) => {
      console.log('🎉 Running afterGenerate hook...');
      console.log(`   Generated ${result.summary.filesGenerated} files`);
      
      // Example: Send notification, update database, etc.
      // await sendNotification(`Documentation generated for ${config.name}`);
    }
  }
};
