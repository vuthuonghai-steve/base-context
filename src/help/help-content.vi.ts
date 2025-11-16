/**
 * Vietnamese Help Content Database
 * Nội dung trợ giúp tiếng Việt cho tất cả câu hỏi thiết lập
 */

import { QuestionHelp, ControlGuide } from '../types';

// Hướng dẫn điều khiển cho câu hỏi multi-select
const MULTI_SELECT_CONTROLS: ControlGuide = {
  select: 'Nhấn <space> để chọn/bỏ chọn',
  toggleAll: 'Nhấn <a> để chọn/bỏ chọn tất cả',
  invert: 'Nhấn <i> để đảo ngược lựa chọn',
  proceed: 'Nhấn <enter> để tiếp tục'
};

export const HELP_CONTENT_VI: Record<string, QuestionHelp> = {
  'project-name': {
    title: 'Tên Dự Án',
    description: 'Nhập tên duy nhất cho dự án của bạn. Tên này sẽ được sử dụng trong tài liệu và đường dẫn file.',
    options: [],
    examples: ['my-awesome-app', 'ecommerce-platform', 'task-manager']
  },

  'project-type': {
    title: 'Loại Dự Án',
    description: 'Chọn loại dự án bạn đang xây dựng. Điều này quyết định cấu trúc tài liệu và các file liên quan.',
    options: [
      {
        value: 'fullstack',
        label: 'Full-stack (Frontend + Backend)',
        description: 'Ứng dụng hoàn chỉnh với cả giao diện người dùng và logic phía server.',
        useCases: [
          'Ứng dụng web có database',
          'Nền tảng thương mại điện tử',
          'Ứng dụng mạng xã hội',
          'Sản phẩm SaaS'
        ],
        pros: [
          'Kiểm soát hoàn toàn toàn bộ stack',
          'Codebase và deployment thống nhất',
          'Tích hợp tốt hơn giữa frontend và backend'
        ],
        cons: [
          'Phức tạp hơn để phát triển và bảo trì',
          'Yêu cầu kỹ năng rộng hơn',
          'Thời gian phát triển lâu hơn'
        ],
        tags: ['popular', 'comprehensive']
      },
      {
        value: 'frontend-only',
        label: 'Frontend only',
        description: 'Ứng dụng phía client có thể sử dụng API bên ngoài nhưng không có code backend.',
        useCases: [
          'Website tĩnh',
          'Single-page applications (SPAs)',
          'Progressive web apps (PWAs)',
          'Ứng dụng sử dụng API bên thứ ba'
        ],
        pros: [
          'Deployment đơn giản hơn (static hosting)',
          'Phát triển nhanh hơn cho ứng dụng tập trung vào UI',
          'Chi phí hosting thấp hơn'
        ],
        cons: [
          'Logic phía server hạn chế',
          'Phụ thuộc vào API bên ngoài',
          'Hạn chế về bảo mật'
        ],
        relatedChoices: [
          {
            questionId: 'hosting',
            suggestedValue: 'Vercel',
            reason: 'Vercel cung cấp hosting tuyệt vời cho static site với automatic deployment',
            confidence: 0.85
          },
          {
            questionId: 'hosting',
            suggestedValue: 'Netlify',
            reason: 'Netlify cung cấp static hosting tốt với tích hợp CI/CD',
            confidence: 0.85
          }
        ],
        tags: ['beginner-friendly', 'fast-deployment']
      },
      {
        value: 'backend-only',
        label: 'Backend only',
        description: 'Ứng dụng phía server cung cấp API, business logic và quản lý dữ liệu.',
        useCases: [
          'REST APIs',
          'GraphQL servers',
          'Microservices',
          'Dịch vụ xử lý dữ liệu'
        ],
        pros: [
          'Tập trung vào business logic và dữ liệu',
          'Có thể phục vụ nhiều frontend',
          'Dễ dàng scale độc lập'
        ],
        cons: [
          'Không có giao diện người dùng',
          'Yêu cầu phát triển frontend riêng',
          'Deployment phức tạp hơn'
        ],
        tags: ['api', 'microservices']
      },
      {
        value: 'mobile',
        label: 'Mobile application',
        description: 'Ứng dụng di động native hoặc cross-platform cho iOS và Android.',
        useCases: [
          'Ứng dụng iOS và Android',
          'Ứng dụng React Native',
          'Ứng dụng Flutter',
          'Ứng dụng di động hybrid'
        ],
        pros: [
          'Trải nghiệm mobile native',
          'Truy cập tính năng thiết bị',
          'Khả năng offline'
        ],
        cons: [
          'Cân nhắc đặc thù từng platform',
          'Deployment lên app store phức tạp',
          'Yêu cầu testing khác biệt'
        ],
        tags: ['mobile', 'cross-platform']
      },
      {
        value: 'desktop',
        label: 'Desktop application',
        description: 'Ứng dụng desktop cho Windows, macOS, hoặc Linux.',
        useCases: [
          'Ứng dụng Electron',
          'Ứng dụng desktop native',
          'Công cụ phát triển',
          'Phần mềm doanh nghiệp'
        ],
        pros: [
          'Truy cập đầy đủ hệ thống',
          'Khả năng offline-first',
          'Hiệu năng tốt hơn cho tác vụ nặng'
        ],
        cons: [
          'Build riêng cho từng platform',
          'Phân phối phức tạp',
          'Quản lý cập nhật'
        ],
        tags: ['desktop', 'enterprise']
      }
    ]
  },

  'language': {
    title: 'Ngôn Ngữ Tài Liệu',
    description: 'Chọn ngôn ngữ chính cho tài liệu được tạo. Các thuật ngữ kỹ thuật sẽ giữ nguyên tiếng Anh.',
    options: [
      {
        value: 'vi',
        label: 'Tiếng Việt (Vietnamese)',
        description: 'Tạo tất cả tài liệu bằng tiếng Việt với các thuật ngữ kỹ thuật bằng tiếng Anh.',
        useCases: [
          'Đội ngũ phát triển Việt Nam',
          'Dự án nội địa tại Việt Nam',
          'Đội ngũ ưu tiên tài liệu tiếng mẹ đẻ'
        ],
        pros: [
          'Hiểu rõ hơn cho người Việt',
          'Onboarding dễ dàng hơn cho developer nội địa',
          'Giao tiếp rõ ràng hơn'
        ],
        tags: ['vietnamese', 'localized']
      },
      {
        value: 'en',
        label: 'English',
        description: 'Tạo tất cả tài liệu bằng tiếng Anh.',
        useCases: [
          'Đội ngũ quốc tế',
          'Dự án open-source',
          'Công ty toàn cầu',
          'Đội ngũ nói tiếng Anh'
        ],
        pros: [
          'Ngôn ngữ phổ biến cho developers',
          'Tốt hơn cho hợp tác quốc tế',
          'Nhiều tài nguyên và ví dụ hơn'
        ],
        tags: ['english', 'international']
      }
    ]
  },

  'frontend-framework': {
    title: 'Frontend Framework',
    description: 'Chọn framework chính để xây dựng giao diện người dùng.',
    options: [
      {
        value: 'React',
        label: 'React',
        description: 'Thư viện JavaScript phổ biến để xây dựng giao diện với kiến trúc component-based.',
        useCases: [
          'Single-page applications',
          'UI tương tác phức tạp',
          'Ứng dụng quy mô lớn',
          'Dự án cần ecosystem phong phú'
        ],
        pros: [
          'Ecosystem và cộng đồng lớn',
          'Linh hoạt và không áp đặt',
          'Tooling và DevEx xuất sắc',
          'Thị trường việc làm tốt'
        ],
        cons: [
          'Cần thêm thư viện cho routing, state',
          'Cập nhật và thay đổi thường xuyên',
          'Đường cong học tập cho người mới'
        ],
        relatedChoices: [
          {
            questionId: 'state-management',
            suggestedValue: 'Redux',
            reason: 'Redux là giải pháp quản lý state phổ biến nhất cho React',
            confidence: 0.7
          },
          {
            questionId: 'state-management',
            suggestedValue: 'Zustand',
            reason: 'Zustand là lựa chọn hiện đại, nhẹ cho quản lý state React',
            confidence: 0.75
          }
        ],
        tags: ['popular', 'flexible', 'component-based']
      },
      {
        value: 'Next.js',
        label: 'Next.js',
        description: 'React framework với server-side rendering, static generation và API routes tích hợp sẵn.',
        useCases: [
          'Ứng dụng quan trọng về SEO',
          'Website thương mại điện tử',
          'Website marketing',
          'Ứng dụng full-stack'
        ],
        pros: [
          'Hỗ trợ SEO xuất sắc',
          'Routing và API tích hợp sẵn',
          'Developer experience tuyệt vời',
          'Code splitting tự động'
        ],
        cons: [
          'Đường cong học tập cao hơn',
          'Cấu trúc có ý kiến',
          'Cân nhắc vendor lock-in'
        ],
        relatedChoices: [
          {
            questionId: 'hosting',
            suggestedValue: 'Vercel',
            reason: 'Vercel được xây dựng bởi team Next.js và tối ưu cho Next.js',
            confidence: 0.9
          }
        ],
        tags: ['popular', 'full-stack', 'seo-friendly', 'ssr']
      },
      {
        value: 'Vue',
        label: 'Vue',
        description: 'Framework JavaScript tiến bộ, dễ tiếp cận, linh hoạt và hiệu năng cao.',
        useCases: [
          'Progressive enhancement',
          'Single-page applications',
          'Prototyping',
          'Dự án nhỏ đến trung bình'
        ],
        pros: [
          'Dễ học',
          'Tài liệu tuyệt vời',
          'Linh hoạt và tiến bộ',
          'Hiệu năng tốt'
        ],
        cons: [
          'Ecosystem nhỏ hơn React',
          'Ít hỗ trợ doanh nghiệp hơn',
          'Ít cơ hội việc làm hơn'
        ],
        relatedChoices: [
          {
            questionId: 'state-management',
            suggestedValue: 'Pinia',
            reason: 'Pinia là thư viện quản lý state chính thức cho Vue 3',
            confidence: 0.95
          }
        ],
        tags: ['beginner-friendly', 'progressive', 'performant']
      }
    ]
  },

  'database-type': {
    title: 'Loại Database',
    description: 'Chọn database chính để lưu trữ dữ liệu ứng dụng.',
    options: [
      {
        value: 'PostgreSQL',
        label: 'PostgreSQL',
        description: 'Database quan hệ open-source tiên tiến với ACID compliance mạnh mẽ và tính năng phong phú.',
        useCases: [
          'Truy vấn và quan hệ phức tạp',
          'Yêu cầu tính toàn vẹn dữ liệu',
          'Cần ACID compliance',
          'Ứng dụng doanh nghiệp'
        ],
        pros: [
          'ACID compliant',
          'Tính năng phong phú',
          'Hiệu năng xuất sắc',
          'Cộng đồng mạnh'
        ],
        cons: [
          'Thiết lập phức tạp hơn',
          'Đường cong học tập cao hơn',
          'Yêu cầu thiết kế schema'
        ],
        relatedChoices: [
          {
            questionId: 'orm',
            suggestedValue: 'Prisma',
            reason: 'Prisma hoạt động xuất sắc với PostgreSQL và cung cấp type-safe queries',
            confidence: 0.9
          }
        ],
        tags: ['relational', 'enterprise', 'acid']
      },
      {
        value: 'MongoDB',
        label: 'MongoDB',
        description: 'Database NoSQL document phổ biến với schema linh hoạt và horizontal scaling.',
        useCases: [
          'Data model linh hoạt',
          'Rapid prototyping',
          'Ứng dụng real-time',
          'Hệ thống quản lý nội dung'
        ],
        pros: [
          'Schema linh hoạt',
          'Dễ scale ngang',
          'Tốt cho dữ liệu phi cấu trúc',
          'Phát triển nhanh'
        ],
        cons: [
          'Không có ACID transactions (phiên bản cũ)',
          'Có thể dẫn đến trùng lặp dữ liệu',
          'Cần thiết kế schema cẩn thận'
        ],
        relatedChoices: [
          {
            questionId: 'orm',
            suggestedValue: 'Mongoose',
            reason: 'Mongoose là ODM chuẩn cho MongoDB với schema validation',
            confidence: 0.95
          }
        ],
        tags: ['nosql', 'flexible', 'scalable']
      }
    ]
  },

  'hosting': {
    title: 'Nền Tảng Hosting',
    description: 'Chọn nơi bạn dự định deploy và host ứng dụng.',
    options: [
      {
        value: 'Vercel',
        label: 'Vercel',
        description: 'Nền tảng tối ưu cho frontend frameworks với automatic deployment và edge functions.',
        useCases: [
          'Ứng dụng Next.js',
          'Static sites',
          'Ứng dụng Jamstack',
          'Dự án tập trung frontend'
        ],
        pros: [
          'Developer experience xuất sắc',
          'Automatic deployments',
          'Hiệu năng tuyệt vời',
          'Có free tier'
        ],
        cons: [
          'Khả năng backend hạn chế',
          'Vendor lock-in',
          'Có thể đắt khi scale'
        ],
        tags: ['frontend', 'jamstack', 'easy']
      },
      {
        value: 'AWS',
        label: 'AWS (Amazon Web Services)',
        description: 'Nền tảng cloud toàn diện với dịch vụ mở rộng cho mọi nhu cầu ứng dụng.',
        useCases: [
          'Ứng dụng doanh nghiệp',
          'Hệ thống có khả năng mở rộng',
          'Infrastructure phức tạp',
          'Kiến trúc multi-service'
        ],
        pros: [
          'Dịch vụ toàn diện',
          'Khả năng mở rộng cao',
          'Infrastructure toàn cầu',
          'Ecosystem trưởng thành'
        ],
        cons: [
          'Giá phức tạp',
          'Đường cong học tập cao',
          'Có thể đắt',
          'Quá nhiều lựa chọn'
        ],
        tags: ['enterprise', 'scalable', 'comprehensive']
      }
    ]
  },

  'team-size': {
    title: 'Quy Mô Đội Ngũ',
    description: 'Cho biết quy mô đội ngũ phát triển để điều chỉnh độ phức tạp tài liệu.',
    options: [
      {
        value: 'solo',
        label: 'Solo developer',
        description: 'Làm việc một mình trên dự án.',
        useCases: [
          'Dự án cá nhân',
          'Side projects',
          'Công việc freelance',
          'Dự án học tập'
        ],
        pros: [
          'Kiểm soát hoàn toàn',
          'Quyết định nhanh',
          'Không có overhead phối hợp'
        ],
        cons: [
          'Băng thông hạn chế',
          'Single point of failure',
          'Khó bảo trì hơn'
        ],
        tags: ['individual', 'flexible']
      },
      {
        value: '2-5',
        label: 'Đội nhỏ (2-5)',
        description: 'Đội nhỏ, agile làm việc cùng nhau.',
        useCases: [
          'Startups',
          'Sản phẩm nhỏ',
          'Dự án agile',
          'Phát triển MVP'
        ],
        pros: [
          'Giao tiếp tốt',
          'Quy trình linh hoạt',
          'Iteration nhanh'
        ],
        cons: [
          'Chuyên môn hóa hạn chế',
          'Ràng buộc tài nguyên',
          'Thách thức khi scale'
        ],
        tags: ['startup', 'agile']
      }
    ]
  },

  'compliance': {
    title: 'Yêu Cầu Tuân Thủ',
    description: 'Chọn các yêu cầu tuân thủ quy định mà ứng dụng của bạn phải đáp ứng.',
    options: [
      {
        value: 'none',
        label: 'Không có',
        description: 'Không có yêu cầu tuân thủ cụ thể.',
        useCases: [
          'Công cụ nội bộ',
          'Dữ liệu không nhạy cảm',
          'Dự án cá nhân',
          'Ứng dụng chung'
        ],
        tags: ['standard']
      },
      {
        value: 'gdpr',
        label: 'GDPR (Bảo vệ dữ liệu EU)',
        description: 'Quy định bảo vệ dữ liệu chung để xử lý dữ liệu công dân EU.',
        useCases: [
          'Người dùng EU',
          'Xử lý dữ liệu cá nhân',
          'Ứng dụng quốc tế',
          'Ứng dụng tập trung vào quyền riêng tư'
        ],
        pros: [
          'Tin tưởng người dùng',
          'Tuân thủ pháp luật',
          'Thực hành dữ liệu tốt hơn'
        ],
        cons: [
          'Độ phức tạp triển khai',
          'Bảo trì liên tục',
          'Yêu cầu pháp lý'
        ],
        tags: ['privacy', 'eu', 'legal']
      },
      {
        value: 'hipaa',
        label: 'HIPAA (Y tế)',
        description: 'Đạo luật về tính di động và trách nhiệm bảo hiểm y tế cho dữ liệu y tế.',
        useCases: [
          'Ứng dụng y tế',
          'Hồ sơ y tế',
          'Xử lý dữ liệu sức khỏe',
          'Nền tảng telemedicine'
        ],
        pros: [
          'Truy cập thị trường y tế',
          'Tin tưởng bệnh nhân',
          'Tuân thủ pháp luật'
        ],
        cons: [
          'Yêu cầu nghiêm ngặt',
          'Chi phí triển khai cao',
          'Cần kiểm toán thường xuyên'
        ],
        tags: ['healthcare', 'security', 'legal']
      }
    ],
    controls: MULTI_SELECT_CONTROLS
  }
};
