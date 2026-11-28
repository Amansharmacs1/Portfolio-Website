import { useRef, type ReactNode } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';

interface InteractiveObjectProps {
  position: [number, number, number];
  rotationY?: number;
  isActive: boolean;
  accentColor: string;
  ringRadius?: number;
  onInteract: () => void;
  wasDragRef?: React.MutableRefObject<boolean>;
  children: ReactNode;
}

/**
 * Reusable 3D exhibit/station wrapper that smoothly highlights only
 * when the player is within proximity, and supports direct click/tap.
 */
export function InteractiveObject({
  position,
  rotationY = 0,
  isActive,
  accentColor,
  ringRadius = 1.45,
  onInteract,
  wasDragRef,
  children,
}: InteractiveObjectProps) {
  const ringMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const beaconRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    if (ringMatRef.current) {
      const targetOpacity = isActive ? 0.65 + Math.sin(clock.elapsedTime * 4.5) * 0.18 : 0.14;
      ringMatRef.current.opacity = THREE.MathUtils.lerp(
        ringMatRef.current.opacity,
        targetOpacity,
        Math.min(1, dt * 10)
      );
    }
    if (beaconRef.current) {
      beaconRef.current.visible = isActive;
      if (isActive) {
        beaconRef.current.position.y = 2.85 + Math.sin(clock.elapsedTime * 3.8) * 0.14;
        beaconRef.current.rotation.y += dt * 1.8;
      }
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (wasDragRef?.current) return;
    onInteract();
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
  };

  return (
    <group
      position={position}
      rotation={[0, rotationY, 0]}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Subtle floor proximity halo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[ringRadius * 0.78, ringRadius, 32]} />
        <meshBasicMaterial
          ref={ringMatRef}
          color={accentColor}
          transparent
          opacity={0.14}
          depthWrite={false}
        />
      </mesh>

      {/* Active floating selection diamond indicator */}
      <mesh ref={beaconRef} position={[0, 2.85, 0]} visible={false}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.9}
          roughness={0.2}
        />
      </mesh>

      {children}
    </group>
  );
}
