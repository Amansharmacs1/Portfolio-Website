import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ArchitecturalSign } from '../buildings/ArchitecturalSign';

interface DistrictPropsModule {
  isMobile: boolean;
}

const WASTE_BIN_POSITIONS: Array<[number, number]> = [
  [-3.4, 14.5],
  [3.4, 24.5],
  [-11.2, -5.2],
  [11.2, -5.2],
  [-8.6, 23.2],
  [8.6, 23.2],
];

const BIKE_RACK_POSITIONS: Array<{ pos: [number, number]; rotY: number }> = [
  { pos: [-5.6, -18.8], rotY: 0 },
  { pos: [-9.2, 27.2], rotY: 0.72 },
  { pos: [6.8, 25.8], rotY: -0.72 },
];

const CAFE_TABLES: Array<[number, number]> = [
  [10.2, 24.2],
  [12.4, 22.0],
];

export function DistrictProps({ isMobile }: DistrictPropsModule) {
  const binBodyRef = useRef<THREE.InstancedMesh>(null);
  const binRimRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    WASTE_BIN_POSITIONS.forEach(([x, z], i) => {
      dummy.position.set(x, 0.38, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      binBodyRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 0.76, z);
      dummy.updateMatrix();
      binRimRef.current?.setMatrixAt(i, dummy.matrix);
    });
    [binBodyRef, binRimRef].forEach((r) => {
      if (!r.current) return;
      r.current.instanceMatrix.needsUpdate = true;
      r.current.computeBoundingBox();
      r.current.computeBoundingSphere();
    });
  }, []);

  return (
    <group>
      {/* Instanced Modern Waste & Recycling Bins */}
      <instancedMesh
        ref={binBodyRef}
        args={[undefined, undefined, WASTE_BIN_POSITIONS.length]}
        castShadow
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.2, 0.18, 0.76, 10]} />
        <meshStandardMaterial color="#334155" roughness={0.55} metalness={0.4} />
      </instancedMesh>
      <instancedMesh
        ref={binRimRef}
        args={[undefined, undefined, WASTE_BIN_POSITIONS.length]}
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.22, 0.22, 0.08, 10]} />
        <meshStandardMaterial color="#14b8a6" roughness={0.4} metalness={0.3} />
      </instancedMesh>

      {/* Stylized Bicycle Stands */}
      {BIKE_RACK_POSITIONS.map((rack, idx) => (
        <group key={idx} position={[rack.pos[0], 0, rack.pos[1]]} rotation={[0, rack.rotY, 0]}>
          <mesh position={[0, 0.025, 0]} receiveShadow>
            <boxGeometry args={[1.65, 0.05, 0.65]} />
            <meshStandardMaterial color="#94a3b8" roughness={0.8} />
          </mesh>
          {[-0.52, 0, 0.52].map((ox, j) => (
            <group key={j} position={[ox, 0, 0]}>
              <mesh position={[0, 0.34, -0.18]} castShadow>
                <cylinderGeometry args={[0.03, 0.03, 0.62, 8]} />
                <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.35} />
              </mesh>
              <mesh position={[0, 0.34, 0.18]} castShadow>
                <cylinderGeometry args={[0.03, 0.03, 0.62, 8]} />
                <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.35} />
              </mesh>
              <mesh position={[0, 0.65, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.03, 0.03, 0.38, 8]} />
                <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.35} />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Directional District Wayfinding Signposts */}
      <group position={[4.1, 0, 12.2]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.95, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.09, 1.9, 8]} />
          <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
        </mesh>
        <ArchitecturalSign
          text="NORTH: HUB · SHOWROOM"
          width={2.15}
          height={0.44}
          bgColor="#172030"
          accentColor="#10b981"
          position={[0.25, 1.65, 0]}
          emissiveIntensity={0.22}
        />
        <ArchitecturalSign
          text="WEST: TECH · HALL OF FAME"
          width={2.15}
          height={0.44}
          bgColor="#1e293b"
          accentColor="#3b82f6"
          position={[-0.2, 1.15, 0.06]}
          emissiveIntensity={0.22}
        />
      </group>

      {/* District Entrance Information Totem (South Promenade) */}
      <group position={[-4.2, 0, 32.5]} rotation={[0, 0.25, 0]}>
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.36, 0.65]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.75} />
        </mesh>
        <mesh position={[0, 1.15, 0]} castShadow>
          <boxGeometry args={[1.65, 1.65, 0.22]} />
          <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.4} />
        </mesh>
        <ArchitecturalSign
          text="WELCOME"
          subtitle="7 SHOWROOMS · WALK OR CLICK"
          width={1.5}
          height={0.9}
          bgColor="#0f172a"
          accentColor="#14b8a6"
          position={[0, 1.28, 0.06]}
          emissiveIntensity={0.32}
        />
      </group>

      {/* Outdoor Café Seating near Social Plaza promenade */}
      {!isMobile &&
        CAFE_TABLES.map(([tx, tz], idx) => (
          <group key={idx} position={[tx, 0, tz]}>
            {/* Table base & top */}
            <mesh position={[0, 0.36, 0]} castShadow>
              <cylinderGeometry args={[0.05, 0.18, 0.72, 10]} />
              <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
            </mesh>
            <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.52, 0.52, 0.06, 16]} />
              <meshStandardMaterial color="#f5f1e8" roughness={0.65} />
            </mesh>
            {/* Two stools */}
            {[-0.65, 0.65].map((sx, sIdx) => (
              <group key={sIdx} position={[sx, 0, 0]}>
                <mesh position={[0, 0.22, 0]} castShadow>
                  <cylinderGeometry args={[0.05, 0.08, 0.44, 8]} />
                  <meshStandardMaterial color="#334155" roughness={0.5} />
                </mesh>
                <mesh position={[0, 0.46, 0]} castShadow>
                  <cylinderGeometry args={[0.2, 0.2, 0.06, 12]} />
                  <meshStandardMaterial color="#b47b4d" roughness={0.72} />
                </mesh>
              </group>
            ))}
          </group>
        ))}
    </group>
  );
}
