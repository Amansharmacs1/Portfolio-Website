import type { ThreeEvent } from '@react-three/fiber';
import { useMemo } from 'react';
import * as THREE from 'three';

interface RoadsProps {
  onGroundClick: (x: number, z: number) => void;
  wasDragRef: React.MutableRefObject<boolean>;
}

interface RoadSegment {
  from: [number, number];
  to: [number, number];
  width: number;
}

const ROAD_SEGMENTS: RoadSegment[] = [
  // North Avenue (Central Plaza -> Open Source Hub)
  { from: [0, -10.5], to: [0, -21.5], width: 4.4 },
  // South Promenade (Central Plaza -> Entrance & South Districts)
  { from: [0, 10.5], to: [0, 36.5], width: 5.0 },
  // Northwest radial -> Tech Store
  { from: [-7.5, -5.5], to: [-17.5, -10.8], width: 3.6 },
  // Northeast radial -> Project Showroom
  { from: [7.5, -5.5], to: [17.5, -10.8], width: 4.0 },
  // West radial -> Hall of Fame
  { from: [-9.5, 2.5], to: [-18.5, 6.2], width: 3.6 },
  // East radial -> Research Library
  { from: [9.5, 2.5], to: [18.5, 6.2], width: 3.6 },
  // Southwest branch -> Campus Corner
  { from: [0, 20.5], to: [-11.5, 28.5], width: 3.6 },
  // Southeast branch -> Social Plaza street
  { from: [0, 20.5], to: [12.5, 28.5], width: 3.8 },
  // Social Plaza pedestrian promenade strip
  { from: [6.0, 29.8], to: [18.0, 20.2], width: 3.8 },
  // North-West to North connector
  { from: [-15.2, -7.8], to: [0, -19.5], width: 2.6 },
  // North-East to North connector
  { from: [14.5, -7.2], to: [0, -19.5], width: 2.6 },
  // West connector (Tech Store <-> Hall of Fame)
  { from: [-16.0, -7.5], to: [-17.0, 7.0], width: 2.6 },
  // East connector (Project Showroom <-> Research Library)
  { from: [15.5, -7.2], to: [17.0, 7.0], width: 2.6 },
];

export function Roads({ onGroundClick, wasDragRef }: RoadsProps) {
  const stoneMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#d8dee6', roughness: 0.88 }),
    []
  );
  const curbMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#b7c2d0', roughness: 0.82 }),
    []
  );
  const inlayMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.78 }),
    []
  );

  const handlePointerClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (wasDragRef.current) return;
    onGroundClick(e.point.x, e.point.z);
  };

  return (
    <group>
      {/* Base city ground plane & grass terrace */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.04, 0]}
        receiveShadow
        onClick={handlePointerClick}
      >
        <planeGeometry args={[180, 180]} />
        <meshStandardMaterial color="#cfe0c8" roughness={0.95} />
      </mesh>

      {/* District inner park lawn */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.02, 0]}
        receiveShadow
        onClick={handlePointerClick}
      >
        <planeGeometry args={[84, 80]} />
        <meshStandardMaterial color="#bed4b6" roughness={0.92} />
      </mesh>

      {/* Road segments + curbs */}
      {ROAD_SEGMENTS.map((seg, idx) => {
        const dx = seg.to[0] - seg.from[0];
        const dz = seg.to[1] - seg.from[1];
        const length = Math.hypot(dx, dz) + 1.4;
        const cx = (seg.from[0] + seg.to[0]) / 2;
        const cz = (seg.from[1] + seg.to[1]) / 2;
        const angle = Math.atan2(dx, dz);

        return (
          <group key={idx} position={[cx, 0, cz]} rotation={[0, angle, 0]}>
            {/* Curb / outer trim */}
            <mesh position={[0, 0.008, 0]} receiveShadow onClick={handlePointerClick}>
              <boxGeometry args={[seg.width + 0.55, 0.03, length + 0.4]} />
              <primitive object={curbMat} attach="material" />
            </mesh>
            {/* Walkable stone road */}
            <mesh position={[0, 0.02, 0]} receiveShadow onClick={handlePointerClick}>
              <boxGeometry args={[seg.width, 0.035, length]} />
              <primitive object={stoneMat} attach="material" />
            </mesh>
            {/* Subtle center architectural guide strip */}
            <mesh position={[0, 0.039, 0]} receiveShadow>
              <boxGeometry args={[0.16, 0.006, length - 0.8]} />
              <primitive object={inlayMat} attach="material" />
            </mesh>
          </group>
        );
      })}

      {/* Outer entrance welcome pad at South Promenade */}
      <mesh position={[0, 0.015, 36]} receiveShadow onClick={handlePointerClick}>
        <boxGeometry args={[10.5, 0.04, 4.5]} />
        <primitive object={stoneMat} attach="material" />
      </mesh>
    </group>
  );
}
