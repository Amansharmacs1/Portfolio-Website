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
  url: string;
  highlights: string[];
}

export interface NpmPackageItem {
  name: string;
  installCommand: string;
  description: string;
  features: string[];
  npmUrl: string;
  githubUrl?: string;
}

export interface ResearchProjectRecord {
  id: string;
  title: string;
  subtitle: string;
  statusNote: string;
  author: string;
  overview: string;
  problemStatement: string;
  proposedApproach: string;
  technologies: string[];
  capabilities: string[];
  repoUrl: string;
  portfolioUrl: string;
}

export const EDUCATION: EducationRecord = {
  institution: 'Chitkara University',
  location: 'Himachal Pradesh, India',
  degree: 'Bachelor of Engineering (B.E.)',
  branch: 'Computer Science & Engineering',
  cgpa: '9.58 / 10',
  highlights: [
    'Focused on full-stack web engineering, data structures & algorithms, DBMS, and applied AI.',
    'Active student chapter leader organizing campus hackathons, coding workshops, and speaker sessions.',
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'iste-president',
    role: 'President',
    organization: 'ISTE Student Chapter — Chitkara University HP',
    duration: 'Sep 2026 – Present',
    type: 'Leadership',
    description:
      'Leading the Indian Society for Technical Education (ISTE) student chapter across strategy, team coordination, and flagship technical programming.',
    responsibilities: [
      'Directing the core committee and event operations across the academic year',
      'Organizing technical workshops, coding competitions, hackathons, and expert talks',
      'Mentoring junior coordinators and expanding student technical participation',
    ],
  },
  {
    id: 'iste-joint-sec',
    role: 'Joint Secretary',
    organization: 'ISTE Student Chapter — Chitkara University HP',
    duration: 'Aug 2025 – Sep 2026',
    type: 'Leadership',
    description:
      'Coordinated chapter operations, technical events, and cross-team execution to cultivate peer learning and leadership.',
    responsibilities: [
      'Coordinated student activities and multi-team event logistics',
      'Supported workshop curation and speaker onboarding',
      'Fostered technical skill-building across undergraduate cohorts',
    ],
  },
  {
    id: 'unstop-ca',
    role: 'Campus Ambassador',
    organization: 'Unstop',
    duration: 'Jan 2026 – Jun 2026',
    type: 'Campus Program',
    description:
      'Represented Unstop on campus to connect students with national hackathons, case competitions, and career-building opportunities.',
    responsibilities: [
      'Promoted national hackathons and coding challenges across campus communities',
      'Built student engagement and guided peers toward team competitions',
      'Strengthened campus participation in technical and career events',
    ],
  },
  {
    id: 'iste-core',
    role: 'Core Member',
    organization: 'ISTE Student Chapter — Chitkara University HP',
    duration: 'Nov 2024 – Aug 2025',
    type: 'Leadership',
    description:
      'Contributed to event execution, student outreach, and technical community initiatives during foundational chapter involvement.',
    responsibilities: [
      'Assisted in organizing workshops and student technical sessions',
      'Collaborated with chapter leads on campus outreach and logistics',
    ],
  },
];

export const JOURNEY_TIMELINE: TimelineMilestone[] = [
  {
    period: 'Nov 2024',
    title: 'Joined ISTE Student Chapter as Core Member',
    subtitle: 'Chitkara University, Himachal Pradesh',
    detail: 'Started contributing to technical community events and peer workshops.',
  },
  {
    period: 'Aug 2025',
    title: 'Appointed Joint Secretary, ISTE',
    subtitle: 'Student Chapter Leadership',
    detail: 'Stepped up to coordinate technical programming and student activities.',
  },
  {
    period: 'Jan 2026 – Jun 2026',
    title: 'Unstop Campus Ambassador',
    subtitle: 'National Competitions & Community',
    detail: 'Connected students with hackathons, coding contests, and career challenges.',
  },
  {
    period: 'Sep 2026 – Present',
    title: 'President, ISTE Student Chapter',
    subtitle: 'Executive Chapter Leadership',
    detail: 'Leading the core team while building full-stack, open-source, and AI products.',
  },
];

export const OPEN_SOURCE_REPOS: OpenSourceRepo[] = [
  {
    name: 'AuditAi',
    description:
      'AI-powered SaaS auditing and spend optimization platform built with the MERN stack and Google Gemini AI.',
    language: 'JavaScript',
    url: 'https://github.com/amansharmacs1/AuditAi',
    highlights: ['Gemini AI auditing', 'MERN architecture', 'PDF executive summaries'],
  },
  {
    name: 'EDULIFE-ai-voice-assistant',
    description:
      'AI-powered voice and chatbot student productivity assistant featuring Python speech recognition, NLP, and a 3D Spline UI.',
    language: 'Python / JavaScript',
    url: 'https://github.com/amansharmacs1/EDULIFE-ai-voice-assistant',
    highlights: ['Speech Recognition', 'NLP command routing', 'Spline 3D interface'],
  },
  {
    name: 'otpcraft',
    description:
      'Zero-dependency JavaScript/Node.js library for cryptographically secure OTP generation, SHA-256 hashing, and timing-safe validation.',
    language: 'JavaScript',
    url: 'https://github.com/amansharmacs1/otpcraft',
    highlights: ['Zero dependencies', 'Timing-safe verification', 'Published on npm'],
  },
];

export const NPM_PACKAGES: NpmPackageItem[] = [
  {
    name: 'otpcraft',
    installCommand: 'npm install otpcraft',
    description:
      'Lightweight, zero-dependency JavaScript library for generating and validating One-Time Passwords (OTPs) with developer-friendly APIs.',
    features: [
      'Cryptographically secure random OTP generation',
      'Timing-safe validation to mitigate timing attacks',
      'SHA-256 hashing support & customizable OTP formats',
      'Zero external runtime dependencies',
    ],
    npmUrl: 'https://www.npmjs.com/package/otpcraft',
    githubUrl: 'https://github.com/amansharmacs1/otpcraft',
  },
  {
    name: 'validatorcraft',
    installCommand: 'npm install validatorcraft',
    description:
      'Lightweight, zero-dependency JavaScript/Node.js utility library focused on clean data validation and type safety.',
    features: [
      'Zero external dependencies for minimal bundle impact',
      'Composable input validation helpers for JS/Node.js apps',
      'Built for predictable type safety and backend request checks',
    ],
    npmUrl: 'https://www.npmjs.com/package/validatorcraft',
  },
];

export const RESEARCH_PROJECTS: ResearchProjectRecord[] = [
  {
    id: 'edulife-research',
    title: 'EDULIFE — AI-Powered Voice & Productivity Assistant',
    subtitle: 'Applied AI Research & Technical System Exploration',
    statusNote: 'Applied Research & Engineering Project (No formal journal DOI claimed)',
    author: 'Aman Sharma',
    overview:
      'EDULIFE explores how conversational speech recognition, natural language intent mapping, and an approachable 3D visual interface can reduce friction in everyday student digital workflows and support healthier study habits.',
    problemStatement:
      'Students regularly experience cognitive context-switching when jumping across browsers, media players, messaging apps, and study resources during focused sessions.',
    proposedApproach:
      'Combines a Python speech-recognition and NLP command pipeline with an interactive Spline 3D web interface so routine actions—such as web lookups, study media control, and quick messaging—can be triggered seamlessly by voice or chat.',
    technologies: [
      'Python',
      'Speech Recognition',
      'Natural Language Processing (NLP)',
      'JavaScript',
      'HTML / CSS',
      'Spline 3D',
    ],
    capabilities: [
      'Dual voice-command and text-chatbot interaction pipeline',
      'Intent parsing to automate YouTube, Spotify, WhatsApp, web search, and camera actions',
      'Engaging 3D visual assistant presence designed for student accessibility',
    ],
    repoUrl: 'https://github.com/amansharmacs1/EDULIFE-ai-voice-assistant',
    portfolioUrl: 'https://amansharma.space',
  },
];
