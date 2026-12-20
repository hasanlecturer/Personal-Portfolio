export interface ProjectMetric {
  label: string;
  value: string;
}

export type ProjectCategory = 'all' | 'backend' | 'fullstack' | 'ai' | 'data';

export interface ProjectItem {
  id: 'ecommerce' | 'blog' | 'stock' | 'ai' | 'task';
  shortLabel: string;
  title: string;
  categoryLabel: string;
  year: string;
  categories: Exclude<ProjectCategory, 'all'>[];
  image: string;
  summary: string;
  cardSummary: string;
  architecture: string;
  features: string[];
  stack: string[];
  repoUrl: string;
  demoUrl: string;
  metrics: ProjectMetric[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  isCurrent?: boolean;
  bullets: string[];
  stack: string[];
  achievement: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: 'dns' | 'web' | 'database' | 'build' | 'hub';
  accent: 'blue' | 'cyan';
  wide?: boolean;
  items: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'dns' | 'layers' | 'api' | 'database' | 'smart_toy';
  accent: 'blue' | 'cyan';
  wide?: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  accent: 'blue' | 'cyan';
}

export const PROFILE = {
  name: 'Marcus Vance',
  firstName: 'Marcus',
  roleLine: 'Software Engineer · Backend Systems · Problem Solver',
  shortRole: 'Systems & Backend',
  location: 'Austin, Texas',
  email: 'hello@marcusvance.dev',
  currentRole: 'Senior Software Engineer',
  experienceYears: '6+ Years',
  availability: 'Available for Opportunities',
  githubUrl: 'https://github.com/marcusvance',
  githubLabel: 'github.com/marcusvance',
  linkedinUrl: 'https://linkedin.com/in/marcusvance',
  linkedinLabel: 'linkedin.com/in/marcusvance',
  heroPortrait: '/images/hero_portrait_1797766025925.jpg',
  heroLead:
    'I design and build scalable, reliable, and user-focused software solutions. I enjoy transforming complex problems into clean, efficient, and maintainable applications.',
  aboutParagraphs: [
    'I am a Software Engineer focused on designing backend architectures, resilient APIs, and full-stack web applications that hold up under real-world load. My background centers on turning ambiguous product requirements into clear data models, well-tested services, and responsive interfaces.',
    'My development philosophy prioritizes clarity over cleverness: explicit contracts, observable systems, automated testing, and incremental delivery. Whether collaborating with product teams or shipping independent builds, I care deeply about maintainability and measurable reliability.',
  ],
};

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'problem-solver',
    title: 'Problem Solver',
    description: 'Decomposing complex bottlenecks into clean, testable architecture.',
    icon: 'brain' as const,
    accent: 'blue' as const,
  },
  {
    id: 'clean-code',
    title: 'Clean Code Advocate',
    description: 'Writing readable, modular code with clear documentation and tests.',
    icon: 'code' as const,
    accent: 'cyan' as const,
  },
  {
    id: 'continuous-learner',
    title: 'Continuous Learner',
    description: 'Adapting quickly to modern frameworks, cloud tooling, and AI workflows.',
    icon: 'book' as const,
    accent: 'cyan' as const,
  },
  {
    id: 'collaborator',
    title: 'Team Collaborator',
    description: 'Partnering smoothly across frontend, product, and infrastructure teams.',
    icon: 'users' as const,
    accent: 'blue' as const,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'northstar',
    role: 'Senior Software Engineer',
    company: 'Northstar Logistics',
    period: 'Mar 2023 – Present',
    location: 'Austin, TX',
    isCurrent: true,
    bullets: [
      'Architected event-driven shipment tracking microservices handling 1.4M daily status updates.',
      'Designed versioned REST APIs and background Celery workers for carrier integrations.',
      'Cut p95 order ingestion latency from 640ms to 135ms through Redis caching and query tuning.',
      'Mentored four backend engineers on schema migrations, code reviews, and incident runbooks.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    achievement: 'Reduced warehouse dispatch API errors by 78% over 12 months.',
  },
  {
    id: 'clearledger',
    role: 'Backend Software Engineer',
    company: 'ClearLedger Financial',
    period: 'Jun 2021 – Feb 2023',
    location: 'Remote',
    bullets: [
      'Built idempotent reconciliation APIs and double-entry ledger models using Django REST Framework.',
      'Integrated Stripe and ACH webhook pipelines with automated retry queues and audit logs.',
      'Standardized OpenAPI specs, pytest fixtures, and GitHub Actions CI/CD deployment workflows.',
    ],
    stack: ['Python', 'Django', 'DRF', 'PostgreSQL', 'Linux'],
    achievement: 'Supported $42M in monthly reconciled payouts with 99.98% uptime.',
  },
  {
    id: 'brightpath',
    role: 'Software Developer',
    company: 'Brightpath Studio',
    period: 'Aug 2019 – May 2021',
    location: 'Dallas, TX',
    bullets: [
      'Delivered full-stack client web applications combining Django backends with React frontends.',
      'Modeled relational PostgreSQL and MySQL schemas and role-based JWT authentication flows.',
      'Collaborated closely with designers to ship accessible, responsive dashboards on schedule.',
    ],
    stack: ['Python', 'Django', 'JavaScript', 'React', 'MySQL'],
    achievement: 'Shipped 9 production web platforms across retail and SaaS clients.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'dns',
    accent: 'blue',
    items: ['Python', 'Django', 'Django REST Framework', 'FastAPI', 'REST APIs'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'web',
    accent: 'cyan',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'database',
    accent: 'blue',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'Redis'],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    icon: 'build',
    accent: 'cyan',
    items: ['Git', 'GitHub', 'VS Code', 'PyCharm', 'Docker'],
  },
  {
    id: 'other',
    title: 'Other Technologies',
    icon: 'hub',
    accent: 'blue',
    wide: true,
    items: [
      'Linux',
      'API Integration',
      'Authentication & JWT',
      'Cloud Deployment',
      'AI Integration',
      'Automated Testing',
    ],
  },
];

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'backend', label: 'Backend' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'data', label: 'Data & Analytics' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ecommerce',
    shortLabel: 'E-commerce',
    title: 'E-commerce Platform',
    categoryLabel: 'Full Stack / Backend',
    year: '2025',
    categories: ['fullstack', 'backend'],
    image: '/images/project_ecommerce_1797766027498.jpg',
    cardSummary:
      'Scalable commerce backend with product catalog, JWT authentication, shopping cart, order management, and payment integration.',
    summary:
      'Scalable commerce backend with product catalog, JWT authentication, shopping cart, order management, and payment integration.',
    architecture:
      'Designed with modular domain boundaries separating catalog inventory, JWT-authenticated customer sessions, cart state persistence, and asynchronous order and payment webhooks with idempotency keys.',
    features: [
      'Backend architecture & RESTful APIs',
      'Product & inventory management with stock locking',
      'Role-based JWT authentication & persistent cart',
      'Order lifecycle tracking & payment webhook integration',
    ],
    stack: ['Django', 'DRF', 'PostgreSQL', 'React'],
    repoUrl: 'https://github.com/marcusvance/ecommerce-platform',
    demoUrl: 'https://ecommerce-demo.marcusvance.dev',
    metrics: [
      { label: 'API p95 Latency', value: '82ms' },
      { label: 'Test Coverage', value: '94%' },
      { label: 'Throughput', value: '1.2k req/s' },
    ],
  },
  {
    id: 'blog',
    shortLabel: 'Blog CMS',
    title: 'Blog Management System',
    categoryLabel: 'Backend',
    year: '2025',
    categories: ['backend'],
    image: '/images/project_blog_1797766027299.jpg',
    cardSummary:
      'RESTful publishing API featuring role-based user authentication, full CRUD endpoints, and structured content management.',
    summary:
      'API-first publishing platform featuring role-based user authentication, full CRUD endpoints, and structured content management workflows.',
    architecture:
      'Built around a clean FastAPI service layer with Pydantic schema validation, indexed PostgreSQL full-text search queries, and token-scoped author permissions for drafts and revisions.',
    features: [
      'REST API with cursor-paginated endpoints',
      'User authentication & granular role permissions',
      'Full CRUD functionality for posts, slugs, and tags',
      'Structured markdown & JSON content preview pipeline',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL'],
    repoUrl: 'https://github.com/marcusvance/headless-blog-api',
    demoUrl: 'https://blog-api.marcusvance.dev',
    metrics: [
      { label: 'Search Response', value: '24ms' },
      { label: 'Endpoints', value: '32' },
      { label: 'Schema Strictness', value: '100%' },
    ],
  },
  {
    id: 'stock',
    shortLabel: 'Stock Analysis',
    title: 'Stock Analysis Platform',
    categoryLabel: 'Data & Analytics',
    year: '2024',
    categories: ['data'],
    image: '/images/project_stock_1797766026430.jpg',
    cardSummary:
      'Financial data pipeline with live market API ingestion, technical indicators, interactive charts, and portfolio visualization.',
    summary:
      'Financial data pipeline with live market API ingestion, technical indicators, interactive charts, and portfolio visualization.',
    architecture:
      'Combines scheduled market data ingestion with Redis response caching so interactive frontend charts render smoothly without triggering redundant upstream API rate limits.',
    features: [
      'Market feed ingestion & normalization workers',
      'Technical indicators (SMA, EMA, RSI, MACD)',
      'Interactive candlestick & volume visualization',
      'Portfolio watchlists & volatility breakdown',
    ],
    stack: ['Python', 'Redis', 'React'],
    repoUrl: 'https://github.com/marcusvance/stock-analysis-platform',
    demoUrl: 'https://markets.marcusvance.dev',
    metrics: [
      { label: 'Cache Hit Ratio', value: '91%' },
      { label: 'Tickers Tracked', value: '450+' },
      { label: 'Refresh Cadence', value: '15s' },
    ],
  },
  {
    id: 'ai',
    shortLabel: 'AI App',
    title: 'AI-Powered Application',
    categoryLabel: 'AI & Automation',
    year: '2026',
    categories: ['ai', 'backend'],
    image: '/images/project_ai_1797766027329.jpg',
    cardSummary:
      'Intelligent workflow automation service integrating LLM APIs, structured prompt pipelines, and background task queues.',
    summary:
      'Intelligent workflow automation service integrating LLM APIs, structured prompt pipelines, and containerized background task queues.',
    architecture:
      'Orchestrates external AI model APIs behind resilient exponential backoff retry logic, strict JSON output schema validation, and isolated Dockerized FastAPI workers.',
    features: [
      'Multi-step prompt pipeline orchestration',
      'Structured JSON output validation & fallbacks',
      'Resilient retry handling & audit logging',
      'Containerized asynchronous workflow execution',
    ],
    stack: ['FastAPI', 'AI APIs', 'Docker'],
    repoUrl: 'https://github.com/marcusvance/ai-flow-orchestrator',
    demoUrl: 'https://flows.marcusvance.dev',
    metrics: [
      { label: 'Schema Pass Rate', value: '99.4%' },
      { label: 'Avg Run Time', value: '2.1s' },
      { label: 'Daily Jobs', value: '8,400' },
    ],
  },
  {
    id: 'task',
    shortLabel: 'Task Manager',
    title: 'Task Management Application',
    categoryLabel: 'Full Stack',
    year: '2024',
    categories: ['fullstack'],
    image: '/images/project_task_1797766028036.jpg',
    cardSummary:
      'Responsive productivity workspace with user management, sprint task tracking, status filters, and an analytics dashboard.',
    summary:
      'Responsive productivity workspace with user management, sprint task tracking, status filters, and a sprint progress dashboard.',
    architecture:
      'Structured MVC backend with user-scoped task boards, optimistic UI status transitions, relational milestone tracking, and responsive grid layouts across mobile and desktop.',
    features: [
      'Workspace roles & assignee management',
      'Sprint tracking board & status filters',
      'Velocity & completion summary dashboard',
      'Fast responsive interface across devices',
    ],
    stack: ['Django', 'JavaScript', 'SQLite'],
    repoUrl: 'https://github.com/marcusvance/sprint-task-workspace',
    demoUrl: 'https://tasks.marcusvance.dev',
    metrics: [
      { label: 'Active Boards', value: '120+' },
      { label: 'Page Load', value: '0.9s' },
      { label: 'Lighthouse', value: '98/100' },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'backend-dev',
    title: 'Backend Development',
    description: 'Scalable backend systems, REST APIs, and resilient business logic.',
    icon: 'dns',
    accent: 'blue',
  },
  {
    id: 'fullstack-dev',
    title: 'Full-Stack Development',
    description: 'Complete web applications with modern frontend and backend technologies.',
    icon: 'layers',
    accent: 'cyan',
  },
  {
    id: 'api-dev',
    title: 'API Development & Integration',
    description: 'Secure, reliable, well-documented OpenAPI services and third-party webhooks.',
    icon: 'api',
    accent: 'blue',
  },
  {
    id: 'db-design',
    title: 'Database Design',
    description: 'Efficient relational schema architecture, indexing, and query optimization.',
    icon: 'database',
    accent: 'cyan',
  },
  {
    id: 'ai-automation',
    title: 'AI Integration & Automation',
    description: 'Intelligent application features, structured prompt pipelines, and background workflow automation.',
    icon: 'smart_toy',
    accent: 'blue',
    wide: true,
  },
];

export const EDUCATION = {
  degree: 'B.S. in Computer Science',
  institution: 'University of Texas at Austin',
  year: '2019',
  coursework:
    'Data Structures & Algorithms, Database Systems, Operating Systems, Distributed Computing, Software Engineering.',
  certifications: [
    {
      title: 'AWS Certified Solutions Architect – Associate',
      meta: 'Amazon Web Services · 2024',
    },
    {
      title: 'PostgreSQL Query Performance Tuning',
      meta: 'PostgresPro Academy · 2023',
    },
    {
      title: 'Building Production LLM & Agentic Workflows',
      meta: 'DeepLearning.AI · 2025',
    },
  ],
};

export const STATS = [
  { value: '6+', label: 'Years of Experience', accent: 'blue' as const },
  { value: '28+', label: 'Projects Completed', accent: 'cyan' as const },
  { value: '18+', label: 'Technologies Used', accent: 'blue' as const },
  { value: '14+', label: 'Teams & Clients Partnered', accent: 'cyan' as const },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Marcus rebuilt our shipment ingestion pipeline with clear contracts and rock-solid observability. Dispatch errors dropped by 78% within a quarter, and new engineers can actually follow the codebase on day one.',
    name: 'Elena Rostova',
    role: 'VP of Engineering',
    company: 'Northstar Logistics',
    initials: 'ER',
    accent: 'blue',
  },
  {
    id: 't2',
    quote:
      'Rarely do you find a backend engineer who communicates trade-offs this cleanly with product teams. He shipped our reconciliation API ahead of launch and stayed deeply thoughtful about edge cases and auditability.',
    name: 'David Morales',
    role: 'Product Director',
    company: 'ClearLedger Financial',
    initials: 'DM',
    accent: 'cyan',
  },
];
