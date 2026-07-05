export type ProjectCategory = 'AI/ML' | 'Web App' | 'Automation' | 'Mobile';

export interface ProjectItem {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  category: ProjectCategory;
  status: 'Completed' | 'In Progress' | 'Planning';
  githubUrl: string;
  demoUrl: string;
  features: string[];
  icon: string;
  gradient: string;
}

export const projectData: ProjectItem[] = [
  {
    id: 1,
    title: 'AI Content Generator Pro',
    description: 'AI-powered tool tạo content tự động cho social media với multi-platform generation, smart hashtag suggestions, performance analytics và automated posting scheduler.',
    longDescription: 'Một công cụ AI tiên tiến giúp tạo ra nội dung chất lượng cao cho các nền tảng social media. Tích hợp GPT-4 để tạo ra các bài viết, caption, và hashtag phù hợp với từng nền tảng cụ thể.',
    tech: ['Python', 'OpenAI GPT-4', 'FastAPI', 'React', 'PostgreSQL', 'Redis'],
    category: 'AI/ML',
    status: 'Completed',
    githubUrl: 'https://github.com/DYBInh2k5',
    demoUrl: 'https://github.com/DYBInh2k5',
    features: [
      'Multi-platform content generation',
      'Smart hashtag suggestions',
      'Performance analytics dashboard',
      'Automated posting scheduler',
      'Content optimization AI'
    ],
    icon: 'smart_toy',
    gradient: 'from-primary/30 to-transparent'
  },
  {
    id: 2,
    title: 'Social Growth Suite',
    description: 'Comprehensive automation suite cho social media với multi-account management, smart auto-reply chatbot, growth analytics dashboard và target audience analysis.',
    longDescription: 'Bộ công cụ tự động hóa toàn diện cho việc quản lý và phát triển social media. Hỗ trợ quản lý nhiều tài khoản, chatbot thông minh và phân tích đối tượng mục tiêu.',
    tech: ['Node.js', 'TypeScript', 'Puppeteer', 'Redis', 'MongoDB', 'React'],
    category: 'Automation',
    status: 'In Progress',
    githubUrl: 'https://github.com/DYBInh2k5',
    demoUrl: 'https://github.com/DYBInh2k5',
    features: [
      'Multi-account management',
      'Smart auto-reply chatbot',
      'Growth analytics dashboard',
      'Target audience analysis',
      'Automated engagement'
    ],
    icon: 'trending_up',
    gradient: 'from-green-500/30 to-transparent'
  },
  {
    id: 3,
    title: 'E-commerce Analytics Pro',
    description: 'Real-time analytics platform cho online business với sales tracking, customer behavior analysis, revenue forecasting và marketing ROI calculator.',
    longDescription: 'Platform phân tích thời gian thực cho các doanh nghiệp online. Cung cấp insights sâu sắc về hành vi khách hàng và dự báo doanh thu.',
    tech: ['Next.js 14', 'PostgreSQL', 'Chart.js', 'AWS', 'TypeScript', 'Tailwind CSS'],
    category: 'Web App',
    status: 'Completed',
    githubUrl: 'https://github.com/DYBInh2k5',
    demoUrl: 'https://github.com/DYBInh2k5',
    features: [
      'Real-time sales tracking',
      'Customer behavior analysis',
      'Revenue forecasting',
      'Marketing ROI calculator',
      'Custom dashboard builder'
    ],
    icon: 'analytics',
    gradient: 'from-blue-500/30 to-transparent'
  },
  {
    id: 4,
    title: 'AI Video Script Studio',
    description: 'AI script generator cho content creators với GPT-4 powered generation, multiple content styles, SEO optimization và voice-over suggestions.',
    longDescription: 'Studio tạo script video thông minh dành cho content creators. Sử dụng AI để tạo ra các script chất lượng cao với nhiều phong cách khác nhau.',
    tech: ['Python', 'FastAPI', 'OpenAI', 'React', 'MongoDB', 'Docker'],
    category: 'AI/ML',
    status: 'Planning',
    githubUrl: 'https://github.com/DYBInh2k5',
    demoUrl: 'https://github.com/DYBInh2k5',
    features: [
      'GPT-4 powered script generation',
      'Multiple content styles',
      'SEO optimization',
      'Voice-over suggestions',
      'Script templates library'
    ],
    icon: 'movie_creation',
    gradient: 'from-purple-500/30 to-transparent'
  }
];

export const projectCategories = ['all', 'AI/ML', 'Web App', 'Automation', 'Mobile'] as const;
export const featuredProjects = projectData.slice(0, 2);
