import { useMemo } from 'react';
import * as THREE from 'three';

interface WindowBayProps {
  width: number;
  height: number;
  position: [number, number, number];
  tintColor?: string;
  emissiveColor?: string;
  emissiveIntensity?: number;
  mullions?: number;
  frameColor?: string;
}

/**
 * Framed architectural glass window with outer trim, sill, and mullions.
 */
export function WindowBay({
  width,
  height,
  position,
  tintColor = '#bae6fd',
  emissiveColor = '#38bdf8',
  emissiveIntensity = 0.16,
  mullions = 1,
  frameColor = '#1e293b',
}: WindowBayProps) {
  const frameMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: frameColor, roughness: 0.4, metalness: 0.5 }),
    [frameColor]
  );

  const mullionOffsets = useMemo(() => {
    if (mullions <= 0) return [];
    const arr: number[] = [];
    for (let i = 1; i <= mullions; i++) {
      arr.push(-width / 2 + (width * i) / (mullions + 1));
    }
    return arr;
  }, [mullions, width]);

  return (
    <group position={position}>
      {/* Glass pane */}
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          color={tintColor}
          emissive={emissiveColor}
          emissiveIntensity={emissiveIntensity}
          transparent
          opacity={0.36}
          roughness={0.08}
          metalness={0.3}
        />
      </mesh>
      {/* Top & bottom frame + sill */}
      <mesh position={[0, height / 2 + 0.04, 0.02]} material={frameMat}>
        <boxGeometry args={[width + 0.14, 0.09, 0.12]} />
      </mesh>
      <mesh position={[0, -height / 2 - 0.04, 0.04]} material={frameMat}>
        <boxGeometry args={[width + 0.18, 0.1, 0.16]} />
      </mesh>
      {/* Left & right jambs */}
      <mesh position={[-width / 2 - 0.04, 0, 0.02]} material={frameMat}>
        <boxGeometry args={[0.08, height, 0.12]} />
      </mesh>
      <mesh position={[width / 2 + 0.04, 0, 0.02]} material={frameMat}>
        <boxGeometry args={[0.08, height, 0.12]} />
      </mesh>
      {/* Vertical mullions */}
      {mullionOffsets.map((mx, idx) => (
        <mesh key={idx} position={[mx, 0, 0.015]} material={frameMat}>
          <boxGeometry args={[0.055, height, 0.08]} />
        </mesh>
      ))}
    </group>
  );
}

interface EntrancePortalProps {
  position: [number, number, number];
  width?: number;
  height?: number;
  accentColor?: string;
  frameColor?: string;
  isHighlighted?: boolean;
}

/**
 * Architectural double glass entrance with metallic frame, handles, and warm entry glow.
 */
export function EntrancePortal({
  position,
  width = 2.4,
  height = 3.1,
  accentColor = '#38bdf8',
  frameColor = '#1e293b',
  isHighlighted = false,
}: EntrancePortalProps) {
  const doorW = (width - 0.34) / 2;

  return (
    <group position={position}>
      {/* Outer portal surround */}
      <mesh position={[0, height / 2, 0]} castShadow>
        <boxGeometry args={[width, height, 0.18]} />
        <meshStandardMaterial color={frameColor} roughness={0.38} metalness={0.5} />
      </mesh>

      {/* Left & right glass door leaves */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * (doorW / 2 + 0.04), height / 2 - 0.12, 0.095]}>
          <mesh>
            <planeGeometry args={[doorW, height - 0.42]} />
            <meshStandardMaterial
              color="#e0f2fe"
              emissive={accentColor}
              emissiveIntensity={isHighlighted ? 0.32 : 0.12}
              transparent
              opacity={0.48}
              roughness={0.08}
              metalness={0.25}
            />
          </mesh>
          {/* Metallic push handle */}
          <mesh position={[-side * (doorW * 0.32), -0.15, 0.03]}>
            <boxGeometry args={[0.04, 0.48, 0.05]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Warm transom light bar above entrance */}
      <mesh position={[0, height - 0.12, 0.1]}>
        <boxGeometry args={[width - 0.3, 0.08, 0.06]} />
        <meshStandardMaterial
          color="#fef3c7"
          emissive="#fbbf24"
          emissiveIntensity={isHighlighted ? 1.1 : 0.65}
        />
      </mesh>

      {/* Subtle welcome mat */}
      <mesh position={[0, 0.02, 0.42]} receiveShadow>
        <boxGeometry args={[width * 0.86, 0.03, 0.55]} />
        <meshStandardMaterial color="#334155" roughness={0.9} />
      </mesh>
    </group>
  );
}

interface EntrancePlanterProps {
  position: [number, number, number];
  flowerColor?: string;
  scale?: number;
}

/**
 * Architectural stone planter box with stylized foliage and blossom accent.
 */
export function EntrancePlanter({
  position,
  flowerColor = '#fbbf24',
  scale = 1,
}: EntrancePlanterProps) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.85, 0.48, 0.85]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.72, 0.06, 0.72]} />
        <meshStandardMaterial color="#6b4f3b" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.78, 0]} castShadow>
        <dodecahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial color="#4f8f66" roughness={0.84} />
      </mesh>
      <mesh position={[0.14, 0.98, 0.1]}>
        <dodecahedronGeometry args={[0.15, 0]} />
        <meshStandardMaterial color={flowerColor} roughness={0.6} />
      </mesh>
      <mesh position={[-0.14, 0.92, -0.08]}>
        <dodecahedronGeometry args={[0.13, 0]} />
        <meshStandardMaterial color={flowerColor} roughness={0.6} />
      </mesh>
    </group>
  );
}

interface RooftopUtilityProps {
  position: [number, number, number];
  accentColor?: string;
}

/**
 * Miniature architectural rooftop louver unit / solar array for silhouette richness.
 */
export function RooftopUtility({ position, accentColor = '#38bdf8' }: RooftopUtilityProps) {
  return (
    <group position={position}>
      <mesh position={[0, 0.22, 0]} castShadow>
        <boxGeometry args={[1.6, 0.44, 1.1]} />
        <meshStandardMaterial color="#475569" roughness={0.55} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.47, 0]} rotation={[0.15, 0, 0]}>
        <boxGeometry args={[1.45, 0.06, 0.95]} />
        <meshStandardMaterial color="#1e293b" metalness={0.65} roughness={0.25} />
      </mesh>
      <mesh position={[0.62, 0.3, 0.56]}>
        <boxGeometry args={[0.18, 0.08, 0.04]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}
