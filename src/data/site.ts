// Verified portfolio content. No invented experience, statistics or links.

export const PROFILE = {
  name: 'Abde-Rahman Houdda',
  role: 'Full-Stack Developer | AI & Machine Learning Enthusiast',
  intro:
    'I build complete full-stack web applications and practical machine-learning tools, backed by automated tests and honest documentation.',
  github: 'https://github.com/Abderahmanhoudda',
  linkedin: 'https://www.linkedin.com/in/abde-rahman-houdda',
} as const

export type SkillGroup = {
  title: string
  icon: 'code' | 'server' | 'database' | 'brain' | 'tool'
  items: string[]
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: 'code',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'],
  },
  {
    title: 'Backend',
    icon: 'server',
    items: ['Node.js', 'Express', 'Python', 'FastAPI'],
  },
  {
    title: 'Databases',
    icon: 'database',
    items: ['SQLite', 'MySQL'],
  },
  {
    title: 'AI & Machine Learning',
    icon: 'brain',
    items: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'NLP', 'Machine Learning'],
  },
  {
    title: 'Tools & Workflow',
    icon: 'tool',
    items: ['Git', 'GitHub', 'Linux', 'REST APIs'],
  },
]

export type ProjectStatus = 'published' | 'local'
export type ProjectCategory = 'fullstack' | 'aiml'

export type Project = {
  id: string
  name: string
  category: ProjectCategory
  categoryLabel: string
  status: ProjectStatus
  statusLabel: string
  image: string
  imageAlt: string
  description: string
  stack: string[]
  features: string[]
  github?: string
  note?: string
}

export const PROJECTS: Project[] = [
  {
    id: 'taskflow',
    name: 'TaskFlow',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    status: 'published',
    statusLabel: 'Published',
    image: '/projects/taskflow.webp',
    imageAlt: 'TaskFlow dashboard showing task statistics and filters',
    description:
      'A full-stack task manager with authentication, protected APIs, task CRUD, search, filters and a dashboard for task statistics.',
    stack: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'SQLite'],
    features: [
      'JWT authentication and protected APIs',
      'Task CRUD with search, status and priority filters',
      'Dashboard statistics and automated tests',
    ],
    github: 'https://github.com/Abderahmanhoudda/TaskFlow',
  },
  {
    id: 'shopsphere',
    name: 'ShopSphere',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    status: 'published',
    statusLabel: 'Published',
    image: '/projects/shopsphere.webp',
    imageAlt: 'ShopSphere storefront homepage with featured products',
    description:
      'A demo e-commerce storefront with authentication, catalog, cart, wishlist, order history and an admin dashboard.',
    stack: ['React 19', 'TypeScript', 'Vite', 'Express 5', 'SQLite'],
    features: [
      'Product catalog with search, filters and real photos',
      'Cart, wishlist, demo checkout and order history',
      'Role-protected admin dashboard',
    ],
    github: 'https://github.com/Abderahmanhoudda/ShopSphere',
    note: 'Checkout is a demo; no real payments are processed.',
  },
  {
    id: 'smartcv-ai',
    name: 'SmartCV AI',
    category: 'aiml',
    categoryLabel: 'AI & ML',
    status: 'local',
    statusLabel: 'Local MVP',
    image: '/projects/smartcv-ai.webp',
    imageAlt: 'SmartCV AI analysis dashboard with CV score and breakdown',
    description:
      'A local CV analysis tool that extracts text, compares it with a job description and explains its scoring rules.',
    stack: ['React', 'TypeScript', 'FastAPI', 'SQLite'],
    features: [
      'CV text extraction and explainable scoring',
      'Job-description skill matching',
      'Optional local Tesseract OCR fallback',
    ],
    note: 'Local MVP — not published. The NLP is rule-based, not an LLM.',
  },
  {
    id: 'ml-insights',
    name: 'ML Insights',
    category: 'aiml',
    categoryLabel: 'AI & ML',
    status: 'published',
    statusLabel: 'Published',
    image: '/projects/ml-insights.webp',
    imageAlt: 'ML Insights dashboard with dataset KPIs and target chart',
    description:
      'A reproducible machine-learning project on the UCI Bank Marketing dataset: EDA, preprocessing, model comparison and prediction.',
    stack: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'Streamlit'],
    features: [
      'Exploratory analysis and leakage-safe preprocessing',
      'Logistic Regression, Decision Tree and Random Forest',
      'ROC-AUC 0.800 for Random Forest on the documented split',
    ],
    github: 'https://github.com/Abderahmanhoudda/ML-Insights',
  },
]

export type JourneyStep = {
  title: string
  description: string
}

export const JOURNEY: JourneyStep[] = [
  {
    title: 'Frontend foundations',
    description: 'Semantic HTML, modern CSS, JavaScript, React and TypeScript for responsive interfaces.',
  },
  {
    title: 'Backend and databases',
    description: 'Node.js, Express, Python APIs, SQLite and MySQL with REST design and validation.',
  },
  {
    title: 'Full-stack applications',
    description: 'End-to-end projects with authentication, protected routes, testing and documented setup.',
  },
  {
    title: 'Python and AI/ML',
    description: 'pandas, NumPy, scikit-learn, NLP and explainable models built as practical local tools.',
  },
  {
    title: 'Testing and software quality',
    description: 'Automated tests, accessibility checks, production builds and honest documentation.',
  },
]

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const
