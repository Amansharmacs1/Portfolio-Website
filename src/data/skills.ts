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
      'Primary languages used across full-stack engineering, systems coursework, scripting, and competitive DSA.',
    skills: [
      { name: 'JavaScript', note: 'Primary full-stack web & Node.js runtime' },
      { name: 'TypeScript', note: 'Type-safe frontend & 3D architecture' },
      { name: 'Java', note: 'Object-oriented programming & DSA' },
      { name: 'Python', note: 'AI assistants, speech & NLP scripting' },
      { name: 'C++', note: 'Data Structures & Algorithms (350+ LeetCode)' },
      { name: 'C', note: 'Systems fundamentals & memory model' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Responsive UI & Interactive Web',
    accentColor: '#0284c7',
    description:
      'Component-driven user interfaces, responsive layouts, data visualization, and interactive 3D web graphics.',
    skills: [
      { name: 'React', note: 'SPA & interactive component architecture' },
      { name: 'Three.js', note: '3D spatial scenes & React Three Fiber' },
      { name: 'Tailwind CSS', note: 'Utility-first responsive design systems' },
      { name: 'HTML5', note: 'Semantic markup & web accessibility' },
      { name: 'CSS3', note: 'Modern grid, flexbox & animations' },
      { name: 'Bootstrap', note: 'Rapid structured UI prototyping' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'APIs, Real-Time & Auth',
    accentColor: '#0d9488',
    description:
      'Scalable REST APIs, real-time peer signaling, JWT authentication, and role-based access control.',
    skills: [
      { name: 'Node.js', note: 'Server-side JavaScript & npm tooling' },
      { name: 'Express.js', note: 'RESTful routing & middleware' },
      { name: 'REST APIs', note: 'Structured resource & status design' },
      { name: 'Socket.io & WebRTC', note: 'Real-time signaling & P2P data channels' },
      { name: 'JWT & RBAC', note: 'Token auth & permission boundaries' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Document & Relational Storage',
    accentColor: '#10b981',
    description:
      'Schema design, CRUD operations, indexing fundamentals, and persistence for web applications.',
    skills: [
      { name: 'MongoDB', note: 'Document modeling & MongoDB University certified' },
      { name: 'MySQL', note: 'Relational schemas & SQL queries' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools & Cloud',
    subtitle: 'Workflow, Containers & Hosting',
    accentColor: '#6366f1',
    description:
      'Version control, API verification, containerization, and cloud deployment workflows.',
    skills: [
      { name: 'Git & GitHub', note: 'Branching, open-source & collaboration' },
      { name: 'Docker', note: 'Containerized full-stack environments' },
      { name: 'Postman', note: 'API contract & endpoint testing' },
      { name: 'AWS', note: 'Cloud deployment for full-stack apps' },
    ],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    subtitle: 'Academic Foundations',
    accentColor: '#475569',
    description:
      'Undergraduate CS coursework and algorithmic problem solving maintained alongside practical projects.',
    skills: [
      { name: 'Data Structures & Algorithms', note: '350+ problems solved on LeetCode' },
      { name: 'Object-Oriented Programming', note: 'Modular abstraction & design' },
      { name: 'Database Management Systems', note: 'Normalization & query design' },
      { name: 'Operating Systems', note: 'Processes, threads & scheduling' },
      { name: 'Computer Networks', note: 'TCP/IP, HTTP & WebRTC fundamentals' },
      { name: 'Computer System Architecture', note: 'Hardware-software execution model' },
      { name: 'System Design Fundamentals', note: 'Scalability & service boundaries' },
    ],
  },
  {
    id: 'ai-emerging',
    title: 'AI & Emerging Tech',
    subtitle: 'Applied LLM & Voice Systems',
    accentColor: '#7c3aed',
    description:
      'Practical integration of generative AI APIs, prompt engineering, speech pipelines, and 3D spatial interfaces.',
    skills: [
      { name: 'Google Gemini AI', note: 'Automated auditing & executive summaries in AuditAI' },
      { name: 'Prompt Engineering', note: 'Structured LLM workflows (LetsUpgrade Bootcamp)' },
      { name: 'Speech Recognition & NLP', note: 'Voice command pipeline in EDULIFE' },
      { name: 'Spline 3D', note: 'Interactive 3D assistant visuals' },
    ],
  },
];
