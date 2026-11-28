export interface AchievementItem {
  id: string;
  title: string;
  category: 'Hackathon' | 'Coding & DSA' | 'Leadership Recognition';
  issuerOrEvent: string;
  date: string;
  highlight: string;
  description: string;
  evidenceUrl?: string;
  evidenceLabel?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
  description: string;
  verificationUrl?: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'code-with-bharat',
    title: 'Top-10 Finish — Code With Bharat 3.0',
    category: 'Hackathon',
    issuerOrEvent: '36-Hour National Hackathon · Team Nexus Flow',
    date: 'National Hackathon',
    highlight: 'Top 10 out of 65+ competing teams',
    description:
      'Built WA-CRM Intelligence, an AI-powered lead intelligence platform and Chrome extension for WhatsApp, reaching the Top 10 among 65+ teams during a 36-hour sprint.',
    evidenceUrl: 'https://amansharma.space',
    evidenceLabel: 'Portfolio Record',
  },
  {
    id: 'leetcode-350',
    title: '350+ Problems Solved on LeetCode',
    category: 'Coding & DSA',
    issuerOrEvent: 'LeetCode (Aman_Sharmacs1)',
    date: 'Ongoing',
    highlight: 'Consistent algorithmic practice in C++ & Java',
    description:
      'Solved over 350 Data Structures and Algorithms problems covering arrays, trees, graphs, dynamic programming, and greedy optimization.',
    evidenceUrl: 'https://leetcode.com/u/Aman_Sharmacs1/',
    evidenceLabel: 'View LeetCode Profile',
  },
  {
    id: 'iste-president',
    title: 'President — ISTE Student Chapter',
    category: 'Leadership Recognition',
    issuerOrEvent: 'Chitkara University, Himachal Pradesh',
    date: 'Sep 2026 – Present',
    highlight: 'Progressed from Core Member to Joint Secretary to President',
    description:
      'Leading the chapter executive team to plan and deliver technical workshops, hackathons, and expert speaker sessions across campus.',
    evidenceUrl: 'https://amansharma.space',
    evidenceLabel: 'Portfolio Record',
  },
  {
    id: 'unstop-ambassador',
    title: 'Unstop Campus Ambassador',
    category: 'Leadership Recognition',
    issuerOrEvent: 'Unstop',
    date: 'Jan 2026 – Jun 2026',
    highlight: 'Campus outreach & competition community growth',
    description:
      'Served as Campus Ambassador promoting national hackathons, technical competitions, and student career opportunities at Chitkara University HP.',
    evidenceUrl: 'https://amansharma.space',
    evidenceLabel: 'Portfolio Record',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'mern-apna-college',
    title: 'MERN Stack Development',
    issuer: 'Apna College',
    focus: 'MongoDB, Express.js, React, Node.js',
    description:
      'Comprehensive full-stack web development training covering REST APIs, authentication, database modeling, and responsive React frontends.',
    verificationUrl: 'https://amansharma.space',
  },
  {
    id: 'mongodb-crud',
    title: 'MongoDB CRUD Operations',
    issuer: 'MongoDB University',
    focus: 'NoSQL Document Modeling & Queries',
    description:
      'Verified training in MongoDB document architecture, create/read/update/delete operations, and query efficiency.',
    verificationUrl: 'https://amansharma.space',
  },
  {
    id: 'infosys-cert',
    title: 'Infosys Technical Certification',
    issuer: 'Infosys',
    focus: 'Software Engineering & Core CS',
    description:
      'Industry-aligned technical credential earned through Infosys learning programs.',
    verificationUrl: 'https://amansharma.space',
  },
  {
    id: 'prompt-engineering-letsupgrade',
    title: 'Prompt Engineering Bootcamp',
    issuer: 'LetsUpgrade',
    focus: 'Generative AI & Structured Prompting',
    description:
      'Hands-on bootcamp focused on designing reliable LLM prompts, AI tool integration, and output structuring.',
    verificationUrl: 'https://amansharma.space',
  },
];
