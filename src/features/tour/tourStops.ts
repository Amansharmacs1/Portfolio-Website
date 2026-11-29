import type { BuildingId } from '../../data/buildings';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../../data/achievements';
import { EDUCATION, NPM_PACKAGES, RESEARCH_PROJECTS } from '../../data/experience';
import { PROJECTS } from '../../data/projects';
import { SKILL_CATEGORIES } from '../../data/skills';

export interface TourStop {
  id: string;
  title: string;
  subtitle: string;
  narration: string;
  buildingId?: BuildingId;
  walkTo: [number, number];
}

export const TOUR_STOPS: TourStop[] = [
  {
    id: 'tour-plaza',
    title: "Aman's Virtual World",
    subtitle: 'Central Plaza · District Overview',
    narration:
      'Welcome to the Central Plaza. Seven specialized buildings surround this square—each is enterable in 3D or inspectable via Quick View.',
    walkTo: [0, 7.5],
  },
  {
    id: 'tour-project-showroom',
    title: 'Project Showroom',
    subtitle: `${PROJECTS.length} Full-Stack, AI & Spatial Builds`,
    narration:
      'The district centerpiece houses AuditAI, WA-CRM Intelligence, VisionX-AI, EventSphere, RentWheels, TransferHub, WanderStay, Zerodha Clone, EduLife, and DreamNest AI.',
    buildingId: 'project-showroom',
    walkTo: [14.5, -7.2],
  },
  {
    id: 'tour-tech-store',
    title: 'Tech Store',
    subtitle: `${SKILL_CATEGORIES.length} Technical Skill Stations`,
    narration:
      'Inside the Tech Store lab you can explore JavaScript, TypeScript, Java, Python, C++, React, Node.js, MongoDB, Docker, Core CS, and applied AI tools.',
    buildingId: 'tech-store',
    walkTo: [-15.2, -7.8],
  },
  {
    id: 'tour-hall-of-fame',
    title: 'Hall of Fame',
    subtitle: `${ACHIEVEMENTS.length} Milestones & ${CERTIFICATIONS.length} Certifications`,
    narration:
      'Features the Top-10 national finish at Code With Bharat 3.0, 350+ LeetCode problems solved, ISTE leadership, and verified MERN, MongoDB, Infosys, and Prompt Engineering certificates.',
    buildingId: 'hall-of-fame',
    walkTo: [-15.8, 9.8],
  },
  {
    id: 'tour-open-source',
    title: 'Open Source Hub',
    subtitle: `GitHub @amansharmacs1 · ${NPM_PACKAGES.length} npm Packages`,
    narration:
      'Explore zero-dependency open-source npm packages otpcraft and validatorcraft with copyable install commands and GitHub source repositories.',
    buildingId: 'open-source-hub',
    walkTo: [0, -19.5],
  },
  {
    id: 'tour-research-library',
    title: 'Research Library',
    subtitle: 'EDULIFE Applied AI Exploration',
    narration: `${RESEARCH_PROJECTS[0].title}: an exploration of Python speech recognition, NLP command routing, and a 3D Spline web assistant.`,
    buildingId: 'research-library',
    walkTo: [15.8, 9.8],
  },
  {
    id: 'tour-campus-corner',
    title: 'Campus Corner',
    subtitle: `${EDUCATION.institution} · CGPA ${EDUCATION.cgpa}`,
    narration:
      'Covers Aman’s Computer Science Engineering journey at Chitkara University Himachal Pradesh, ISTE Student Chapter progression (Core Member to President), and Unstop Campus Ambassador role.',
    buildingId: 'campus-corner',
    walkTo: [-9.8, 29.8],
  },
  {
    id: 'tour-social-plaza',
    title: 'Social Plaza',
    subtitle: 'GitHub · LinkedIn · LeetCode · Contact · Resume',
    narration:
      'Final stop on the commercial street: connect directly via email, GitHub, LinkedIn, LeetCode, or amansharma.space.',
    buildingId: 'social-plaza',
    walkTo: [9.8, 29.5],
  },
];
