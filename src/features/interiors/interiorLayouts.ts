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
  wallColor: string;
  accentColor: string;
  obstacles: Array<{ x: number; z: number; radius: number }>;
}

export const INTERIOR_LAYOUTS: Record<BuildingId, InteriorBounds> = {
  'project-showroom': {
    minX: -12.2,
    maxX: 12.2,
    minZ: -9.2,
    maxZ: 9.2,
    spawn: [0, 6.8],
    exitPos: [0, 8.2],
    floorColor: '#ece8f6',
    wallColor: '#f6f4fa',
    accentColor: '#7c3aed',
    obstacles: [
      { x: -5.2, z: -4.2, radius: 1.05 },
      { x: 0, z: -4.8, radius: 1.15 },
      { x: 5.2, z: -4.2, radius: 1.05 },
      { x: -7.8, z: 0.4, radius: 0.95 },
      { x: -3.0, z: 0.8, radius: 0.95 },
      { x: 3.0, z: 0.8, radius: 0.95 },
      { x: 7.8, z: 0.4, radius: 0.95 },
      { x: 0, z: 3.4, radius: 0.95 },
    ],
  },
  'tech-store': {
    minX: -10.2,
    maxX: 10.2,
    minZ: -7.4,
    maxZ: 7.4,
    spawn: [0, 5.4],
    exitPos: [0, 6.6],
    floorColor: '#e8eff7',
    wallColor: '#f5f8fc',
    accentColor: '#3b82f6',
    obstacles: [
      { x: -6.4, z: -3.8, radius: 0.9 },
      { x: -2.2, z: -4.2, radius: 0.9 },
      { x: 2.2, z: -4.2, radius: 0.9 },
      { x: 6.4, z: -3.8, radius: 0.9 },
      { x: -4.8, z: 0.6, radius: 0.9 },
      { x: 0, z: -0.2, radius: 0.95 },
      { x: 4.8, z: 0.6, radius: 0.9 },
    ],
  },
  'hall-of-fame': {
    minX: -10.2,
    maxX: 10.2,
    minZ: -7.4,
    maxZ: 7.4,
    spawn: [0, 5.4],
    exitPos: [0, 6.6],
    floorColor: '#f3ede1',
    wallColor: '#faf6ee',
    accentColor: '#f59e0b',
    obstacles: [
      { x: -6.0, z: -3.2, radius: 0.85 },
      { x: -2.0, z: -3.6, radius: 0.85 },
      { x: 2.0, z: -3.6, radius: 0.85 },
      { x: 6.0, z: -3.2, radius: 0.85 },
      { x: -4.5, z: 1.0, radius: 0.9 },
      { x: 4.5, z: 1.0, radius: 0.9 },
    ],
  },
  'open-source-hub': {
    minX: -10.2,
    maxX: 10.2,
    minZ: -7.4,
    maxZ: 7.4,
    spawn: [0, 5.4],
    exitPos: [0, 6.6],
    floorColor: '#e7f2ee',
    wallColor: '#f3f9f7',
    accentColor: '#10b981',
    obstacles: [
      { x: -5.4, z: -3.8, radius: 0.95 },
      { x: 0, z: -4.2, radius: 0.95 },
      { x: 5.4, z: -3.8, radius: 0.95 },
      { x: -4.2, z: 0.8, radius: 0.95 },
      { x: 4.2, z: 0.8, radius: 0.95 },
      { x: 0, z: 0.2, radius: 0.9 },
    ],
  },
  'research-library': {
    minX: -9.2,
    maxX: 9.2,
    minZ: -6.8,
    maxZ: 6.8,
    spawn: [0, 5.0],
    exitPos: [0, 6.0],
    floorColor: '#efe7db',
    wallColor: '#faf5ed',
    accentColor: '#ea580c',
    obstacles: [
      { x: 0, z: -3.8, radius: 1.1 },
      { x: -4.8, z: -1.6, radius: 0.95 },
      { x: 4.8, z: -1.6, radius: 0.95 },
      { x: -4.6, z: 1.8, radius: 0.85 },
      { x: 4.6, z: 1.8, radius: 0.85 },
    ],
  },
  'campus-corner': {
    minX: -9.2,
    maxX: 9.2,
    minZ: -6.8,
    maxZ: 6.8,
    spawn: [0, 5.0],
    exitPos: [0, 6.0],
    floorColor: '#e8efed',
    wallColor: '#f6f8f7',
    accentColor: '#0d9488',
    obstacles: [
      { x: -4.8, z: -3.0, radius: 0.95 },
      { x: 0, z: -3.6, radius: 0.95 },
      { x: 4.8, z: -3.0, radius: 0.95 },
      { x: 0, z: 0.8, radius: 0.85 },
    ],
  },
  'social-plaza': {
    minX: -10.8,
    maxX: 10.8,
    minZ: -6.4,
    maxZ: 6.4,
    spawn: [0, 4.6],
    exitPos: [0, 5.6],
    floorColor: '#e8eff5',
    wallColor: '#f5f8fc',
    accentColor: '#0284c7',
    obstacles: [
      { x: -7.2, z: -3.2, radius: 0.85 },
      { x: -3.6, z: -3.2, radius: 0.85 },
      { x: 0, z: -3.2, radius: 0.85 },
      { x: 3.6, z: -3.2, radius: 0.85 },
      { x: 7.2, z: -3.2, radius: 0.85 },
    ],
  },
};

export const PROJECT_BOOTH_COORDS: Array<[number, number]> = [
  [-5.2, -4.2], // AuditAI (Featured)
  [0, -4.8], // VisionX-AI (Featured)
  [5.2, -4.2], // EventSphere (Featured)
  [-7.8, 0.4], // WanderStay
  [-3.0, 0.8], // RentWheels
  [3.0, 0.8], // TransferHub
  [7.8, 0.4], // Zerodha Clone
  [0, 3.4], // EDULIFE
];

export const TECH_STATION_COORDS: Array<[number, number]> = [
  [-6.4, -3.8],
  [-2.2, -4.2],
  [2.2, -4.2],
  [6.4, -3.8],
  [-4.8, 0.6],
  [0, -0.2],
  [4.8, 0.6],
];

export const HALL_TROPHY_COORDS: Array<[number, number]> = [
  [-6.0, -3.2],
  [-2.0, -3.6],
  [2.0, -3.6],
  [6.0, -3.2],
];

export const SOCIAL_KIOSK_COORDS: Array<[number, number]> = [
  [-7.2, -3.2],
  [-3.6, -3.2],
  [0, -3.2],
  [3.6, -3.2],
  [7.2, -3.2],
];

/**
 * Resolves interior player collisions against room boundaries and exhibits.
 */
export function resolveInteriorCollisions(
  targetX: number,
  targetZ: number,
  buildingId: BuildingId,
  radius: number = 0.58
): [number, number] {
  const layout = INTERIOR_LAYOUTS[buildingId];
  let x = Math.max(layout.minX + radius, Math.min(layout.maxX - radius, targetX));
  let z = Math.max(layout.minZ + radius, Math.min(layout.maxZ - radius, targetZ));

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

  x = Math.max(layout.minX + radius, Math.min(layout.maxX - radius, x));
  z = Math.max(layout.minZ + radius, Math.min(layout.maxZ - radius, z));
  return [x, z];
}

/**
 * Builds the proximity interaction targets for whichever building interior is currently active.
 */
export function getInteriorInteractiveTargets(buildingId: BuildingId): InteractiveTarget[] {
  const layout = INTERIOR_LAYOUTS[buildingId];
  const exitTarget: InteractiveTarget = {
    id: `exit-${buildingId}`,
    kind: 'interior-exit',
    position: [layout.exitPos[0], 0, layout.exitPos[1]],
    radius: 2.3,
    promptLabel: 'Exit to District',
    title: 'Exit Doorway',
    subtitle: "Return to Aman's Developer District",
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
        promptLabel: `View ${proj.name}`,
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
        radius: 2.45,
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
        position: [-4.5, 0, 1.0],
        radius: 2.4,
        promptLabel: `View Certifications (${CERTIFICATIONS.length})`,
        title: 'Verified Certifications Wall',
        subtitle: 'MERN, MongoDB, Infosys & Prompt Engineering',
        accentColor: '#d97706',
        buildingId,
        payloadId: 'certifications',
      },
      {
        id: 'hall-leadership',
        kind: 'leadership-board',
        position: [4.5, 0, 1.0],
        radius: 2.4,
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
    const repoCoords: Array<[number, number]> = [
      [-5.4, -3.8],
      [0, -4.2],
      [5.4, -3.8],
    ];
    const pkgCoords: Array<[number, number]> = [
      [-4.2, 0.8],
      [4.2, 0.8],
    ];
    const repoTargets: InteractiveTarget[] = OPEN_SOURCE_REPOS.map((repo, idx) => ({
      id: `repo-${repo.name}`,
      kind: 'repo-terminal',
      position: [repoCoords[idx][0], 0, repoCoords[idx][1]],
      radius: 2.45,
      promptLabel: `Inspect ${repo.name}`,
      title: repo.name,
      subtitle: `${repo.language} Repository`,
      accentColor: '#10b981',
      buildingId,
      payloadId: repo.name,
    }));
    const pkgTargets: InteractiveTarget[] = NPM_PACKAGES.map((pkg, idx) => ({
      id: `pkg-${pkg.name}`,
      kind: 'package-stand',
      position: [pkgCoords[idx][0], 0, pkgCoords[idx][1]],
      radius: 2.45,
      promptLabel: `Inspect npm: ${pkg.name}`,
      title: `npm package · ${pkg.name}`,
      subtitle: pkg.installCommand,
      accentColor: '#059669',
      buildingId,
      payloadId: pkg.name,
    }));
    return [
      ...repoTargets,
      ...pkgTargets,
      {
        id: 'github-hub-terminal',
        kind: 'repo-terminal',
        position: [0, 0, 0.2],
        radius: 2.35,
        promptLabel: 'Open GitHub Ecosystem',
        title: 'GitHub · @amansharmacs1',
        subtitle: 'All repositories & published npm packages',
        accentColor: '#14b8a6',
        buildingId,
        payloadId: 'github-profile',
      },
      exitTarget,
    ];
  }

  if (buildingId === 'research-library') {
    return [
      {
        id: 'research-edulife-wall',
        kind: 'research-display',
        position: [0, 0, -3.8],
        radius: 2.8,
        promptLabel: 'Read EDULIFE Research',
        title: 'EDULIFE — AI Voice Assistant',
        subtitle: 'Applied AI Research & Technical Exploration',
        accentColor: '#ea580c',
        buildingId,
        payloadId: 'edulife-research',
      },
      {
        id: 'research-reading-west',
        kind: 'research-display',
        position: [-4.8, 0, -1.6],
        radius: 2.45,
        promptLabel: 'Inspect NLP & Speech Pipeline',
        title: 'Speech & NLP Architecture',
        subtitle: 'Python Voice Processing & Spline 3D UI',
        accentColor: '#d97706',
        buildingId,
        payloadId: 'edulife-research',
      },
      {
        id: 'research-reading-east',
        kind: 'research-display',
        position: [4.8, 0, -1.6],
        radius: 2.45,
        promptLabel: 'View Research Documentation',
        title: 'Technical Documentation & Repo',
        subtitle: 'EDULIFE Source & Capabilities',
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
        position: [-4.8, 0, -3.0],
        radius: 2.5,
        promptLabel: 'Open About Me',
        title: 'About Aman Sharma',
        subtitle: 'CSE Undergraduate & Full-Stack Developer',
        accentColor: '#0d9488',
        buildingId,
        payloadId: 'about',
      },
      {
        id: 'campus-education-wall',
        kind: 'education-wall',
        position: [0, 0, -3.6],
        radius: 2.6,
        promptLabel: 'View Education & CGPA',
        title: 'Chitkara University, HP',
        subtitle: 'B.E. CSE · CGPA 9.58 / 10',
        accentColor: '#0f766e',
        buildingId,
        payloadId: 'education',
      },
      {
        id: 'campus-leadership-board',
        kind: 'leadership-board',
        position: [4.8, 0, -3.0],
        radius: 2.5,
        promptLabel: 'View Journey & Leadership',
        title: 'ISTE & Unstop Experience',
        subtitle: 'Campus Leadership & Timeline',
        accentColor: '#14b8a6',
        buildingId,
        payloadId: 'experience',
      },
      exitTarget,
    ];
  }

  // social-plaza
  const plazaShops = SOCIAL_LINKS.filter((s) =>
    ['github', 'linkedin', 'leetcode', 'email', 'resume'].includes(s.id)
  );
  const socialTargets: InteractiveTarget[] = plazaShops.map((shop, idx) => {
    const [kx, kz] = SOCIAL_KIOSK_COORDS[idx] ?? [0, -3.2];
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
