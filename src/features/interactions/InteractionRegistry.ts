import { BUILDINGS, type BuildingId } from '../../data/buildings';

export type InteractionKind =
  | 'building-entry'
  | 'interior-exit'
  | 'landmark'
  | 'project-booth'
  | 'skill-station'
  | 'achievement-plaque'
  | 'certificate-wall'
  | 'leadership-board'
  | 'repo-terminal'
  | 'package-stand'
  | 'research-display'
  | 'about-kiosk'
  | 'education-wall'
  | 'social-shop';

export interface InteractiveTarget {
  id: string;
  kind: InteractionKind;
  position: [number, number, number];
  radius: number;
  promptLabel: string;
  title: string;
  subtitle?: string;
  accentColor: string;
  buildingId?: BuildingId;
  payloadId?: string;
}

/**
 * Exterior interactive targets (building entrances + plaza landmarks).
 */
export const EXTERIOR_INTERACTIVE_TARGETS: InteractiveTarget[] = [
  ...BUILDINGS.map((b) => ({
    id: `enter-${b.id}`,
    kind: 'building-entry' as const,
    position: [b.entryPoint[0], 0, b.entryPoint[1]] as [number, number, number],
    radius: 3.1,
    promptLabel: b.isUnderConstruction ? 'Check Construction Site' : `Enter ${b.name}`,
    title: b.name,
    subtitle: b.subtitle,
    accentColor: b.accentColor,
    buildingId: b.id,
  })),
  {
    id: 'landmark-welcome-monument',
    kind: 'landmark',
    position: [-5.4, 0, 9.2],
    radius: 3.0,
    promptLabel: 'Read District Guide',
    title: "Aman's Virtual World",
    subtitle: 'Central Plaza Welcome Monument',
    accentColor: '#14b8a6',
    payloadId: 'welcome-monument',
  },
  {
    id: 'landmark-central-fountain',
    kind: 'landmark',
    position: [0, 0, 0],
    radius: 4.1,
    promptLabel: 'Inspect Central Plaza',
    title: 'Central Plaza Fountain',
    subtitle: 'District Landmark & Hub',
    accentColor: '#38bdf8',
    payloadId: 'central-fountain',
  },
];
