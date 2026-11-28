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
  title: 'Computer Science Engineering Undergraduate & Full-Stack Developer',
  location: 'Chitkara University, Himachal Pradesh',
  headline:
    'Building practical full-stack web platforms, open-source developer utilities, and applied AI tools.',
  about:
    'I am a Computer Science Engineering student at Chitkara University, Himachal Pradesh (CGPA 9.58/10), focused on software development, full-stack MERN engineering, and building practical products. Alongside shipping web platforms, npm packages, and AI tools, I lead the ISTE Student Chapter as President and actively practice algorithmic problem solving.',
  email: 'amansharmacs11@gmail.com',
  portfolioUrl: 'https://amansharma.space',
  githubHandle: 'amansharmacs1',
  /** Set to a verified local path (e.g. '/Aman_Sharma_Resume.pdf') once a PDF is placed in public/. */
  resumePdfUrl: null as string | null,
};

export const SOCIAL_LINKS: SocialProfile[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@amansharmacs1',
    description: 'Open-source repositories, MERN applications, and utility libraries.',
    url: 'https://github.com/amansharmacs1',
    accentColor: '#1e293b',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/amansharmacs',
    description: 'Academic milestones, ISTE leadership, and engineering updates.',
    url: 'https://www.linkedin.com/in/amansharmacs',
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
    description: 'Primary developer portfolio website.',
    url: 'https://amansharma.space',
    accentColor: '#0d9488',
  },
  {
    id: 'email',
    label: 'Contact / Email',
    handle: 'amansharmacs11@gmail.com',
    description: 'Direct email for engineering roles, collaborations, or inquiries.',
    url: 'mailto:amansharmacs11@gmail.com',
    accentColor: '#0d9488',
  },
  {
    id: 'resume',
    label: 'Resume',
    handle: PERSONAL_PROFILE.resumePdfUrl
      ? 'Download PDF Resume'
      : 'Available via Portfolio / Email Request',
    description: PERSONAL_PROFILE.resumePdfUrl
      ? 'Open or download verified PDF resume.'
      : 'No local PDF file is bundled yet — view my profile on amansharma.space or request via email.',
    url: PERSONAL_PROFILE.resumePdfUrl ?? undefined,
    accentColor: '#6366f1',
  },
];
