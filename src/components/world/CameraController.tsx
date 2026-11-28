import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { BUILDINGS, WORLD_BOUNDS, type BuildingId } from '../../data/buildings';
import { INTERIOR_LAYOUTS } from '../../features/interiors/interiorLayouts';
import type { CameraRuntimeState, PlayerRuntimeState } from '../../types/district';
import { resolveWorldCollisions } from '../../utils/collision';

interface CameraControllerProps {
  playerRef: React.MutableRefObject<PlayerRuntimeState>;
  cameraStateRef: React.MutableRefObject<CameraRuntimeState>;
  selectedBuildingId: BuildingId | null;
  activeInteriorId: BuildingId | null;
  focusedExhibitPos: [number, number, number] | null;
  hasEntered: boolean;
  isOverview: boolean;
}

/**
 * Computes max ray multiplier t in (0, 1] such that origin + t * dir * length
 * stays strictly inside the room's safe interior box, preventing any wall or
 * ceiling clipping during full 360-degree camera orbit.
 */
function clipRayToBox(
  originX: number,
  originY: number,
  originZ: number,
  dirX: number,
  dirY: number,
  dirZ: number,
  length: number,
  minX: number,
  maxX: number,
  minY: number,
  maxY: number,
  minZ: number,
  maxZ: number
): number {
  let tMax = 1.0;
  const vx = dirX * length;
  const vy = dirY * length;
  const vz = dirZ * length;

  if (vx > 1e-5) tMax = Math.min(tMax, Math.max(0, maxX - originX) / vx);
  else if (vx < -1e-5) tMax = Math.min(tMax, Math.max(0, originX - minX) / -vx);

  if (vy > 1e-5) tMax = Math.min(tMax, Math.max(0, maxY - originY) / vy);
  else if (vy < -1e-5) tMax = Math.min(tMax, Math.max(0, originY - minY) / -vy);

  if (vz > 1e-5) tMax = Math.min(tMax, Math.max(0, maxZ - originZ) / vz);
  else if (vz < -1e-5) tMax = Math.min(tMax, Math.max(0, originZ - minZ) / -vz);

  return Math.max(0.12, Math.min(1.0, tMax));
}

export function CameraController({
  playerRef,
  cameraStateRef,
  selectedBuildingId,
  activeInteriorId,
  focusedExhibitPos,
  hasEntered,
  isOverview,
}: CameraControllerProps) {
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3(6, 20, 38));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.5, 10));
  const currentTarget = useRef(new THREE.Vector3(0, 1.5, 10));

  // Spherical orbit state for smooth 360-degree interior camera rotation
  const prevInteriorRef = useRef<BuildingId | null>(null);
  const interiorYawRef = useRef(0.16);
  const interiorPitchRef = useRef(0.38);
  const interiorArmRef = useRef(5.8);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = playerRef.current;
    const camState = cameraStateRef.current;

    if (activeInteriorId && prevInteriorRef.current !== activeInteriorId) {
      interiorYawRef.current = camState.yaw;
      interiorPitchRef.current = Math.max(0.24, Math.min(0.54, camState.pitch * 0.68));
      interiorArmRef.current = Math.max(4.6, Math.min(7.8, camState.distance * 0.26));
      currentTarget.current.set(p.x, 1.48, p.z);
    }
    prevInteriorRef.current = activeInteriorId;

    if (!hasEntered) {
      const t = clock.elapsedTime * 0.12;
      desiredPos.current.set(Math.sin(t) * 28, 22, 34 + Math.cos(t) * 5);
      desiredTarget.current.set(0, 1.8, -2);
    } else if (activeInteriorId) {
      const room = INTERIOR_LAYOUTS[activeInteriorId];
      if (focusedExhibitPos) {
        const fx = Math.max(
          room.minX + 1.25,
          Math.min(room.maxX - 1.25, focusedExhibitPos[0] + 1.4)
        );
        const fz = Math.max(
          room.minZ + 1.25,
          Math.min(room.maxZ - 1.25, focusedExhibitPos[2] + 3.8)
        );
        desiredPos.current.set(fx, 3.4, fz);
        desiredTarget.current.set(focusedExhibitPos[0], 1.25, focusedExhibitPos[2]);

        const posSmooth = 1 - Math.exp(-7.0 * dt);
        const targetSmooth = 1 - Math.exp(-8.5 * dt);
        camera.position.lerp(desiredPos.current, posSmooth);
        currentTarget.current.lerp(desiredTarget.current, targetSmooth);
        camera.lookAt(currentTarget.current);
        return;
      }

      // Smooth spherical 360° orbit centered cleanly on the player
      const targetX = p.x;
      const targetY = 1.48;
      const targetZ = p.z;

      const angleSmooth = 1 - Math.exp(-16.0 * dt);
      const yawDiff = Math.atan2(
        Math.sin(camState.yaw - interiorYawRef.current),
        Math.cos(camState.yaw - interiorYawRef.current)
      );
      interiorYawRef.current += yawDiff * angleSmooth;

      const desiredPitch = Math.max(0.22, Math.min(0.54, camState.pitch * 0.68));
      interiorPitchRef.current += (desiredPitch - interiorPitchRef.current) * angleSmooth;

      const desiredArm = Math.max(4.6, Math.min(7.8, camState.distance * 0.26));
      const cosP = Math.cos(interiorPitchRef.current);
      const dirX = Math.sin(interiorYawRef.current) * cosP;
      const dirY = Math.sin(interiorPitchRef.current);
      const dirZ = Math.cos(interiorYawRef.current) * cosP;

      // Safe margin keeps camera frustum strictly inside all 4 walls and below 5.92m ceiling beams
      // while remaining inside player collision bounds (room edge - 0.88m)
      const wallMargin = 0.72;
      const safeT = clipRayToBox(
        targetX,
        targetY,
        targetZ,
        dirX,
        dirY,
        dirZ,
        desiredArm,
        room.minX + wallMargin,
        room.maxX - wallMargin,
        1.55,
        5.15,
        room.minZ + wallMargin,
        room.maxZ - wallMargin
      );
      const safeArm = Math.max(1.5, desiredArm * safeT);

      // Pull in quickly near walls so the camera never clips; ease out smoothly in open space
      const armRate = safeArm < interiorArmRef.current ? 26.0 : 7.5;
      interiorArmRef.current += (safeArm - interiorArmRef.current) * (1 - Math.exp(-armRate * dt));

      const targetSmooth = 1 - Math.exp(-12.0 * dt);
      desiredTarget.current.set(targetX, targetY, targetZ);
      currentTarget.current.lerp(desiredTarget.current, targetSmooth);

      // Place camera directly on the spherical orbit arm with hard room boundary guard
      const finalX = Math.max(
        room.minX + 0.68,
        Math.min(room.maxX - 0.68, currentTarget.current.x + dirX * interiorArmRef.current)
      );
      const finalY = Math.max(
        1.55,
        Math.min(5.2, currentTarget.current.y + dirY * interiorArmRef.current)
      );
      const finalZ = Math.max(
        room.minZ + 0.68,
        Math.min(room.maxZ - 0.68, currentTarget.current.z + dirZ * interiorArmRef.current)
      );
      camera.position.set(finalX, finalY, finalZ);
      camera.lookAt(currentTarget.current);
      return;
    } else if (isOverview) {
      desiredPos.current.set(0, 39, 44);
      desiredTarget.current.set(0, 0.5, -1);
    } else if (selectedBuildingId) {
      const building = BUILDINGS.find((b) => b.id === selectedBuildingId);
      if (building) {
        desiredPos.current.set(...building.cameraView.position);
        desiredTarget.current.set(...building.cameraView.target);
      }
    } else {
      const horizDist = camState.distance * Math.cos(camState.pitch);
      const vertHeight = camState.distance * Math.sin(camState.pitch) + 1.8;

      let camX = p.x + Math.sin(camState.yaw) * horizDist;
      let camZ = p.z + Math.cos(camState.yaw) * horizDist;

      camX = Math.max(WORLD_BOUNDS.minX - 6, Math.min(WORLD_BOUNDS.maxX + 6, camX));
      camZ = Math.max(WORLD_BOUNDS.minZ - 6, Math.min(WORLD_BOUNDS.maxZ + 8, camZ));

      if (vertHeight < 9) {
        const [safeX, safeZ] = resolveWorldCollisions(camX, camZ, 1.4);
        camX = safeX;
        camZ = safeZ;
      }

      desiredPos.current.set(camX, Math.max(6.5, vertHeight), camZ);
      desiredTarget.current.set(p.x, 1.4, p.z);
    }

    const posSmooth = 1 - Math.exp(-6.0 * dt);
    const targetSmooth = 1 - Math.exp(-8.0 * dt);

    camera.position.lerp(desiredPos.current, posSmooth);
    currentTarget.current.lerp(desiredTarget.current, targetSmooth);
    camera.lookAt(currentTarget.current);
  });

  return null;
}
