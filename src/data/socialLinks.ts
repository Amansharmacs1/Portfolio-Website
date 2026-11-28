export interface SocialProfile {
  id: 'github' | 'linkedin' | 'leetcode' | 'portfolio' | 'email' | 'resume';
  label: string;
  handle: string;
  description: string;
  url?: string;
  accentColor: string;
}

export const PERSONAL_PROFILE = {
  name: 'Aman Sharma',
  title: 'Software Engineer · AI Engineer · Full Stack Developer',
  location: 'Chitkara University, Himachal Pradesh',
  profileImageUrl: '/portfolio/aman-profile.jpg',
  logoUrl: '/portfolio/code_logo.jpeg',
  headline:
    'Crafting premium, scalable, and dynamic web experiences with an obsession for detail.',
  about:
    'I am a Computer Science undergraduate with strong foundations in Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks, and System Design fundamentals. Experienced in building scalable applications using Node.js, Express.js, MongoDB, React, and cloud deployment technologies. Passionate about backend engineering, distributed systems, API design, and performance optimization.',
  email: 'amansharmacs11@gmail.com',
  portfolioUrl:
    (import.meta.env.VITE_CLASSIC_PORTFOLIO_URL as string | undefined) ||
    'https://amansharma.space',
  githubHandle: 'amansharmacs1',
  resumePdfUrl: '/portfolio/Aman_Sharma_Resume.pdf',
};

export const SOCIAL_LINKS: SocialProfile[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@amansharmacs1',
    description: '37+ repositories including AuditAI, DreamNest-AI, otpcraft, and validatorcraft.',
    url: 'https://github.com/amansharmacs1',
    accentColor: '#1e293b',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/amansharmacs',
    description: 'Connect for software engineering roles, collaborations, and leadership updates.',
    url: 'https://linkedin.com/in/amansharmacs',
    accentColor: '#0284c7',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'Aman_Sharmacs1 · 350+ Solved',
    description: 'Data Structures & Algorithms practice in C++ and Java.',
    url: 'https://leetcode.com/u/Aman_Sharmacs1/',
    accentColor: '#ea580c',
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    handle: 'amansharma.space',
    description: 'Original full-stack developer portfolio website.',
    url: 'https://amansharma.space',
    accentColor: '#0d9488',
  },
  {
    id: 'email',
    label: 'Contact / Email',
    handle: 'amansharmacs11@gmail.com',
    description: 'Direct email for opportunities, questions, or collaborations.',
    url: 'mailto:amansharmacs11@gmail.com',
    accentColor: '#0d9488',
  },
  {
    id: 'resume',
    label: 'Resume',
    handle: 'Aman_Sharma_Resume.pdf',
    description: 'Open or download verified PDF resume.',
    url: '/portfolio/Aman_Sharma_Resume.pdf',
    accentColor: '#6366f1',
  },
];
