import { useRef, type ReactNode } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import type { BuildingConfig, BuildingId } from '../../data/buildings';

interface BuildingProps {
  config: BuildingConfig;
  isHovered: boolean;
  isSelected: boolean;
  wasDragRef: React.MutableRefObject<boolean>;
  onHover: (id: BuildingId | null, clientX?: number, clientY?: number) => void;
  onSelect: (id: BuildingId) => void;
  children: ReactNode;
}

export function Building({
  config,
  isHovered,
  isSelected,
  wasDragRef,
  onHover,
  onSelect,
  children,
}: BuildingProps) {
  const ringMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const [hw, hd] = config.colliderHalfExtents;

  useFrame(({ clock }) => {
    if (ringMatRef.current) {
      if (isSelected) {
        ringMatRef.current.opacity = 0.72 + Math.sin(clock.elapsedTime * 4.5) * 0.18;
      } else if (isHovered) {
        ringMatRef.current.opacity = 0.55;
      } else {
        ringMatRef.current.opacity = 0;
      }
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHover(config.id, e.clientX, e.clientY);
  };

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHover(config.id, e.clientX, e.clientY);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHover(null);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (wasDragRef.current) return;
    onSelect(config.id);
  };

  return (
    <group
      position={config.position}
      rotation={[0, config.rotationY, 0]}
      onPointerOver={handlePointerOver}
      onPointerMove={handlePointerMove}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      {/* Sidewalk apron under building */}
      <mesh position={[0, 0.04, 0.45]} receiveShadow>
        <boxGeometry args={[hw * 2 + 1.4, 0.08, hd * 2 + 2.2]} />
        <meshStandardMaterial color="#cfd7e2" roughness={0.85} />
      </mesh>

      {/* Hover / Selection glowing footprint outline */}
      <mesh position={[0, 0.09, 0.35]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[hw * 2 + 1.85, hd * 2 + 2.55]} />
        <meshBasicMaterial
          ref={ringMatRef}
          color={config.accentColor}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      {children}
    </group>
  );
}
