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
  // North-West construction site spur (North Avenue -> Something is Cooking)
  { from: [0, -19.5], to: [-15.8, -24.9], width: 2.3 },
];

const LANDSCAPED_LAWN_PATCHES: Array<{
  pos: [number, number];
  size: [number, number];
  rotY?: number;
  color: string;
}> = [
  // Corner frosted snow-drift meadow zones (completely flat & walkable)
  { pos: [-29, -28], size: [18, 16], color: '#eaf1f6' },
  { pos: [29, -28], size: [18, 16], color: '#eaf1f6' },
  { pos: [-31, 28], size: [16, 18], color: '#e6eff4' },
  { pos: [31, 28], size: [16, 18], color: '#e6eff4' },
  // Mid-district snow-kissed winter lawns
  { pos: [-11, -15.5], size: [7.5, 6.5], rotY: 0.25, color: '#e3ecf1' },
  { pos: [11, -15.5], size: [7.5, 6.5], rotY: -0.25, color: '#e3ecf1' },
  { pos: [-13.5, 0], size: [6.5, 8.5], color: '#dfeaef' },
  { pos: [13.5, 0], size: [6.5, 8.5], color: '#dfeaef' },
  { pos: [-7.5, 16.5], size: [7.2, 6.4], color: '#e8f0f5' },
  { pos: [7.5, 16.5], size: [7.2, 6.4], color: '#e8f0f5' },
];

export function Roads({ onGroundClick, wasDragRef }: RoadsProps) {
  const stoneMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#dde2ea', roughness: 0.86 }),
    []
  );
  const stoneAltMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#cfd6e1', roughness: 0.84 }),
    []
  );
  const curbMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#e8eef5', roughness: 0.85 }),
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
      {/* Outer horizon frosted winter meadow */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.05, 0]}
        receiveShadow
        onClick={handlePointerClick}
      >
        <planeGeometry args={[210, 210]} />
        <meshStandardMaterial color="#dce6ec" roughness={0.96} />
      </mesh>

      {/* District inner snow-dusted park lawn */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.02, 0]}
        receiveShadow
        onClick={handlePointerClick}
      >
        <planeGeometry args={[84, 80]} />
        <meshStandardMaterial color="#d4e1e6" roughness={0.93} />
      </mesh>

      {/* Subtle landscaped grass variation zones */}
      {LANDSCAPED_LAWN_PATCHES.map((patch, idx) => (
        <mesh
          key={idx}
          rotation={[-Math.PI / 2, 0, patch.rotY ?? 0]}
          position={[patch.pos[0], -0.008, patch.pos[1]]}
          receiveShadow
          onClick={handlePointerClick}
        >
          <planeGeometry args={patch.size} />
          <meshStandardMaterial color={patch.color} roughness={0.92} />
        </mesh>
      ))}

      {/* Road segments + curbs + subtle stone cross-bands */}
      {ROAD_SEGMENTS.map((seg, idx) => {
        const dx = seg.to[0] - seg.from[0];
        const dz = seg.to[1] - seg.from[1];
        const length = Math.hypot(dx, dz) + 1.4;
        const cx = (seg.from[0] + seg.to[0]) / 2;
        const cz = (seg.from[1] + seg.to[1]) / 2;
        const angle = Math.atan2(dx, dz);

        return (
          <group key={idx} position={[cx, 0, cz]} rotation={[0, angle, 0]}>
            {/* Outer curb border */}
            <mesh position={[0, 0.008, 0]} receiveShadow onClick={handlePointerClick}>
              <boxGeometry args={[seg.width + 0.62, 0.03, length + 0.45]} />
              <primitive object={curbMat} attach="material" />
            </mesh>
            {/* Walkable stone pavement */}
            <mesh position={[0, 0.02, 0]} receiveShadow onClick={handlePointerClick}>
              <boxGeometry args={[seg.width, 0.035, length]} />
              <primitive object={stoneMat} attach="material" />
            </mesh>
            {/* Subtle center architectural guide strip */}
            <mesh position={[0, 0.039, 0]} receiveShadow>
              <boxGeometry args={[0.16, 0.006, length - 0.8]} />
              <primitive object={inlayMat} attach="material" />
            </mesh>
            {/* Transverse stone joint lines for miniature paving feel */}
            {idx < 2 &&
              [-0.32, 0, 0.32].map((t, j) => (
                <mesh key={j} position={[0, 0.04, t * length]} receiveShadow>
                  <boxGeometry args={[seg.width - 0.3, 0.005, 0.24]} />
                  <primitive object={stoneAltMat} attach="material" />
                </mesh>
              ))}
          </group>
        );
      })}

      {/* Crosswalk stone thresholds where North & South avenues enter Central Plaza */}
      {[-11.8, 11.8].map((zPos, idx) => (
        <group key={idx} position={[0, 0.042, zPos]}>
          {[-1.5, -0.5, 0.5, 1.5].map((xOff, sIdx) => (
            <mesh key={sIdx} position={[xOff, 0, 0]} receiveShadow>
              <boxGeometry args={[0.52, 0.008, 1.05]} />
              <meshStandardMaterial color="#f1f5f9" roughness={0.75} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Outer entrance welcome courtyard at South Promenade */}
      <mesh position={[0, 0.015, 36]} receiveShadow onClick={handlePointerClick}>
        <boxGeometry args={[11.2, 0.04, 4.8]} />
        <primitive object={stoneAltMat} attach="material" />
      </mesh>
      <mesh position={[0, 0.038, 36]} receiveShadow onClick={handlePointerClick}>
        <boxGeometry args={[9.4, 0.012, 3.4]} />
        <primitive object={stoneMat} attach="material" />
      </mesh>
    </group>
  );
}
