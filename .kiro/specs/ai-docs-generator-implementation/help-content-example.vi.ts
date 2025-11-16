/**
 * Help Content Database (Tiếng Việt)
 *
 * File này chứa thông tin hướng dẫn chi tiết cho tất cả câu hỏi setup.
 * Mỗi câu hỏi có mô tả, các option với use case, ưu/nhược điểm, và gợi ý liên quan.
 *
 * LƯU Ý: Giữ nguyên các technical terms bằng tiếng Anh
 */

import { QuestionHelp, OptionHelp, ControlGuide } from './types';

// Hướng dẫn controls cho câu hỏi multi-select
const MULTI_SELECT_CONTROLS: ControlGuide = {
  select: "Nhấn <space> để chọn/bỏ chọn",
  toggleAll: "Nhấn <a> để toggle tất cả",
  invert: "Nhấn <i> để đảo ngược lựa chọn",
  proceed: "Nhấn <enter> để tiếp tục"
};

// ==================== CÂU HỎI VỀ THÔNG TIN DỰ ÁN ====================

const PROJECT_TYPE_HELP: QuestionHelp = {
  title: "Loại dự án",
  description: "Chọn kiến trúc cho dự án của bạn. Điều này quyết định những file documentation nào sẽ được tạo ra.",
  options: [
    {
      value: "fullstack",
      label: "Full-stack (Frontend + Backend)",
      description: "Ứng dụng web hoàn chỉnh với cả phần giao diện người dùng và server",
      useCases: [
        "Ứng dụng web có giao diện người dùng và API backend",
        "Sản phẩm SaaS với database và business logic",
        "Nền tảng thương mại điện tử với admin panel"
      ],
      pros: [
        "Documentation đầy đủ cho cả frontend và backend",
        "Context thống nhất cho toàn bộ codebase",
        "Nhìn thấy toàn bộ kiến trúc hệ thống"
      ],
      cons: [
        "Setup phức tạp hơn",
        "Cấu trúc documentation lớn hơn"
      ],
      relatedChoices: [
        {
          questionId: "frontend-framework",
          suggestedValue: "Next.js",
          reason: "Next.js cung cấp khả năng full-stack tuyệt vời với API routes",
          confidence: 0.8
        }
      ],
      tags: ["popular", "comprehensive"]
    },
    {
      value: "frontend-only",
      label: "Frontend-only",
      description: "Ứng dụng client-side không có backend (có thể dùng external API)",
      useCases: [
        "Single Page Application (SPA)",
        "Static website với nội dung động",
        "Frontend sử dụng third-party API"
      ],
      pros: [
        "Deploy đơn giản hơn",
        "Documentation tập trung vào frontend",
        "Setup nhanh hơn"
      ],
      cons: [
        "Không có backend architecture docs",
        "Hạn chế documentation cho server-side logic"
      ],
      relatedChoices: [
        {
          questionId: "frontend-framework",
          suggestedValue: "React",
          reason: "React rất phù hợp cho ứng dụng frontend-only",
          confidence: 0.7
        }
      ],
      tags: ["beginner-friendly", "simple"]
    },
    {
      value: "backend-only",
      label: "Backend-only",
      description: "API server hoặc backend service không có giao diện người dùng",
      useCases: [
        "RESTful API service",
        "Microservice",
        "Backend cho mobile app",
        "GraphQL server"
      ],
      pros: [
        "Documentation tập trung vào API",
        "Nhấn mạnh database và architecture",
        "Chi tiết về service layer"
      ],
      cons: [
        "Không có UI documentation",
        "Loại trừ các frontend pattern"
      ],
      relatedChoices: [
        {
          questionId: "backend-framework",
          suggestedValue: "Express",
          reason: "Express là lựa chọn phổ biến cho Node.js API server",
          confidence: 0.75
        }
      ],
      tags: ["api-focused", "microservices"]
    }
  ]
};

// ==================== CÂU HỎI VỀ DATABASE ====================

const DATABASE_HELP: QuestionHelp = {
  title: "Database chính",
  description: "Chọn hệ quản trị cơ sở dữ liệu chính để lưu trữ dữ liệu ứng dụng. Điều này ảnh hưởng đến gợi ý ORM và architecture documentation.",
  options: [
    {
      value: "postgresql",
      label: "PostgreSQL",
      description: "Relational database mã nguồn mở mạnh mẽ với tính năng nâng cao và ACID compliance",
      useCases: [
        "Ứng dụng cần query và transaction phức tạp",
        "Dữ liệu có relationship và cấu trúc rõ ràng",
        "Ứng dụng doanh nghiệp cần độ tin cậy cao",
        "Hệ thống phân tích và báo cáo"
      ],
      pros: [
        "ACID compliant với data integrity mạnh mẽ",
        "Khả năng query nâng cao (JSON, full-text search)",
        "Performance tuyệt vời cho query phức tạp",
        "Ecosystem và cộng đồng lớn"
      ],
      cons: [
        "Learning curve cao hơn MySQL",
        "Scale ngang cần nhiều công sức hơn",
        "Tốn tài nguyên cho use case đơn giản"
      ],
      relatedChoices: [
        {
          questionId: "orm",
          suggestedValue: "Prisma",
          reason: "Prisma hỗ trợ TypeScript tuyệt vời và hoạt động rất tốt với PostgreSQL",
          confidence: 0.9
        },
        {
          questionId: "orm",
          suggestedValue: "Drizzle",
          reason: "Drizzle là ORM nhẹ, type-safe hoàn hảo cho PostgreSQL",
          confidence: 0.8
        }
      ],
      tags: ["popular", "enterprise", "relational"]
    },
    {
      value: "mongodb",
      label: "MongoDB",
      description: "NoSQL document database với schema linh hoạt, tuyệt vời cho rapid development",
      useCases: [
        "Rapid prototyping với schema thay đổi liên tục",
        "Ứng dụng có dữ liệu không cấu trúc hoặc biến đổi",
        "Real-time application",
        "Content management system"
      ],
      pros: [
        "Schema linh hoạt cho phép iterate dễ dàng",
        "Horizontal scaling tích hợp sẵn",
        "Development nhanh với JSON-like document",
        "Performance tốt cho query đơn giản"
      ],
      cons: [
        "Hỗ trợ transaction hạn chế (cải thiện từ v4+)",
        "Khó model các relationship phức tạp",
        "Có thể dẫn đến data duplication",
        "Eventual consistency model"
      ],
      relatedChoices: [
        {
          questionId: "orm",
          suggestedValue: "Mongoose",
          reason: "Mongoose là ODM chuẩn cho MongoDB với schema validation",
          confidence: 0.95
        }
      ],
      tags: ["popular", "nosql", "flexible", "beginner-friendly"]
    },
    {
      value: "mysql",
      label: "MySQL / MariaDB",
      description: "Relational database mã nguồn mở phổ biến, được sử dụng rộng rãi và dễ học",
      useCases: [
        "Ứng dụng web với data model đơn giản",
        "Website và blog content-driven",
        "Nền tảng thương mại điện tử",
        "Ứng dụng cần hỗ trợ hosting rộng rãi"
      ],
      pros: [
        "Dễ học và sử dụng",
        "Performance tuyệt vời cho read-heavy workload",
        "Hỗ trợ hosting rộng rãi",
        "Ecosystem trưởng thành"
      ],
      cons: [
        "Ít tính năng nâng cao hơn PostgreSQL",
        "Hỗ trợ JSON kém linh hoạt hơn",
        "Một số hạn chế trong query phức tạp"
      ],
      relatedChoices: [
        {
          questionId: "orm",
          suggestedValue: "Prisma",
          reason: "Prisma hỗ trợ MySQL với TypeScript integration tốt",
          confidence: 0.85
        }
      ],
      tags: ["popular", "beginner-friendly", "relational"]
    },
    {
      value: "sqlite",
      label: "SQLite",
      description: "Database nhẹ không cần server, hoàn hảo cho prototyping và ứng dụng nhỏ",
      useCases: [
        "Prototype và MVP",
        "Môi trường development và testing",
        "Ứng dụng nhỏ với ít user",
        "Embedded application"
      ],
      pros: [
        "Không cần cấu hình",
        "Rất nhẹ",
        "Hoàn hảo cho development",
        "Không cần process server riêng"
      ],
      cons: [
        "Không phù hợp production ở quy mô lớn",
        "Hỗ trợ concurrent write hạn chế",
        "Không có built-in user management"
      ],
      relatedChoices: [
        {
          questionId: "orm",
          suggestedValue: "Prisma",
          reason: "Prisma hoạt động tốt với SQLite cho development",
          confidence: 0.8
        }
      ],
      tags: ["lightweight", "development", "embedded"]
    }
  ]
};

// ==================== CÂU HỎI VỀ ORM/ODM ====================

const ORM_HELP: QuestionHelp = {
  title: "ORM/ODM (Không bắt buộc)",
  description: "Object-Relational Mapper (cho SQL) hoặc Object-Document Mapper (cho NoSQL) cung cấp API cấp cao cho thao tác database. Bạn có thể bỏ qua nếu muốn dùng raw query.",
  options: [
    {
      value: "prisma",
      label: "Prisma",
      description: "ORM hiện đại với hỗ trợ TypeScript tuyệt vời, query type-safe và DX tốt",
      useCases: [
        "Dự án TypeScript cần type safety",
        "SQL database (PostgreSQL, MySQL, SQLite)",
        "Team muốn auto-generated type",
        "Dự án cần migration"
      ],
      pros: [
        "Hỗ trợ TypeScript tuyệt vời với auto-completion",
        "Database query type-safe",
        "Developer experience tốt",
        "Migration system tích hợp sẵn",
        "Prisma Studio để visualize data"
      ],
      cons: [
        "Hỗ trợ MongoDB hạn chế",
        "Query flexibility kém hơn raw SQL",
        "Cần thêm build step"
      ],
      relatedChoices: [],
      tags: ["popular", "typescript", "type-safe", "modern"]
    },
    {
      value: "mongoose",
      label: "Mongoose",
      description: "ODM chuẩn cho MongoDB, cung cấp schema validation và modeling",
      useCases: [
        "Dự án MongoDB",
        "Ứng dụng cần schema validation trên NoSQL",
        "Dự án với data relationship phức tạp trong MongoDB"
      ],
      pros: [
        "Industry standard cho MongoDB",
        "Schema validation",
        "Hỗ trợ middleware và hook",
        "Population cho relationship",
        "Cộng đồng lớn"
      ],
      cons: [
        "Chỉ hoạt động với MongoDB",
        "Có thể verbose cho operation đơn giản",
        "Performance overhead so với raw MongoDB"
      ],
      relatedChoices: [],
      tags: ["mongodb", "popular", "nosql"]
    },
    {
      value: "drizzle",
      label: "Drizzle ORM",
      description: "TypeScript ORM nhẹ với overhead tối thiểu và type safety tối đa",
      useCases: [
        "Ứng dụng cần performance cao",
        "Dự án TypeScript muốn ORM layer mỏng",
        "SQL database với query phức tạp"
      ],
      pros: [
        "Nhẹ và nhanh",
        "Hỗ trợ TypeScript xuất sắc",
        "Cú pháp giống SQL",
        "Abstraction tối thiểu"
      ],
      cons: [
        "Mới hơn, ecosystem nhỏ hơn",
        "Ít documentation hơn Prisma",
        "Ít built-in feature hơn"
      ],
      relatedChoices: [],
      tags: ["typescript", "lightweight", "modern", "performance"]
    },
    {
      value: "typeorm",
      label: "TypeORM",
      description: "ORM trưởng thành hỗ trợ nhiều database với decorator-based model",
      useCases: [
        "Cần hỗ trợ nhiều loại database",
        "Ứng dụng doanh nghiệp",
        "Dự án sử dụng decorator/annotation"
      ],
      pros: [
        "Hỗ trợ nhiều database",
        "Trưởng thành và battle-tested",
        "Active record và data mapper pattern",
        "Decorator cho model definition sạch đẹp"
      ],
      cons: [
        "Nặng hơn các alternative hiện đại",
        "Hỗ trợ TypeScript không tốt bằng Prisma",
        "Cấu hình phức tạp"
      ],
      relatedChoices: [],
      tags: ["mature", "enterprise", "multi-database"]
    },
    {
      value: "none",
      label: "Không dùng (Raw query)",
      description: "Sử dụng database driver trực tiếp không qua ORM abstraction",
      useCases: [
        "Cần performance tối đa",
        "Query tùy chỉnh phức tạp",
        "Dự án nhỏ với data access đơn giản",
        "Khi bạn thích SQL/NoSQL trực tiếp"
      ],
      pros: [
        "Flexibility và control tối đa",
        "Performance tốt nhất",
        "Không có abstraction overhead",
        "Sử dụng SQL/query language trực tiếp"
      ],
      cons: [
        "Nhiều boilerplate code hơn",
        "Không có type safety cho query",
        "Quản lý migration thủ công",
        "Dễ bị SQL injection nếu không cẩn thận"
      ],
      relatedChoices: [],
      tags: ["performance", "flexibility", "advanced"]
    }
  ]
};

// ==================== CÂU HỎI VỀ HOSTING ====================

const HOSTING_HELP: QuestionHelp = {
  title: "Hosting Platform",
  description: "Chọn nơi bạn sẽ deploy và host ứng dụng. Điều này ảnh hưởng đến infrastructure documentation.",
  options: [
    {
      value: "vercel",
      label: "Vercel",
      description: "Platform serverless được tối ưu cho Next.js và frontend framework với global CDN",
      useCases: [
        "Ứng dụng Next.js (được xây dựng bởi team Vercel)",
        "Frontend application và JAMstack site",
        "Dự án cần automatic preview deployment",
        "Serverless function"
      ],
      pros: [
        "Zero configuration cho Next.js",
        "CI/CD tự động từ Git",
        "Global CDN và edge network",
        "Developer experience tuyệt vời",
        "Có free tier"
      ],
      cons: [
        "Có thể đắt khi scale lớn",
        "Vendor lock-in cho một số feature",
        "Khả năng backend hạn chế (chỉ serverless function)"
      ],
      relatedChoices: [],
      tags: ["popular", "serverless", "nextjs", "beginner-friendly"]
    },
    {
      value: "netlify",
      label: "Netlify",
      description: "Platform cho modern web project với built-in CI/CD và serverless function",
      useCases: [
        "Static site và JAMstack application",
        "React, Vue, Angular application",
        "Site có nhu cầu serverless backend"
      ],
      pros: [
        "Tuyệt vời cho static site",
        "Built-in form và identity",
        "HTTPS tự động",
        "Split testing tích hợp sẵn",
        "Free tier hào phóng"
      ],
      cons: [
        "Ít tối ưu cho Next.js hơn Vercel",
        "Build time giới hạn ở free tier"
      ],
      relatedChoices: [],
      tags: ["popular", "jamstack", "static-sites"]
    },
    {
      value: "aws",
      label: "AWS (Amazon Web Services)",
      description: "Cloud platform toàn diện với full infrastructure control và khả năng scale",
      useCases: [
        "Ứng dụng doanh nghiệp",
        "Kiến trúc phức tạp cần nhiều service",
        "Ứng dụng cần compliance cụ thể",
        "Yêu cầu scalability cao"
      ],
      pros: [
        "Control hoàn toàn infrastructure",
        "Ecosystem service khổng lồ",
        "Scalability xuất sắc",
        "Security và compliance option mạnh mẽ"
      ],
      cons: [
        "Setup và learning curve phức tạp",
        "Có thể đắt",
        "Cần chuyên môn DevOps",
        "Configuration overhead"
      ],
      relatedChoices: [],
      tags: ["enterprise", "scalable", "complex", "comprehensive"]
    },
    {
      value: "heroku",
      label: "Heroku",
      description: "Platform-as-a-Service (PaaS) với deployment đơn giản và managed infrastructure",
      useCases: [
        "Rapid prototyping và MVP",
        "Ứng dụng nhỏ đến trung bình",
        "Team muốn managed infrastructure",
        "Dự án sử dụng buildpack"
      ],
      pros: [
        "Rất dễ deploy (git push)",
        "Database option được quản lý",
        "Add-on ecosystem",
        "Tốt cho prototyping"
      ],
      cons: [
        "Có thể đắt cho production",
        "Free tier sleep sau khi inactive",
        "Ít control hơn AWS",
        "Performance limitation"
      ],
      relatedChoices: [],
      tags: ["beginner-friendly", "paas", "prototyping"]
    }
  ]
};

// ==================== CÂU HỎI VỀ COMPLIANCE ====================

const COMPLIANCE_HELP: QuestionHelp = {
  title: "Yêu cầu Compliance",
  description: "Chọn các yêu cầu tuân thủ pháp lý hoặc quy định mà dự án của bạn phải đáp ứng. Điều này ảnh hưởng đến security documentation và best practice.",
  controls: MULTI_SELECT_CONTROLS,
  options: [
    {
      value: "none",
      label: "Không có",
      description: "Không có yêu cầu compliance cụ thể ngoài security practice chuẩn",
      useCases: [
        "Internal tool và prototype",
        "Dự án cá nhân",
        "Ứng dụng không có sensitive data",
        "MVP giai đoạn đầu"
      ],
      pros: [
        "Development process đơn giản hơn",
        "Ít yêu cầu documentation hơn",
        "Iterate nhanh hơn"
      ],
      cons: [
        "Có thể cần update nếu requirement thay đổi sau này"
      ],
      relatedChoices: [],
      tags: ["simple", "flexible"]
    },
    {
      value: "gdpr",
      label: "GDPR (EU Data Protection)",
      description: "Quy định bảo vệ dữ liệu và quyền riêng tư của Liên minh Châu Âu",
      useCases: [
        "Ứng dụng phục vụ user ở EU",
        "Bất kỳ service nào thu thập personal data từ cư dân EU",
        "Sản phẩm SaaS toàn cầu"
      ],
      pros: [
        "Xây dựng lòng tin với user",
        "Privacy practice tốt",
        "Bắt buộc cho thị trường EU"
      ],
      cons: [
        "Cần documentation về data handling",
        "Phải implement cookie consent",
        "Cần workflow data deletion",
        "Phạt nặng nếu không tuân thủ"
      ],
      relatedChoices: [
        {
          questionId: "security-requirements",
          suggestedValue: "high",
          reason: "GDPR compliance thường yêu cầu security standard cao",
          confidence: 0.8
        }
      ],
      tags: ["privacy", "europe", "required-for-eu"]
    },
    {
      value: "hipaa",
      label: "HIPAA (Healthcare)",
      description: "Quy định về privacy và security cho dữ liệu healthcare ở Mỹ",
      useCases: [
        "Ứng dụng healthcare",
        "Hệ thống hồ sơ y tế",
        "Nền tảng bảo hiểm y tế",
        "Ứng dụng telemedicine"
      ],
      pros: [
        "Cho phép tham gia thị trường healthcare",
        "Security standard mạnh mẽ"
      ],
      cons: [
        "Yêu cầu rất strict",
        "Cần extensive audit logging",
        "Yêu cầu encryption",
        "Quy trình compliance đắt đỏ",
        "Phạt nặng khi vi phạm"
      ],
      relatedChoices: [
        {
          questionId: "security-requirements",
          suggestedValue: "high",
          reason: "HIPAA yêu cầu security standard cao nhất",
          confidence: 0.95
        }
      ],
      tags: ["healthcare", "strict", "us-regulation"]
    },
    {
      value: "soc2",
      label: "SOC 2 (Security Control)",
      description: "Security compliance framework cho tổ chức dịch vụ",
      useCases: [
        "B2B SaaS platform",
        "Enterprise software product",
        "Cloud service provider",
        "Ứng dụng xử lý customer data"
      ],
      pros: [
        "Tăng lòng tin từ enterprise customer",
        "Chứng minh security maturity",
        "Lợi thế cạnh tranh trong B2B"
      ],
      cons: [
        "Quy trình audit đắt đỏ",
        "Cần comprehensive documentation",
        "Ongoing compliance monitoring",
        "Cần audit hàng năm"
      ],
      relatedChoices: [
        {
          questionId: "monitoring",
          suggestedValue: "comprehensive",
          reason: "SOC 2 yêu cầu comprehensive monitoring và logging",
          confidence: 0.9
        }
      ],
      tags: ["enterprise", "b2b", "security"]
    }
  ]
};

// ==================== EXPORT TẤT CẢ HELP CONTENT ====================

export const QUESTION_HELP_VI: Record<string, QuestionHelp> = {
  'project-type': PROJECT_TYPE_HELP,
  'database': DATABASE_HELP,
  'orm': ORM_HELP,
  'hosting': HOSTING_HELP,
  'compliance': COMPLIANCE_HELP,

  // Thêm các câu hỏi khác ở đây theo cùng pattern...
  // 'frontend-framework': FRONTEND_FRAMEWORK_HELP,
  // 'state-management': STATE_MANAGEMENT_HELP,
  // 'authentication': AUTHENTICATION_HELP,
  // etc.
};
