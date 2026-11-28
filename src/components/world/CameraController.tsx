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

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = playerRef.current;
    const camState = cameraStateRef.current;

    if (!hasEntered) {
      const t = clock.elapsedTime * 0.12;
      desiredPos.current.set(Math.sin(t) * 28, 22, 34 + Math.cos(t) * 5);
      desiredTarget.current.set(0, 1.8, -2);
    } else if (activeInteriorId) {
      const room = INTERIOR_LAYOUTS[activeInteriorId];
      if (focusedExhibitPos) {
        desiredPos.current.set(
          focusedExhibitPos[0] + 2.4,
          4.8,
          Math.min(room.maxZ + 4.5, focusedExhibitPos[2] + 5.6)
        );
        desiredTarget.current.set(focusedExhibitPos[0], 1.25, focusedExhibitPos[2]);
      } else {
        const interiorDist = Math.max(10.5, Math.min(18.5, camState.distance * 0.62));
        const horizDist = interiorDist * Math.cos(camState.pitch);
        const vertHeight = interiorDist * Math.sin(camState.pitch) + 1.6;

        const camX = Math.max(
          room.minX - 2,
          Math.min(room.maxX + 2, p.x + Math.sin(camState.yaw) * horizDist)
        );
        const camZ = Math.max(
          room.minZ + 1.5,
          Math.min(room.maxZ + 6.5, p.z + Math.cos(camState.yaw) * horizDist)
        );

        desiredPos.current.set(camX, Math.max(5.5, vertHeight), camZ);
        desiredTarget.current.set(p.x, 1.25, p.z - 0.5);
      }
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
