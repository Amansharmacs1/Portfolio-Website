import type { BuildingId } from '../../data/buildings';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../../data/achievements';
import { NPM_PACKAGES, OPEN_SOURCE_REPOS } from '../../data/experience';
import { PROJECTS } from '../../data/projects';
import { SKILL_CATEGORIES } from '../../data/skills';
import { SOCIAL_LINKS } from '../../data/socialLinks';
import type { InteractiveTarget } from '../interactions/InteractionRegistry';

export interface InteriorBounds {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  spawn: [number, number];
  exitPos: [number, number];
  floorColor: string;
  floorAccentColor: string;
  wallColor: string;
  wainscotColor: string;
  accentColor: string;
  obstacles: Array<{ x: number; z: number; radius: number }>;
}

export const INTERIOR_LAYOUTS: Record<BuildingId, InteriorBounds> = {
  'project-showroom': {
    minX: -12.5,
    maxX: 12.5,
    minZ: -9.5,
    maxZ: 9.5,
    spawn: [0, 6.2],
    exitPos: [0, 8.3],
    floorColor: '#ebe7f4',
    floorAccentColor: '#ddd6fe',
    wallColor: '#f8fafc',
    wainscotColor: '#e2e8f0',
    accentColor: '#7c3aed',
    obstacles: [
      { x: -6.8, z: -5.2, radius: 1.05 },
      { x: 0, z: -5.4, radius: 1.05 },
      { x: 6.8, z: -5.2, radius: 1.05 },
      { x: -8.2, z: -1.0, radius: 1.0 },
      { x: -2.8, z: -1.0, radius: 1.0 },
      { x: 2.8, z: -1.0, radius: 1.0 },
      { x: 8.2, z: -1.0, radius: 1.0 },
      { x: -6.2, z: 3.2, radius: 1.0 },
      { x: 0, z: 2.4, radius: 1.0 },
      { x: 6.2, z: 3.2, radius: 1.0 },
    ],
  },
  'tech-store': {
    minX: -10.5,
    maxX: 10.5,
    minZ: -8.5,
    maxZ: 8.5,
    spawn: [0, 5.4],
    exitPos: [0, 7.3],
    floorColor: '#eaeff6',
    floorAccentColor: '#dbeafe',
    wallColor: '#f8fafc',
    wainscotColor: '#e2e8f0',
    accentColor: '#3b82f6',
    obstacles: [
      { x: -6.2, z: -4.2, radius: 1.05 },
      { x: 0, z: -4.4, radius: 1.05 },
      { x: 6.2, z: -4.2, radius: 1.05 },
      { x: -6.2, z: 0.6, radius: 1.05 },
      { x: 0, z: 0.4, radius: 1.05 },
      { x: 6.2, z: 0.6, radius: 1.05 },
    ],
  },
  'hall-of-fame': {
    minX: -10.5,
    maxX: 10.5,
    minZ: -8.5,
    maxZ: 8.5,
    spawn: [0, 5.4],
    exitPos: [0, 7.3],
    floorColor: '#f3ede2',
    floorAccentColor: '#fef3c7',
    wallColor: '#fbf8f1',
    wainscotColor: '#e7dfd0',
    accentColor: '#f59e0b',
    obstacles: [
      { x: -6.2, z: -4.0, radius: 0.9 },
      { x: -2.1, z: -4.4, radius: 0.9 },
      { x: 2.1, z: -4.4, radius: 0.9 },
      { x: 6.2, z: -4.0, radius: 0.9 },
      { x: -5.4, z: 0.8, radius: 1.05 },
      { x: 5.4, z: 0.8, radius: 1.05 },
    ],
  },
  'open-source-hub': {
    minX: -10.5,
    maxX: 10.5,
    minZ: -8.5,
    maxZ: 8.5,
    spawn: [0, 5.4],
    exitPos: [0, 7.3],
    floorColor: '#e9f0ed',
    floorAccentColor: '#d1fae5',
    wallColor: '#f6faf8',
    wainscotColor: '#dce6e1',
    accentColor: '#10b981',
    obstacles: [
      { x: -4.6, z: -3.6, radius: 1.15 },
      { x: 4.6, z: -3.6, radius: 1.15 },
      { x: -5.8, z: 1.0, radius: 1.1 },
      { x: 0, z: 0.2, radius: 1.05 },
      { x: 5.8, z: 1.0, radius: 1.1 },
    ],
  },
  'research-library': {
    minX: -9.5,
    maxX: 9.5,
    minZ: -8.0,
    maxZ: 8.0,
    spawn: [0, 5.0],
    exitPos: [0, 6.8],
    floorColor: '#efe7db',
    floorAccentColor: '#fed7aa',
    wallColor: '#faf6ee',
    wainscotColor: '#e5dac8',
    accentColor: '#ea580c',
    obstacles: [
      { x: 0, z: -4.2, radius: 1.1 },
      { x: -4.6, z: -0.6, radius: 1.1 },
      { x: 4.6, z: -0.6, radius: 1.1 },
    ],
  },
  'campus-corner': {
    minX: -9.5,
    maxX: 9.5,
    minZ: -8.0,
    maxZ: 8.0,
    spawn: [0, 5.0],
    exitPos: [0, 6.8],
    floorColor: '#e8efed',
    floorAccentColor: '#ccfbf1',
    wallColor: '#f7faf9',
    wainscotColor: '#dce5e2',
    accentColor: '#0d9488',
    obstacles: [
      { x: -5.0, z: -3.4, radius: 1.05 },
      { x: 0, z: -4.0, radius: 1.05 },
      { x: 5.0, z: -3.4, radius: 1.05 },
    ],
  },
  'social-plaza': {
    minX: -11.0,
    maxX: 11.0,
    minZ: -7.5,
    maxZ: 7.5,
    spawn: [0, 4.6],
    exitPos: [0, 6.4],
    floorColor: '#e9eff5',
    floorAccentColor: '#e0f2fe',
    wallColor: '#f7f9fc',
    wainscotColor: '#dce4ee',
    accentColor: '#0284c7',
    obstacles: [
      { x: -7.2, z: -3.4, radius: 0.95 },
      { x: -3.6, z: -3.4, radius: 0.95 },
      { x: 0, z: -3.4, radius: 0.95 },
      { x: 3.6, z: -3.4, radius: 0.95 },
      { x: 7.2, z: -3.4, radius: 0.95 },
    ],
  },
};

export const PROJECT_BOOTH_COORDS: Array<[number, number]> = [
  [-6.8, -5.2], // AuditAI
  [0, -5.4], // WA-CRM Intelligence
  [6.8, -5.2], // VisionX-AI
  [-8.2, -1.0], // EventSphere
  [-2.8, -1.0], // RentWheels
  [2.8, -1.0], // TransferHub
  [8.2, -1.0], // WanderStay
  [-6.2, 3.2], // Zerodha Clone
  [0, 2.4], // EduLife
  [6.2, 3.2], // DreamNest AI
];

export const TECH_STATION_COORDS: Array<[number, number]> = [
  [-6.2, -4.2],
  [0, -4.4],
  [6.2, -4.2],
  [-6.2, 0.6],
  [0, 0.4],
  [6.2, 0.6],
];

export const HALL_TROPHY_COORDS: Array<[number, number]> = [
  [-6.2, -4.0],
  [-2.1, -4.4],
  [2.1, -4.4],
  [6.2, -4.0],
];

export const SOCIAL_KIOSK_COORDS: Array<[number, number]> = [
  [-7.2, -3.4],
  [-3.6, -3.4],
  [0, -3.4],
  [3.6, -3.4],
  [7.2, -3.4],
];

/**
 * Resolves interior player collisions against all 4 enclosed walls and exhibition furniture.
 */
export function resolveInteriorCollisions(
  targetX: number,
  targetZ: number,
  buildingId: BuildingId,
  radius: number = 0.58
): [number, number] {
  const layout = INTERIOR_LAYOUTS[buildingId];
  let x = Math.max(layout.minX + radius + 0.3, Math.min(layout.maxX - radius - 0.3, targetX));
  let z = Math.max(layout.minZ + radius + 0.3, Math.min(layout.maxZ - radius - 0.3, targetZ));

  for (let i = 0; i < layout.obstacles.length; i++) {
    const obs = layout.obstacles[i];
    const dx = x - obs.x;
    const dz = z - obs.z;
    const minDist = obs.radius + radius;
    const distSq = dx * dx + dz * dz;
    if (distSq < minDist * minDist) {
      if (distSq > 1e-6) {
        const dist = Math.sqrt(distSq);
        const overlap = minDist - dist;
        x += (dx / dist) * overlap;
        z += (dz / dist) * overlap;
      } else {
        z += minDist;
      }
    }
  }

  x = Math.max(layout.minX + radius + 0.3, Math.min(layout.maxX - radius - 0.3, x));
  z = Math.max(layout.minZ + radius + 0.3, Math.min(layout.maxZ - radius - 0.3, z));
  return [x, z];
}

export function getInteriorInteractiveTargets(buildingId: BuildingId): InteractiveTarget[] {
  const layout = INTERIOR_LAYOUTS[buildingId];
  const exitTarget: InteractiveTarget = {
    id: `exit-${buildingId}`,
    kind: 'interior-exit',
    position: [layout.exitPos[0], 0, layout.exitPos[1]],
    radius: 2.35,
    promptLabel: 'Exit to District',
    title: 'Exit Doorway',
    subtitle: "Return to Aman's Virtual World",
    accentColor: '#14b8a6',
    buildingId,
  };

  if (buildingId === 'project-showroom') {
    const projectTargets: InteractiveTarget[] = PROJECTS.map((proj, idx) => {
      const [px, pz] = PROJECT_BOOTH_COORDS[idx] ?? [0, 0];
      return {
        id: `booth-${proj.id}`,
        kind: 'project-booth',
        position: [px, 0, pz],
        radius: 2.55,
        promptLabel: `Inspect ${proj.name}`,
        title: proj.name,
        subtitle: proj.tagline,
        accentColor: proj.accentColor,
        buildingId,
        payloadId: proj.id,
      };
    });
    return [...projectTargets, exitTarget];
  }

  if (buildingId === 'tech-store') {
    const techTargets: InteractiveTarget[] = SKILL_CATEGORIES.map((cat, idx) => {
      const [sx, sz] = TECH_STATION_COORDS[idx] ?? [0, 0];
      return {
        id: `skill-${cat.id}`,
        kind: 'skill-station',
        position: [sx, 0, sz],
        radius: 2.55,
        promptLabel: `Explore ${cat.title}`,
        title: cat.title,
        subtitle: cat.subtitle,
        accentColor: cat.accentColor,
        buildingId,
        payloadId: cat.id,
      };
    });
    return [...techTargets, exitTarget];
  }

  if (buildingId === 'hall-of-fame') {
    const trophyTargets: InteractiveTarget[] = ACHIEVEMENTS.map((ach, idx) => {
      const [hx, hz] = HALL_TROPHY_COORDS[idx] ?? [0, 0];
      return {
        id: `trophy-${ach.id}`,
        kind: 'achievement-plaque',
        position: [hx, 0, hz],
        radius: 2.4,
        promptLabel: `Inspect ${ach.title}`,
        title: ach.title,
        subtitle: ach.issuerOrEvent,
        accentColor: '#f59e0b',
        buildingId,
        payloadId: ach.id,
      };
    });
    return [
      ...trophyTargets,
      {
        id: 'hall-certificates',
        kind: 'certificate-wall',
        position: [-5.4, 0, 0.8],
        radius: 2.45,
        promptLabel: `View Certifications (${CERTIFICATIONS.length})`,
        title: 'Verified Certifications',
        subtitle: 'MERN, AI, Infosys, MongoDB & Prompt Engineering',
        accentColor: '#d97706',
        buildingId,
        payloadId: 'certifications',
      },
      {
        id: 'hall-leadership',
        kind: 'leadership-board',
        position: [5.4, 0, 0.8],
        radius: 2.45,
        promptLabel: 'View Leadership Timeline',
        title: 'ISTE & Unstop Leadership',
        subtitle: 'Chitkara University Student Chapter Progression',
        accentColor: '#0d9488',
        buildingId,
        payloadId: 'leadership',
      },
      exitTarget,
    ];
  }

  if (buildingId === 'open-source-hub') {
    const pkgCoords: Array<[number, number]> = [
      [-4.6, -3.6],
      [4.6, -3.6],
    ];
    const repoCoords: Array<[number, number]> = [
      [-5.8, 1.0],
      [0, 0.2],
      [5.8, 1.0],
    ];
    const pkgTargets: InteractiveTarget[] = NPM_PACKAGES.map((pkg, idx) => ({
      id: `pkg-${pkg.name}`,
      kind: 'package-stand',
      position: [pkgCoords[idx][0], 0, pkgCoords[idx][1]],
      radius: 2.6,
      promptLabel: `Inspect npm: ${pkg.name}`,
      title: `npm package · ${pkg.name}`,
      subtitle: pkg.installCommand,
      accentColor: '#059669',
      buildingId,
      payloadId: pkg.name,
    }));
    const repoTargets: InteractiveTarget[] = OPEN_SOURCE_REPOS.map((repo, idx) => ({
      id: `repo-${repo.name}`,
      kind: 'repo-terminal',
      position: [repoCoords[idx][0], 0, repoCoords[idx][1]],
      radius: 2.5,
      promptLabel: `Inspect ${repo.name}`,
      title: repo.name,
      subtitle: `${repo.language} Repository`,
      accentColor: '#10b981',
      buildingId,
      payloadId: repo.name,
    }));
    return [...pkgTargets, ...repoTargets, exitTarget];
  }

  if (buildingId === 'research-library') {
    return [
      {
        id: 'research-edulife-wall',
        kind: 'research-display',
        position: [0, 0, -4.2],
        radius: 2.8,
        promptLabel: 'Read EduLife Publication',
        title: 'EduLife – AI Powered Voice Assistant',
        subtitle: 'Research Publication · Chitkara University TMG',
        accentColor: '#ea580c',
        buildingId,
        payloadId: 'edulife-research',
      },
      {
        id: 'research-reading-west',
        kind: 'research-display',
        position: [-4.6, 0, -0.6],
        radius: 2.5,
        promptLabel: 'Inspect Architecture Overview',
        title: 'Speech & NLP Pipeline',
        subtitle: 'Audio Capture to Intent Extraction',
        accentColor: '#d97706',
        buildingId,
        payloadId: 'edulife-research',
      },
      {
        id: 'research-reading-east',
        kind: 'research-display',
        position: [4.6, 0, -0.6],
        radius: 2.5,
        promptLabel: 'Open Full Publication & Repo',
        title: 'Publication & Source Code',
        subtitle: 'tmg.chitkara.edu.in & GitHub',
        accentColor: '#b45309',
        buildingId,
        payloadId: 'edulife-research',
      },
      exitTarget,
    ];
  }

  if (buildingId === 'campus-corner') {
    return [
      {
        id: 'campus-about-kiosk',
        kind: 'about-kiosk',
        position: [-5.0, 0, -3.4],
        radius: 2.5,
        promptLabel: 'Open About Me',
        title: 'About Aman Sharma',
        subtitle: 'B.E. CSE · Chitkara University HP',
        accentColor: '#0d9488',
        buildingId,
        payloadId: 'about',
      },
      {
        id: 'campus-education-wall',
        kind: 'education-wall',
        position: [0, 0, -4.0],
        radius: 2.6,
        promptLabel: 'View Education & CGPA',
        title: 'Chitkara University, HP',
        subtitle: 'B.E. Computer Science Engineering · 9.58/10',
        accentColor: '#0f766e',
        buildingId,
        payloadId: 'education',
      },
      {
        id: 'campus-leadership-board',
        kind: 'leadership-board',
        position: [5.0, 0, -3.4],
        radius: 2.5,
        promptLabel: 'View ISTE & Unstop Experience',
        title: 'Experience & Leadership',
        subtitle: 'ISTE President & Unstop Campus Ambassador',
        accentColor: '#14b8a6',
        buildingId,
        payloadId: 'experience',
      },
      exitTarget,
    ];
  }

  const plazaShops = SOCIAL_LINKS.filter((s) =>
    ['github', 'linkedin', 'leetcode', 'email', 'resume'].includes(s.id)
  );
  const socialTargets: InteractiveTarget[] = plazaShops.map((shop, idx) => {
    const [kx, kz] = SOCIAL_KIOSK_COORDS[idx] ?? [0, -3.4];
    return {
      id: `social-${shop.id}`,
      kind: 'social-shop',
      position: [kx, 0, kz],
      radius: 2.35,
      promptLabel: `Connect · ${shop.label}`,
      title: shop.label,
      subtitle: shop.handle,
      accentColor: shop.accentColor,
      buildingId,
      payloadId: shop.id,
    };
  });

  return [...socialTargets, exitTarget];
}
