import { BUILDINGS, WORLD_BOUNDS } from '../data/buildings';

export interface OrientedBoxCollider {
  id: string;
  x: number;
  z: number;
  halfWidth: number;
  halfDepth: number;
  rotationY: number;
}

export interface CircleCollider {
  id: string;
  x: number;
  z: number;
  radius: number;
}

export const BUILDING_COLLIDERS: OrientedBoxCollider[] = BUILDINGS.map((b) => ({
  id: b.id,
  x: b.position[0],
  z: b.position[2],
  halfWidth: b.colliderHalfExtents[0],
  halfDepth: b.colliderHalfExtents[1],
  rotationY: b.rotationY,
}));

export const PROP_CIRCLE_COLLIDERS: CircleCollider[] = [
  // Central fountain
  { id: 'central-fountain', x: 0, z: 0, radius: 2.85 },
  // District monument sign plinth (south-west plaza edge)
  { id: 'district-sign', x: -5.4, z: 9.2, radius: 1.55 },
  // Plaza benches
  { id: 'plaza-bench-nw', x: -6.8, z: -6.8, radius: 1.15 },
  { id: 'plaza-bench-ne', x: 6.8, z: -6.8, radius: 1.15 },
  { id: 'plaza-bench-sw', x: -7.5, z: 5.5, radius: 1.15 },
  { id: 'plaza-bench-se', x: 7.5, z: 5.5, radius: 1.15 },
  // Plaza accent trees
  { id: 'plaza-tree-1', x: -9.8, z: -1.8, radius: 0.9 },
  { id: 'plaza-tree-2', x: 9.8, z: -1.8, radius: 0.9 },
  { id: 'plaza-tree-3', x: -4.8, z: -9.4, radius: 0.9 },
  { id: 'plaza-tree-4', x: 4.8, z: -9.4, radius: 0.9 },
  // Outer landscape trees near paths
  { id: 'tree-n-w', x: -11.5, z: -21, radius: 0.9 },
  { id: 'tree-n-e', x: 11.5, z: -21, radius: 0.9 },
  { id: 'tree-w-mid', x: -15.5, z: -1.5, radius: 0.9 },
  { id: 'tree-e-mid', x: 15.5, z: -1.5, radius: 0.9 },
  { id: 'tree-s-w', x: -6.5, z: 21, radius: 0.9 },
  { id: 'tree-s-e', x: 6.5, z: 21, radius: 0.9 },
  // District props (bike racks, signpost, totem, café seating, waste bins)
  { id: 'bike-rack-n', x: -5.6, z: -18.8, radius: 0.9 },
  { id: 'bike-rack-sw', x: -9.2, z: 27.2, radius: 0.9 },
  { id: 'bike-rack-se', x: 6.8, z: 25.8, radius: 0.9 },
  { id: 'signpost-plaza', x: 4.1, z: 12.2, radius: 0.5 },
  { id: 'totem-entrance', x: -4.2, z: 32.5, radius: 1.1 },
  { id: 'cafe-1', x: 10.2, z: 24.2, radius: 0.95 },
  { id: 'cafe-2', x: 12.4, z: 22.0, radius: 0.95 },
  { id: 'bin-1', x: -3.4, z: 14.5, radius: 0.35 },
  { id: 'bin-2', x: 3.4, z: 24.5, radius: 0.35 },
  { id: 'bin-3', x: -11.2, z: -5.2, radius: 0.35 },
  { id: 'bin-4', x: 11.2, z: -5.2, radius: 0.35 },
  { id: 'bin-5', x: -8.6, z: 23.2, radius: 0.35 },
  { id: 'bin-6', x: 8.6, z: 23.2, radius: 0.35 },
];

export const PLAYER_RADIUS = 0.62;

/**
 * Resolves 2D XZ circle-vs-OBB, circle-vs-circle, and world-boundary collisions.
 * Mutates nothing; returns the clamped & depenetrated [x, z] position.
 */
export function resolveWorldCollisions(
  targetX: number,
  targetZ: number,
  radius: number = PLAYER_RADIUS
): [number, number] {
  let x = Math.max(WORLD_BOUNDS.minX + radius, Math.min(WORLD_BOUNDS.maxX - radius, targetX));
  let z = Math.max(WORLD_BOUNDS.minZ + radius, Math.min(WORLD_BOUNDS.maxZ - radius, targetZ));

  // Two solver iterations handle corner contacts cleanly
  for (let iter = 0; iter < 2; iter++) {
    // Oriented bounding boxes (buildings)
    for (let i = 0; i < BUILDING_COLLIDERS.length; i++) {
      const box = BUILDING_COLLIDERS[i];
      const dx = x - box.x;
      const dz = z - box.z;

      const cos = Math.cos(box.rotationY);
      const sin = Math.sin(box.rotationY);
      // Transform world delta into box-local space (matching Three.js Y-rotation)
      const localX = dx * cos - dz * sin;
      const localZ = dx * sin + dz * cos;

      const clampedX = Math.max(-box.halfWidth, Math.min(box.halfWidth, localX));
      const clampedZ = Math.max(-box.halfDepth, Math.min(box.halfDepth, localZ));

      const distX = localX - clampedX;
      const distZ = localZ - clampedZ;
      const distSq = distX * distX + distZ * distZ;

      if (distSq < radius * radius) {
        let pushLocalX = 0;
        let pushLocalZ = 0;

        if (distSq > 1e-6) {
          const dist = Math.sqrt(distSq);
          const overlap = radius - dist;
          pushLocalX = (distX / dist) * overlap;
          pushLocalZ = (distZ / dist) * overlap;
        } else {
          // Center is inside the box: push out along shallowest axis
          const penX = box.halfWidth - Math.abs(localX);
          const penZ = box.halfDepth - Math.abs(localZ);
          if (penX < penZ) {
            pushLocalX = (localX >= 0 ? 1 : -1) * (penX + radius);
          } else {
            pushLocalZ = (localZ >= 0 ? 1 : -1) * (penZ + radius);
          }
        }

        // Rotate push vector back to world space
        x += pushLocalX * cos + pushLocalZ * sin;
        z += -pushLocalX * sin + pushLocalZ * cos;
      }
    }

    // Circle colliders (fountain, trees, benches, signs)
    for (let i = 0; i < PROP_CIRCLE_COLLIDERS.length; i++) {
      const c = PROP_CIRCLE_COLLIDERS[i];
      const dx = x - c.x;
      const dz = z - c.z;
      const minDist = c.radius + radius;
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

    // Re-clamp to world bounds after push-outs
    x = Math.max(WORLD_BOUNDS.minX + radius, Math.min(WORLD_BOUNDS.maxX - radius, x));
    z = Math.max(WORLD_BOUNDS.minZ + radius, Math.min(WORLD_BOUNDS.maxZ - radius, z));
  }

  return [x, z];
}

/**
 * Checks whether a point is outside all solid obstacles (used to validate click-to-move destinations).
 */
export function isPointWalkable(x: number, z: number, margin: number = PLAYER_RADIUS): boolean {
  const [rx, rz] = resolveWorldCollisions(x, z, margin);
  const dx = rx - x;
  const dz = rz - z;
  return dx * dx + dz * dz < 0.04;
}
