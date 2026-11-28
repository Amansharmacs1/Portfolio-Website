import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type * as THREE from 'three';
import type { PlayerRuntimeState } from '../../types/district';
import { Character } from './Character';

interface PlayerProps {
  playerStateRef: React.MutableRefObject<PlayerRuntimeState>;
  playerGroupRef: React.MutableRefObject<THREE.Group | null>;
  stepMovement: (delta: number) => void;
}

export function Player({ playerStateRef, playerGroupRef, stepMovement }: PlayerProps) {
  const markerRingRef = useRef<THREE.Mesh>(null);
  const markerInnerRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }, delta) => {
    stepMovement(delta);

    const p = playerStateRef.current;
    if (playerGroupRef.current) {
      playerGroupRef.current.position.set(p.x, 0, p.z);
      playerGroupRef.current.rotation.y = p.rotationY;
    }

    if (markerRingRef.current && markerInnerRef.current) {
      if (p.targetMarker) {
        markerRingRef.current.visible = true;
        markerInnerRef.current.visible = true;
        markerRingRef.current.position.set(p.targetMarker.x, 0.05, p.targetMarker.z);
        markerInnerRef.current.position.set(p.targetMarker.x, 0.06, p.targetMarker.z);
        const pulse = 1 + Math.sin(clock.elapsedTime * 6) * 0.16;
        markerRingRef.current.scale.set(pulse, pulse, 1);
      } else {
        markerRingRef.current.visible = false;
        markerInnerRef.current.visible = false;
      }
    }
  });

  return (
    <>
      <group
        ref={playerGroupRef}
        position={[playerStateRef.current.x, 0, playerStateRef.current.z]}
        rotation={[0, playerStateRef.current.rotationY, 0]}
      >
        <Character isMovingRef={playerStateRef} />
      </group>

      {/* Click-to-move destination indicator */}
      <mesh ref={markerRingRef} rotation={[-Math.PI / 2, 0, 0]} visible={false}>
        <ringGeometry args={[0.45, 0.62, 28]} />
        <meshBasicMaterial color="#0d9488" transparent opacity={0.85} depthWrite={false} />
      </mesh>
      <mesh ref={markerInnerRef} rotation={[-Math.PI / 2, 0, 0]} visible={false}>
        <circleGeometry args={[0.2, 20]} />
        <meshBasicMaterial color="#14b8a6" transparent opacity={0.65} depthWrite={false} />
      </mesh>
    </>
  );
}
