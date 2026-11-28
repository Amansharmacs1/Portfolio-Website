import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { BUILDINGS, WORLD_BOUNDS, type BuildingId } from '../../data/buildings';
import type { CameraRuntimeState, PlayerRuntimeState } from '../../types/district';
import { resolveWorldCollisions } from '../../utils/collision';

interface CameraControllerProps {
  playerRef: React.MutableRefObject<PlayerRuntimeState>;
  cameraStateRef: React.MutableRefObject<CameraRuntimeState>;
  selectedBuildingId: BuildingId | null;
  hasEntered: boolean;
  isOverview: boolean;
}

export function CameraController({
  playerRef,
  cameraStateRef,
  selectedBuildingId,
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
      // Gentle scenic showcase orbit before clicking ENTER DISTRICT
      const t = clock.elapsedTime * 0.12;
      desiredPos.current.set(Math.sin(t) * 28, 22, 34 + Math.cos(t) * 5);
      desiredTarget.current.set(0, 1.8, -2);
    } else if (isOverview) {
      // Elevated panoramic district overview
      desiredPos.current.set(0, 39, 44);
      desiredTarget.current.set(0, 0.5, -1);
    } else if (selectedBuildingId) {
      const building = BUILDINGS.find((b) => b.id === selectedBuildingId);
      if (building) {
        desiredPos.current.set(...building.cameraView.position);
        desiredTarget.current.set(...building.cameraView.target);
      }
    } else {
      // Third-person isometric three-quarter follow camera
      const horizDist = camState.distance * Math.cos(camState.pitch);
      const vertHeight = camState.distance * Math.sin(camState.pitch) + 1.8;

      let camX = p.x + Math.sin(camState.yaw) * horizDist;
      let camZ = p.z + Math.cos(camState.yaw) * horizDist;

      // Clamp camera inside outer bounds & push away from building footprints to prevent clipping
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

    const posSmooth = 1 - Math.exp(-5.5 * dt);
    const targetSmooth = 1 - Math.exp(-7.5 * dt);

    camera.position.lerp(desiredPos.current, posSmooth);
    currentTarget.current.lerp(desiredTarget.current, targetSmooth);
    camera.lookAt(currentTarget.current);
  });

  return null;
}
