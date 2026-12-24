export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accentColor: string;
  description: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core Syntax & Problem Solving',
    accentColor: '#3b82f6',
    description:
      'Languages used across full-stack web engineering, coursework, and 400+ algorithmic DSA problems.',
    skills: [
      { name: 'Java', note: 'OOP & DSA problem solving' },
      { name: 'JavaScript', note: 'Full-stack MERN & Node.js packages' },
      { name: 'TypeScript', note: 'Type-safe frontend & 3D systems' },
      { name: 'Python', note: 'AI/ML, NLP & speech pipelines' },
      { name: 'C', note: 'Foundational systems programming' },
      { name: 'C++', note: 'Competitive programming & LeetCode' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'UI Architecture & Styling',
    accentColor: '#0284c7',
    description:
      'Building responsive, accessible interfaces and interactive 3D web experiences.',
    skills: [
      { name: 'React.js', note: 'Component-driven SPA architecture' },
      { name: 'Tailwind CSS', note: 'Utility-first responsive systems' },
      { name: 'Bootstrap', note: 'Structured UI layouts' },
      { name: 'Material UI', note: 'Design system components' },
      { name: 'HTML5', note: 'Semantic web structure' },
      { name: 'CSS3', note: 'Modern grid, flexbox & transitions' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    subtitle: 'APIs, Auth & Persistence',
    accentColor: '#0d9488',
    description:
      'Scalable RESTful APIs, authentication, and document/relational database modeling.',
    skills: [
      { name: 'Node.js', note: 'Server runtime & CLI/npm utilities' },
      { name: 'Express.js', note: 'REST API routing & middleware' },
      { name: 'RESTful APIs', note: 'Resource design, JWT auth & validation' },
      { name: 'MongoDB', note: 'NoSQL schemas (MongoDB University)' },
      { name: 'MySQL', note: 'Relational database queries' },
      { name: 'Supabase', note: 'Postgres backend & CRM persistence' },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    subtitle: 'Containers & CI/CD',
    accentColor: '#6366f1',
    description:
      'Production deployment pipelines, containerization, and cloud hosting.',
    skills: [
      { name: 'AWS EC2', note: 'Cloud compute hosting' },
      { name: 'Docker', note: 'Containerized full-stack builds' },
      { name: 'GitHub Actions', note: 'Automated CI/CD workflows' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Developer Workflow',
    accentColor: '#059669',
    description:
      'Everyday version control, debugging, and API testing tools.',
    skills: [
      { name: 'Git', note: 'Branching & source history' },
      { name: 'GitHub', note: 'Open-source & CI collaboration' },
      { name: 'Linux', note: 'Shell workflows & server environments' },
      { name: 'VS Code', note: 'Primary IDE environment' },
      { name: 'Postman', note: 'API testing & collections' },
      { name: 'Gemini AI & Prompts', note: 'Structured AI & API integration' },
    ],
  },
  {
    id: 'core-cs',
    title: 'Core CS',
    subtitle: 'Academic Foundations',
    accentColor: '#475569',
    description:
      'Undergraduate Computer Science & Engineering fundamentals applied across projects.',
    skills: [
      { name: 'DSA', note: '400+ problems solved on LeetCode' },
      { name: 'OOP', note: 'Object-oriented design' },
      { name: 'DBMS', note: 'Relational & document data modeling' },
      { name: 'Operating Systems', note: 'Processes, memory & scheduling' },
      { name: 'Computer Networks', note: 'HTTP, TCP/IP & WebRTC' },
      { name: 'System Design', note: 'Scalable service architecture' },
    ],
  },
];
