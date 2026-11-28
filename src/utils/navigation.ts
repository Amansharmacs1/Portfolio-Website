import { BUILDINGS, type BuildingId } from '../data/buildings';
import { isPointWalkable, resolveWorldCollisions } from './collision';

export interface Waypoint {
  x: number;
  z: number;
}

/**
 * Generates a simple obstacle-aware 2D path between start and goal.
 * If the direct segment passes through the central fountain or a building,
 * routes cleanly around the central plaza ring before heading to the goal.
 */
export function computeNavigationPath(
  startX: number,
  startZ: number,
  goalX: number,
  goalZ: number
): Waypoint[] {
  const [safeGoalX, safeGoalZ] = resolveWorldCollisions(goalX, goalZ, 0.75);

  if (hasClearLineOfSight(startX, startZ, safeGoalX, safeGoalZ)) {
    return [{ x: safeGoalX, z: safeGoalZ }];
  }

  // Try routing via one of the plaza ring waypoints (radius ~6.2m around fountain)
  const ringCandidates: Waypoint[] = [
    { x: 0, z: 6.8 },
    { x: 0, z: -6.8 },
    { x: 6.8, z: 0 },
    { x: -6.8, z: 0 },
    { x: 5.2, z: 5.2 },
    { x: -5.2, z: 5.2 },
    { x: 5.2, z: -5.2 },
    { x: -5.2, z: -5.2 },
  ];

  let bestWaypoint: Waypoint | null = null;
  let bestDist = Infinity;

  for (const wp of ringCandidates) {
    if (!isPointWalkable(wp.x, wp.z, 0.7)) continue;
    if (
      hasClearLineOfSight(startX, startZ, wp.x, wp.z) &&
      hasClearLineOfSight(wp.x, wp.z, safeGoalX, safeGoalZ)
    ) {
      const d =
        Math.hypot(wp.x - startX, wp.z - startZ) +
        Math.hypot(safeGoalX - wp.x, safeGoalZ - wp.z);
      if (d < bestDist) {
        bestDist = d;
        bestWaypoint = wp;
      }
    }
  }

  if (bestWaypoint) {
    return [bestWaypoint, { x: safeGoalX, z: safeGoalZ }];
  }

  // Fallback: direct resolved goal (sliding collision handles grazing edges smoothly)
  return [{ x: safeGoalX, z: safeGoalZ }];
}

function hasClearLineOfSight(x0: number, z0: number, x1: number, z1: number): boolean {
  const dist = Math.hypot(x1 - x0, z1 - z0);
  const steps = Math.max(2, Math.ceil(dist / 0.9));
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const x = x0 + (x1 - x0) * t;
    const z = z0 + (z1 - z0) * t;
    if (!isPointWalkable(x, z, 0.65)) {
      return false;
    }
  }
  return true;
}

export function getBuildingById(id: BuildingId) {
  return BUILDINGS.find((b) => b.id === id);
}
