export interface EducationRecord {
  institution: string;
  location: string;
  degree: string;
  branch: string;
  cgpa: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  type: 'Leadership' | 'Campus Program';
  description: string;
  responsibilities: string[];
  image?: string;
}

export interface TimelineMilestone {
  period: string;
  title: string;
  subtitle: string;
  detail: string;
}

export interface OpenSourceRepo {
  name: string;
  description: string;
  language: string;
  image?: string;
  url: string;
  highlights: string[];
}

export interface NpmPackageItem {
  name: string;
  installCommand: string;
  image: string;
  description: string;
  features: string[];
  npmUrl: string;
  githubUrl: string;
}

export interface ResearchProjectRecord {
  id: string;
  title: string;
  subtitle: string;
  statusNote: string;
  author: string;
  image: string;
  projectImage: string;
  overview: string;
  problemStatement: string;
  proposedApproach: string;
  technologies: string[];
  capabilities: string[];
  publicationUrl: string;
  repoUrl: string;
  portfolioUrl: string;
}

export const EDUCATION: EducationRecord = {
  institution: 'Chitkara University',
  location: 'Himachal Pradesh, India',
  degree: 'B.E. Computer Science Engineering',
  branch: 'Computer Science & Engineering',
  cgpa: '9.58/10',
  highlights: [
    'Strong foundations in Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks, and System Design.',
    'Building scalable full-stack applications with Node.js, Express.js, MongoDB, React, Docker, and AWS.',
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'iste-president',
    role: 'President',
    organization: 'Chitkara University ISTE Student Chapter',
    duration: 'Sep 2026 - Present',
    type: 'Leadership',
    description:
      'Leading the ISTE Student Chapter by managing the core team, organizing technical events, workshops, hackathons and expert talks, and fostering innovation, collaboration, leadership and professional growth.',
    responsibilities: [
      'Managing the core team and chapter strategy across the academic year',
      'Organizing technical events, workshops, hackathons, and expert talks',
      'Fostering innovation, collaboration, leadership, and professional growth',
    ],
    image: '/portfolio/iste1.jpeg',
  },
  {
    id: 'iste-joint-sec',
    role: 'Joint Secretary',
    organization: 'Chitkara University ISTE Student Chapter',
    duration: 'Aug 2025 - Sep 2026 · 1 yr 2 mos',
    type: 'Leadership',
    description:
      'Represented and coordinated student activities under ISTE, managing events and fostering technical & leadership growth among members.',
    responsibilities: [
      'Coordinated student activities and multi-team event management',
      'Built strong chapter engagement and technical peer learning',
    ],
  },
  {
    id: 'unstop-ca',
    role: 'Campus Ambassador',
    organization: 'Unstop',
    duration: 'Jan 2026 – June 2026',
    type: 'Campus Program',
    description:
      'Represented Unstop on campus to connect students with national hackathons, competitions, and career opportunities.',
    responsibilities: [
      'Promoted hackathons and competitions',
      'Built student communities',
      'Increased participation in career opportunities',
    ],
    image: '/portfolio/unstop1.jpeg',
  },
  {
    id: 'iste-core',
    role: 'Core Member',
    organization: 'Chitkara University ISTE Student Chapter',
    duration: 'Nov 2024 - Aug 2025 · 10 mos',
    type: 'Leadership',
    description:
      'Contributed to chapter events, outreach, and foundational student technical sessions.',
    responsibilities: [
      'Supported workshop delivery and campus student outreach',
      'Collaborated with chapter leads on technical events',
    ],
  },
];

export const JOURNEY_TIMELINE: TimelineMilestone[] = [
  {
    period: 'Nov 2024 – Aug 2025',
    title: 'Core Member — ISTE Student Chapter',
    subtitle: 'Chitkara University, Himachal Pradesh',
    detail: 'Foundational chapter contributions to workshops and campus events.',
  },
  {
    period: 'Aug 2025 – Sep 2026',
    title: 'Joint Secretary — ISTE Student Chapter',
    subtitle: 'Team Building & Event Management',
    detail: 'Coordinated student activities and fostered technical growth.',
  },
  {
    period: 'Jan 2026 – June 2026',
    title: 'Campus Ambassador — Unstop',
    subtitle: 'Competitions & Student Community',
    detail: 'Promoted hackathons, competitions, and career opportunities.',
  },
  {
    period: 'Sep 2026 – Present',
    title: 'President — ISTE Student Chapter',
    subtitle: 'Executive Chapter Leadership',
    detail: 'Leading the core team, hackathons, workshops, and expert talks.',
  },
];

export const OPEN_SOURCE_REPOS: OpenSourceRepo[] = [
  {
    name: 'AuditAi',
    description:
      'AI-powered spend optimization platform using Gemini AI and the MERN stack to analyze subscriptions and export PDF reports.',
    language: 'JavaScript',
    image: '/portfolio/auditai.png',
    url: 'https://github.com/Amansharmacs1/AuditAi',
    highlights: ['Gemini AI auditing', 'Passwordless auth', 'PDF exports'],
  },
  {
    name: 'otpcraft',
    description:
      'Modern, secure, and zero-dependency OTP toolkit for Node.js using native cryptography, timing-safe validation, and SHA-256 hashing.',
    language: 'JavaScript',
    image: '/portfolio/otpcraft.png',
    url: 'https://github.com/Amansharmacs1/otpcraft',
    highlights: ['Zero Dependencies', 'Timing-Safe Validation', 'SHA-256 Hashing'],
  },
  {
    name: 'validatorcraft',
    description:
      'Lightweight and robust open-source data validation utility for Node.js ensuring clean, typed, and secure input handling.',
    language: 'JavaScript',
    image: '/portfolio/validatorcraft-logo.jpg',
    url: 'https://github.com/Amansharmacs1/validatorcraft',
    highlights: ['Data Validation', 'Type Safety', 'Zero Dependencies'],
  },
];

export const NPM_PACKAGES: NpmPackageItem[] = [
  {
    name: 'otpcraft',
    installCommand: 'npm install otpcraft',
    image: '/portfolio/otpcraft.png',
    description:
      'A modern, secure, and zero-dependency OTP (One-Time Password) toolkit for Node.js. Features secure generation using native cryptography, timing-safe validation, timed tokens, and built-in SHA-256 hashing.',
    features: [
      'Secure Random Generation',
      'Timing-Safe Validation',
      'Zero Dependencies',
      'Custom Formatting',
      'SHA-256 Hashing',
    ],
    npmUrl: 'https://www.npmjs.com/package/otpcraft',
    githubUrl: 'https://github.com/Amansharmacs1/otpcraft',
  },
  {
    name: 'validatorcraft',
    installCommand: 'npm install validatorcraft',
    image: '/portfolio/validatorcraft-logo.jpg',
    description:
      'A lightweight and robust open-source data validation utility for Node.js, ensuring clean, typed, and secure input handling.',
    features: [
      'Data Validation',
      'Type Safety',
      'Lightweight',
      'Zero Dependencies',
    ],
    npmUrl: 'https://www.npmjs.com/package/validatorcraft',
    githubUrl: 'https://github.com/Amansharmacs1/validatorcraft',
  },
];

export const RESEARCH_PROJECTS: ResearchProjectRecord[] = [
  {
    id: 'edulife-research',
    title: 'EduLife – AI Powered Voice Assistant',
    subtitle: 'Research Publication · Chitkara University TMG (2025)',
    statusNote: 'Published Research Summary — Bridging Health, Education & Well-Being through Conversational AI',
    author: 'Aman Sharma',
    image: '/portfolio/publication.png',
    projectImage: '/portfolio/edulife.png',
    overview:
      'Exploration of AI-driven voice interaction to streamline academic tasks, provide personalized health & well-being support, and improve student productivity.',
    problemStatement:
      'Students need unified conversational support for academic workflows alongside everyday health and well-being guidance without switching across fragmented tools.',
    proposedApproach:
      'Integrates speech recognition models with NLP intent extraction pipelines and an interactive 3D Spline interface—progressing from audio capture to intent extraction and automated action execution.',
    technologies: ['Python', 'Speech Recognition', 'NLP', 'AI/ML', 'Spline 3D', 'JavaScript'],
    capabilities: [
      'Audio capture to NLP intent extraction and automated task execution',
      'Routine automation for web searches, YouTube, Spotify, WhatsApp, and camera',
      'Integrated health & well-being tools (calorie counter, BMI, exercise guidance)',
    ],
    publicationUrl:
      'https://tmg.chitkara.edu.in/2025/bridging-the-gap-a-unified-ai-assistant-for-health-education-and-well-being-through-conversational-ai-and-personalized-support/',
    repoUrl: 'https://github.com/Amansharmacs1/EDULIFE-ai-voice-assistant',
    portfolioUrl: 'https://amansharma.space',
  },
];
