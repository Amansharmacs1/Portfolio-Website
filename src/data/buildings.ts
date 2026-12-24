export type BuildingId =
  | 'tech-store'
  | 'project-showroom'
  | 'hall-of-fame'
  | 'open-source-hub'
  | 'research-library'
  | 'campus-corner'
  | 'social-plaza'
  | 'coming-soon';

export interface BuildingConfig {
  id: BuildingId;
  name: string;
  signText: string;
  subtitle: string;
  category: string;
  description: string;
  position: [number, number, number];
  rotationY: number;
  /** Half-extents [halfWidth, halfDepth] in local XZ space for OBB collision */
  colliderHalfExtents: [number, number];
  /** Walkable approach point in front of the entrance (world XZ) */
  entryPoint: [number, number];
  /** Ideal camera position offset / target when inspecting the building */
  cameraView: {
    position: [number, number, number];
    target: [number, number, number];
  };
  accentColor: string;
  secondaryColor: string;
  mapLabel: string;
  /** Marks buildings still under construction (inspectable teaser modal, no interior yet) */
  isUnderConstruction?: boolean;
}

export const WORLD_BOUNDS = {
  minX: -42,
  maxX: 42,
  minZ: -40,
  maxZ: 40,
};

export const PLAYER_SPAWN: { position: [number, number, number]; rotationY: number } = {
  position: [0, 0, 15.5],
  rotationY: Math.PI,
};

export const BUILDINGS: BuildingConfig[] = [
  {
    id: 'open-source-hub',
    name: 'Open Source Hub',
    signText: 'OPEN SOURCE',
    subtitle: 'GitHub & Community Contributions',
    category: 'Innovation Center',
    description:
      'Glass-walled developer innovation center celebrating open-source repositories, packages, and collaborative engineering.',
    position: [0, 0, -27],
    rotationY: 0,
    colliderHalfExtents: [6.8, 4.4],
    entryPoint: [0, -19.5],
    cameraView: {
      position: [5.5, 9.5, -10.5],
      target: [0, 3.2, -26.5],
    },
    accentColor: '#10b981',
    secondaryColor: '#0f766e',
    mapLabel: 'OS',
  },
  {
    id: 'tech-store',
    name: 'Tech Store',
    signText: 'TECH STORE',
    subtitle: 'Technology & Skills',
    category: 'Flagship Retail',
    description:
      'Modern technology showroom featuring glass display bays and illuminated architectural fins for core stacks and tools.',
    position: [-22, 0, -14],
    rotationY: 0.55,
    colliderHalfExtents: [6.0, 4.2],
    entryPoint: [-15.2, -7.8],
    cameraView: {
      position: [-9.5, 9.0, -1.5],
      target: [-21.5, 2.8, -13.5],
    },
    accentColor: '#3b82f6',
    secondaryColor: '#1d4ed8',
    mapLabel: 'TS',
  },
  {
    id: 'project-showroom',
    name: 'Project Showroom',
    signText: 'PROJECT SHOWROOM',
    subtitle: 'Featured Software & Systems',
    category: 'Grand Exhibition',
    description:
      'The district’s signature two-tier architectural exhibition hall with panoramic glass galleries and cantilevered canopy.',
    position: [22, 0, -14],
    rotationY: -0.55,
    colliderHalfExtents: [7.5, 5.0],
    entryPoint: [14.5, -7.2],
    cameraView: {
      position: [8.5, 11.0, 0.5],
      target: [21.5, 3.8, -13.5],
    },
    accentColor: '#7c3aed',
    secondaryColor: '#4f46e5',
    mapLabel: 'PS',
  },
  {
    id: 'hall-of-fame',
    name: 'Hall of Fame',
    signText: 'HALL OF FAME',
    subtitle: 'Achievements & Leadership',
    category: 'District Museum',
    description:
      'Museum-grade colonnade pavilion accented in warm gold and amber, built to honor milestones, awards, and leadership.',
    position: [-24, 0, 7],
    rotationY: 1.15,
    colliderHalfExtents: [6.2, 4.3],
    entryPoint: [-15.8, 9.8],
    cameraView: {
      position: [-8.5, 9.0, 15.0],
      target: [-23.5, 3.0, 7.0],
    },
    accentColor: '#f59e0b',
    secondaryColor: '#d97706',
    mapLabel: 'HF',
  },
  {
    id: 'research-library',
    name: 'Research Library',
    signText: 'RESEARCH LIBRARY',
    subtitle: 'Publications & Academic Work',
    category: 'Research Pavilion',
    description:
      'Quiet academic sanctuary framed by architectural timber-and-slate louver fins and warm reading room illumination.',
    position: [24, 0, 7],
    rotationY: -1.15,
    colliderHalfExtents: [6.0, 4.3],
    entryPoint: [15.8, 9.8],
    cameraView: {
      position: [8.5, 9.0, 15.0],
      target: [23.5, 3.0, 7.0],
    },
    accentColor: '#ea580c',
    secondaryColor: '#b45309',
    mapLabel: 'RL',
  },
  {
    id: 'campus-corner',
    name: 'Campus Corner',
    signText: 'CAMPUS CORNER',
    subtitle: 'Education & Background',
    category: 'Academic Hall',
    description:
      'University-inspired pavilion with warm stone arches, courtyard benches, and a signature bell-tower silhouette.',
    position: [-16, 0, 25],
    rotationY: 0.72,
    colliderHalfExtents: [6.0, 4.2],
    entryPoint: [-9.8, 29.8],
    cameraView: {
      position: [-4.5, 8.8, 36.5],
      target: [-15.8, 2.8, 25.0],
    },
    accentColor: '#0d9488',
    secondaryColor: '#0f766e',
    mapLabel: 'CC',
  },
  {
    id: 'social-plaza',
    name: 'Social Plaza',
    signText: 'SOCIAL PLAZA',
    subtitle: 'GitHub · LinkedIn · LeetCode · Contact · Resume',
    category: 'Boutique Street',
    description:
      'A lively commercial street row housing five stylized mini-storefronts: GitHub, LinkedIn, LeetCode, Contact, and Resume.',
    position: [16, 0, 25],
    rotationY: -0.72,
    colliderHalfExtents: [7.8, 3.4],
    entryPoint: [9.8, 29.5],
    cameraView: {
      position: [4.5, 8.8, 36.8],
      target: [15.8, 2.3, 25.0],
    },
    accentColor: '#0284c7',
    secondaryColor: '#475569',
    mapLabel: 'SP',
  },
  {
    id: 'coming-soon',
    name: 'Something is Cooking',
    signText: 'SOMETHING IS COOKING',
    subtitle: 'New Store · Under Construction',
    category: 'Under Construction',
    description:
      'A brand-new store is actively being built here! The construction crew is framing steel, laying bricks, and welding up something exciting. Stop by soon for the grand opening.',
    position: [-17.8, 0, -30.8],
    rotationY: 0.32,
    colliderHalfExtents: [5.5, 3.6],
    entryPoint: [-15.8, -24.9],
    cameraView: {
      position: [-7.3, 8.6, -16.2],
      target: [-17.8, 3.4, -30.4],
    },
    accentColor: '#eab308',
    secondaryColor: '#334155',
    mapLabel: 'WIP',
    isUnderConstruction: true,
  },
];

export const SOCIAL_SHOPS = [
  { label: 'GitHub', accent: '#1e293b', awning: '#334155' },
  { label: 'LinkedIn', accent: '#0284c7', awning: '#0369a1' },
  { label: 'LeetCode', accent: '#ea580c', awning: '#c2410c' },
  { label: 'CONTACT', accent: '#0d9488', awning: '#0f766e' },
  { label: 'RESUME', accent: '#6366f1', awning: '#4f46e5' },
] as const;
