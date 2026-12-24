export interface AchievementItem {
  id: string;
  title: string;
  category: 'Hackathon' | 'Coding & DSA' | 'Academic' | 'Engineering' | 'Leadership Recognition';
  issuerOrEvent: string;
  date: string;
  highlight: string;
  description: string;
  image?: string;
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
    id: 'top10-hackathon',
    title: 'Led a Team to Top 10 among 70 Teams',
    category: 'Hackathon',
    issuerOrEvent: 'National Level Hackathon · Code With Bharat 3.0',
    date: '36-Hour Sprint',
    highlight: 'Team Nexus Flow — WA-CRM Intelligence',
    description:
      'Led Team Nexus Flow to a Top-10 finish among 65–70 competing teams by building WA-CRM Intelligence, an AI-powered WhatsApp lead intelligence platform and Chrome extension.',
    image: '/portfolio/wacrm.jpg',
    evidenceUrl: 'https://github.com/Amansharmacs1/wa-crm-intelligence',
    evidenceLabel: 'View Project Repo',
  },
  {
    id: 'leetcode-350',
    title: '400+ Problems Solved',
    category: 'Coding & DSA',
    issuerOrEvent: 'on LeetCode (Aman_Sharmacs1)',
    date: 'Ongoing',
    highlight: 'Strong algorithmic foundation in C++ & Java',
    description:
      'Solved over 400 LeetCode problems covering Arrays, Strings, Trees, BST, Stacks, Queues, Binary Search, and Dynamic Programming.',
    evidenceUrl: 'https://leetcode.com/u/Aman_Sharmacs1/',
    evidenceLabel: 'View LeetCode Profile',
  },
  {
    id: 'cgpa-chitkara',
    title: 'CGPA: 9.58/10',
    category: 'Academic',
    issuerOrEvent: 'Chitkara University, Himachal Pradesh',
    date: 'B.E. Computer Science Engineering',
    highlight: 'Consistent academic excellence in Core CS',
    description:
      'Maintained a 9.58/10 CGPA across Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks, and System Design.',
    evidenceUrl: 'https://amansharma.space',
    evidenceLabel: 'Portfolio Record',
  },
  {
    id: 'leadership-roles',
    title: 'Leadership Roles — Unstop & ISTE',
    category: 'Leadership Recognition',
    issuerOrEvent: 'Chitkara University ISTE Student Chapter & Unstop',
    date: 'Nov 2024 – Present',
    highlight: 'President (ISTE) & Campus Ambassador (Unstop)',
    description:
      'Progressed from Core Member to Joint Secretary to President of the Chitkara University ISTE Student Chapter while also serving as Unstop Campus Ambassador.',
    image: '/portfolio/iste1.jpeg',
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
      'Full-stack web development certification covering REST APIs, database integration, authentication, and React interfaces.',
    verificationUrl: 'https://amansharma.space',
  },
  {
    id: 'ai-chancellor',
    title: 'Certification of AI',
    issuer: 'University Chancellor',
    focus: 'Artificial Intelligence Foundations',
    description:
      'University Chancellor recognition for completing applied Artificial Intelligence certification coursework.',
    verificationUrl: 'https://amansharma.space',
  },
  {
    id: 'infosys-cert',
    title: 'Infosys Certification',
    issuer: 'Infosys',
    focus: 'Software Engineering & Core CS',
    description:
      'Industry technical credential awarded through Infosys Springboard / certification programs.',
    verificationUrl: 'https://amansharma.space',
  },
  {
    id: 'mongodb-crud',
    title: 'MongoDB CRUD operation',
    issuer: 'MongoDB University',
    focus: 'Document Modeling & Querying',
    description:
      'Verified MongoDB University certification in document modeling and CRUD query operations.',
    verificationUrl: 'https://amansharma.space',
  },
  {
    id: 'prompt-engineering-letsupgrade',
    title: 'Prompt Engineering Bootcamp',
    issuer: 'LetsUpgrade',
    focus: 'Generative AI & Structured Prompting',
    description:
      'Bootcamp certification covering prompt design patterns and practical generative AI workflows.',
    verificationUrl: 'https://amansharma.space',
  },
];
