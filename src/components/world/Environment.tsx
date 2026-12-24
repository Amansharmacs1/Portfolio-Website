import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface EnvironmentProps {
  cloudsEnabled?: boolean;
  motesCount?: number;
}

type TreeVariant = 'oak' | 'cypress' | 'blossom' | 'birch';

const TREE_SPECS: Array<{ x: number; z: number; s: number; variant: TreeVariant }> = [
  // Plaza border trees (keep exact collider positions for inner 4)
  { x: -9.8, z: -1.8, s: 1.05, variant: 'blossom' },
  { x: 9.8, z: -1.8, s: 1.05, variant: 'blossom' },
  { x: -4.8, z: -9.4, s: 0.95, variant: 'birch' },
  { x: 4.8, z: -9.4, s: 0.95, variant: 'birch' },
  // Mid-district trees (keep exact collider positions)
  { x: -11.5, z: -21, s: 1.15, variant: 'oak' },
  { x: 11.5, z: -21, s: 1.15, variant: 'oak' },
  { x: -15.5, z: -1.5, s: 1.02, variant: 'cypress' },
  { x: 15.5, z: -1.5, s: 1.02, variant: 'cypress' },
  { x: -6.5, z: 21, s: 1.05, variant: 'blossom' },
  { x: 6.5, z: 21, s: 1.05, variant: 'oak' },
  // Perimeter park trees with natural variety
  { x: -32, z: -24, s: 1.25, variant: 'oak' },
  { x: -34, z: -4, s: 1.15, variant: 'cypress' },
  { x: -33, z: 18, s: 1.2, variant: 'oak' },
  { x: -27, z: 32, s: 1.1, variant: 'blossom' },
  { x: 32, z: -24, s: 1.25, variant: 'oak' },
  { x: 34, z: -4, s: 1.15, variant: 'cypress' },
  { x: 33, z: 18, s: 1.2, variant: 'oak' },
  { x: 27, z: 32, s: 1.1, variant: 'birch' },
  { x: -10.2, z: -35.8, s: 1.2, variant: 'cypress' },
  { x: 16, z: -34, s: 1.2, variant: 'cypress' },
  { x: 0, z: -37, s: 1.12, variant: 'oak' },
  { x: -9, z: 36, s: 1.05, variant: 'birch' },
  { x: 9, z: 36, s: 1.05, variant: 'blossom' },
  // Extra background park framing trees outside walkways
  { x: -29, z: -34, s: 1.3, variant: 'cypress' },
  { x: 29, z: -34, s: 1.3, variant: 'cypress' },
  { x: -36, z: 33, s: 1.25, variant: 'oak' },
  { x: 36, z: 33, s: 1.25, variant: 'oak' },
];

const OAK_TREES = TREE_SPECS.filter((t) => t.variant === 'oak');
const CYPRESS_TREES = TREE_SPECS.filter((t) => t.variant === 'cypress');
const BLOSSOM_TREES = TREE_SPECS.filter((t) => t.variant === 'blossom');
const BIRCH_TREES = TREE_SPECS.filter((t) => t.variant === 'birch');

const BUSH_LOCATIONS: Array<[number, number, number]> = [
  [-8.6, 8.2, 0.85],
  [8.6, 8.2, 0.85],
  [-10.4, 1.4, 0.75],
  [10.4, 1.4, 0.75],
  [-4.2, 13.5, 0.7],
  [4.2, 13.5, 0.7],
  [-4.2, 24.5, 0.75],
  [4.2, 24.5, 0.75],
  [-10.6, -21.2, 0.9],
  [14.5, -20.5, 0.9],
  [-28, -2, 0.95],
  [28, -2, 0.95],
  [-26, 20, 0.85],
  [26, 20, 0.85],
  [-5.5, -19.5, 0.75],
  [5.5, -19.5, 0.75],
  [-13.0, -14.0, 0.72],
  [13.0, -14.0, 0.72],
];

const FLOWER_BED_POSITIONS: Array<[number, number, number]> = [
  [-3.8, 17.5, 0],
  [3.8, 17.5, 0],
  [-3.8, 28.5, 0],
  [3.8, 28.5, 0],
  [-3.8, -16.2, 0],
  [3.8, -16.2, 0],
];

const GRASS_TUFTS: Array<[number, number, number]> = [
  [-26, -26, 1.0],
  [-30, -20, 0.9],
  [-28, -10, 1.1],
  [-31, 0, 1.0],
  [-28, 16, 1.05],
  [-25, 29, 0.95],
  [26, -26, 1.0],
  [30, -20, 0.9],
  [28, -10, 1.1],
  [31, 0, 1.0],
  [28, 16, 1.05],
  [25, 29, 0.95],
  [-11, -16, 0.85],
  [11, -16, 0.85],
  [-13, 2, 0.9],
  [13, 2, 0.9],
  [-8, 17, 0.85],
  [8, 17, 0.85],
];

const LAMP_LOCATIONS: Array<{ x: number; z: number; rotY: number }> = [
  { x: -3.2, z: 13.5, rotY: Math.PI / 2 },
  { x: 3.2, z: 13.5, rotY: -Math.PI / 2 },
  { x: -3.2, z: 23.0, rotY: Math.PI / 2 },
  { x: 3.2, z: 23.0, rotY: -Math.PI / 2 },
  { x: -3.2, z: -13.5, rotY: Math.PI / 2 },
  { x: 3.2, z: -13.5, rotY: -Math.PI / 2 },
  { x: -11.8, z: -6.5, rotY: 0.4 },
  { x: 11.8, z: -6.5, rotY: -0.4 },
  { x: -12.5, z: 4.5, rotY: Math.PI / 2 },
  { x: 12.5, z: 4.5, rotY: -Math.PI / 2 },
  { x: -9.2, z: 24.0, rotY: 0.7 },
  { x: 9.2, z: 24.0, rotY: -0.7 },
];

const BOLLARD_LOCATIONS: Array<[number, number]> = [
  [-2.8, 33.8],
  [2.8, 33.8],
  [-2.8, 10.8],
  [2.8, 10.8],
  [-10.8, 2.8],
  [-10.8, -2.8],
  [10.8, 2.8],
  [10.8, -2.8],
];

const CLOUD_DATA: Array<{ pos: [number, number, number]; scale: number; speed: number }> = [
  { pos: [-32, 34, -36], scale: 1.4, speed: 0.45 },
  { pos: [14, 38, -42], scale: 1.7, speed: 0.35 },
  { pos: [38, 33, -14], scale: 1.2, speed: 0.5 },
  { pos: [-28, 36, 18], scale: 1.3, speed: 0.4 },
];

export function Environment({ cloudsEnabled = true, motesCount = 55 }: EnvironmentProps) {
  // Tree variant instanced refs
  const oakTrunkRef = useRef<THREE.InstancedMesh>(null);
  const oakLowRef = useRef<THREE.InstancedMesh>(null);
  const oakHighRef = useRef<THREE.InstancedMesh>(null);

  const cypressTrunkRef = useRef<THREE.InstancedMesh>(null);
  const cypressLowRef = useRef<THREE.InstancedMesh>(null);
  const cypressHighRef = useRef<THREE.InstancedMesh>(null);

  const blossomTrunkRef = useRef<THREE.InstancedMesh>(null);
  const blossomCanopyRef = useRef<THREE.InstancedMesh>(null);

  const birchTrunkRef = useRef<THREE.InstancedMesh>(null);
  const birchCanopyRef = useRef<THREE.InstancedMesh>(null);

  // Shrubs, flowers, grass
  const bushRef = useRef<THREE.InstancedMesh>(null);
  const flowerRef = useRef<THREE.InstancedMesh>(null);
  const grassRef = useRef<THREE.InstancedMesh>(null);

  // Lamps & bollards
  const lampPostRef = useRef<THREE.InstancedMesh>(null);
  const lampArmRef = useRef<THREE.InstancedMesh>(null);
  const lampGlowRef = useRef<THREE.InstancedMesh>(null);
  const lampPoolRef = useRef<THREE.InstancedMesh>(null);
  const bollardRef = useRef<THREE.InstancedMesh>(null);

  const cloudsRef = useRef<THREE.Group>(null);
  const motesRef = useRef<THREE.Points>(null);

  useEffect(() => {
    const dummy = new THREE.Object3D();

    // 1. Oak trees
    OAK_TREES.forEach(({ x, z, s }, i) => {
      dummy.position.set(x, 0.9 * s, z);
      dummy.rotation.set(0, i * 0.8, 0);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      oakTrunkRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 2.35 * s, z);
      dummy.scale.set(s, s * 1.05, s);
      dummy.updateMatrix();
      oakLowRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 3.35 * s, z);
      dummy.scale.set(s * 0.72, s * 0.75, s * 0.72);
      dummy.updateMatrix();
      oakHighRef.current?.setMatrixAt(i, dummy.matrix);
    });

    // 2. Cypress / Conifer trees
    CYPRESS_TREES.forEach(({ x, z, s }, i) => {
      dummy.position.set(x, 0.75 * s, z);
      dummy.rotation.set(0, i * 0.6, 0);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      cypressTrunkRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 2.25 * s, z);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      cypressLowRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 3.45 * s, z);
      dummy.scale.set(s * 0.78, s * 0.9, s * 0.78);
      dummy.updateMatrix();
      cypressHighRef.current?.setMatrixAt(i, dummy.matrix);
    });

    // 3. Blossom Accent trees
    BLOSSOM_TREES.forEach(({ x, z, s }, i) => {
      dummy.position.set(x, 0.88 * s, z);
      dummy.rotation.set(0, i * 1.1, 0);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      blossomTrunkRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 2.35 * s, z);
      dummy.scale.set(s * 1.05, s * 0.92, s * 1.05);
      dummy.updateMatrix();
      blossomCanopyRef.current?.setMatrixAt(i, dummy.matrix);
    });

    // 4. Pale-bark Birch / Olive trees
    BIRCH_TREES.forEach(({ x, z, s }, i) => {
      dummy.position.set(x, 0.95 * s, z);
      dummy.rotation.set(0, i * 0.9, 0);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      birchTrunkRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 2.55 * s, z);
      dummy.scale.set(s * 0.9, s * 1.08, s * 0.9);
      dummy.updateMatrix();
      birchCanopyRef.current?.setMatrixAt(i, dummy.matrix);
    });

    // Bushes & flower clusters
    BUSH_LOCATIONS.forEach(([x, z, s], i) => {
      dummy.position.set(x, 0.42 * s, z);
      dummy.rotation.set(0, i * 1.1, 0);
      dummy.scale.set(s * 1.15, s * 0.85, s);
      dummy.updateMatrix();
      bushRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x + 0.12 * s, 0.72 * s, z - 0.1 * s);
      dummy.scale.set(s * 0.35, s * 0.35, s * 0.35);
      dummy.updateMatrix();
      flowerRef.current?.setMatrixAt(i, dummy.matrix);
    });

    // Low-poly grass tufts
    GRASS_TUFTS.forEach(([x, z, s], i) => {
      dummy.position.set(x, 0.14 * s, z);
      dummy.rotation.set(0, i * 1.3, 0);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      grassRef.current?.setMatrixAt(i, dummy.matrix);
    });

    // Modern cantilevered streetlights + warm pavement light halo
    LAMP_LOCATIONS.forEach(({ x, z, rotY }, i) => {
      dummy.position.set(x, 1.85, z);
      dummy.rotation.set(0, rotY, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      lampPostRef.current?.setMatrixAt(i, dummy.matrix);

      const armOffset = 0.28;
      dummy.position.set(x + Math.sin(rotY) * armOffset, 3.66, z + Math.cos(rotY) * armOffset);
      dummy.rotation.set(0, rotY, 0);
      dummy.updateMatrix();
      lampArmRef.current?.setMatrixAt(i, dummy.matrix);

      const glowOffset = 0.48;
      dummy.position.set(x + Math.sin(rotY) * glowOffset, 3.55, z + Math.cos(rotY) * glowOffset);
      dummy.updateMatrix();
      lampGlowRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x + Math.sin(rotY) * glowOffset, 0.042, z + Math.cos(rotY) * glowOffset);
      dummy.rotation.set(-Math.PI / 2, 0, 0);
      dummy.updateMatrix();
      lampPoolRef.current?.setMatrixAt(i, dummy.matrix);
    });

    // Bollards
    BOLLARD_LOCATIONS.forEach(([x, z], i) => {
      dummy.position.set(x, 0.42, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      bollardRef.current?.setMatrixAt(i, dummy.matrix);
    });

    [
      oakTrunkRef,
      oakLowRef,
      oakHighRef,
      cypressTrunkRef,
      cypressLowRef,
      cypressHighRef,
      blossomTrunkRef,
      blossomCanopyRef,
      birchTrunkRef,
      birchCanopyRef,
      bushRef,
      flowerRef,
      grassRef,
      lampPostRef,
      lampArmRef,
      lampGlowRef,
      lampPoolRef,
      bollardRef,
    ].forEach((r) => {
      if (!r.current) return;
      r.current.instanceMatrix.needsUpdate = true;
      r.current.computeBoundingBox();
      r.current.computeBoundingSphere();
    });
  }, []);

  const moteGeometry = useMemo(() => {
    const count = Math.max(8, motesCount);
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 68;
      positions[i * 3 + 1] = 1.4 + Math.random() * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 64;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [motesCount]);

  useEffect(() => {
    return () => {
      moteGeometry.dispose();
    };
  }, [moteGeometry]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    if (cloudsRef.current) {
      cloudsRef.current.children.forEach((cloud, idx) => {
        const speed = CLOUD_DATA[idx]?.speed ?? 0.4;
        cloud.position.x += speed * dt;
        if (cloud.position.x > 58) cloud.position.x = -58;
      });
    }
    if (motesRef.current) {
      motesRef.current.rotation.y = clock.elapsedTime * 0.015;
    }
  });

  return (
    <group>
      {/* 1. Broad Oak Trees */}
      <instancedMesh
        ref={oakTrunkRef}
        args={[undefined, undefined, OAK_TREES.length]}
        castShadow
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.16, 0.25, 1.8, 7]} />
        <meshStandardMaterial color="#7c5b43" roughness={0.9} />
      </instancedMesh>
      <instancedMesh
        ref={oakLowRef}
        args={[undefined, undefined, OAK_TREES.length]}
        castShadow
        receiveShadow
        frustumCulled={false}
      >
        <dodecahedronGeometry args={[1.25, 1]} />
        <meshStandardMaterial color="#4e796e" roughness={0.82} />
      </instancedMesh>
      <instancedMesh
        ref={oakHighRef}
        args={[undefined, undefined, OAK_TREES.length]}
        castShadow
        frustumCulled={false}
      >
        <dodecahedronGeometry args={[1.02, 1]} />
        <meshStandardMaterial color="#e8f1f6" roughness={0.78} />
      </instancedMesh>

      {/* 2. Tall Cypress / Conifer Trees */}
      <instancedMesh
        ref={cypressTrunkRef}
        args={[undefined, undefined, CYPRESS_TREES.length]}
        castShadow
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.13, 0.2, 1.5, 7]} />
        <meshStandardMaterial color="#6d4f3b" roughness={0.9} />
      </instancedMesh>
      <instancedMesh
        ref={cypressLowRef}
        args={[undefined, undefined, CYPRESS_TREES.length]}
        castShadow
        receiveShadow
        frustumCulled={false}
      >
        <coneGeometry args={[1.05, 2.1, 7]} />
        <meshStandardMaterial color="#376258" roughness={0.82} />
      </instancedMesh>
      <instancedMesh
        ref={cypressHighRef}
        args={[undefined, undefined, CYPRESS_TREES.length]}
        castShadow
        frustumCulled={false}
      >
        <coneGeometry args={[0.85, 1.85, 7]} />
        <meshStandardMaterial color="#e4eef4" roughness={0.76} />
      </instancedMesh>

      {/* 3. Blossom Accent Trees */}
      <instancedMesh
        ref={blossomTrunkRef}
        args={[undefined, undefined, BLOSSOM_TREES.length]}
        castShadow
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.14, 0.22, 1.75, 7]} />
        <meshStandardMaterial color="#735542" roughness={0.9} />
      </instancedMesh>
      <instancedMesh
        ref={blossomCanopyRef}
        args={[undefined, undefined, BLOSSOM_TREES.length]}
        castShadow
        receiveShadow
        frustumCulled={false}
      >
        <dodecahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial color="#eee5ec" roughness={0.78} />
      </instancedMesh>

      {/* 4. Pale Birch / Frost Trees */}
      <instancedMesh
        ref={birchTrunkRef}
        args={[undefined, undefined, BIRCH_TREES.length]}
        castShadow
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.12, 0.18, 1.9, 7]} />
        <meshStandardMaterial color="#e2ddd4" roughness={0.85} />
      </instancedMesh>
      <instancedMesh
        ref={birchCanopyRef}
        args={[undefined, undefined, BIRCH_TREES.length]}
        castShadow
        receiveShadow
        frustumCulled={false}
      >
        <dodecahedronGeometry args={[1.08, 1]} />
        <meshStandardMaterial color="#d3e3e6" roughness={0.8} />
      </instancedMesh>

      {/* Instanced Bushes & Frost Caps */}
      <instancedMesh
        ref={bushRef}
        args={[undefined, undefined, BUSH_LOCATIONS.length]}
        castShadow
        receiveShadow
        frustumCulled={false}
      >
        <dodecahedronGeometry args={[0.65, 1]} />
        <meshStandardMaterial color="#587d73" roughness={0.85} />
      </instancedMesh>
      <instancedMesh
        ref={flowerRef}
        args={[undefined, undefined, BUSH_LOCATIONS.length]}
        frustumCulled={false}
      >
        <dodecahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial color="#eef5f9" roughness={0.65} />
      </instancedMesh>

      {/* Instanced Low-Poly Frost Grass Tufts */}
      <instancedMesh
        ref={grassRef}
        args={[undefined, undefined, GRASS_TUFTS.length]}
        frustumCulled={false}
      >
        <coneGeometry args={[0.32, 0.34, 5]} />
        <meshStandardMaterial color="#cfe0e5" roughness={0.9} />
      </instancedMesh>

      {/* Low Stone Flower Beds along avenues */}
      {FLOWER_BED_POSITIONS.map(([fx, fz, rot], idx) => (
        <group key={idx} position={[fx, 0, fz]} rotation={[0, rot, 0]}>
          <mesh position={[0, 0.1, 0]} receiveShadow>
            <boxGeometry args={[1.6, 0.2, 0.65]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.24, 0]}>
            <boxGeometry args={[1.38, 0.14, 0.45]} />
            <meshStandardMaterial color="#dfe9ee" roughness={0.86} />
          </mesh>
          {[-0.42, 0, 0.42].map((ox, j) => (
            <mesh key={j} position={[ox, 0.36, (j % 2 === 0 ? 1 : -1) * 0.08]}>
              <dodecahedronGeometry args={[0.13, 0]} />
              <meshStandardMaterial
                color={j === 1 ? '#f8fafc' : idx % 2 === 0 ? '#bae6fd' : '#cbd5e1'}
                roughness={0.6}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Instanced Modern Cantilevered Street Lamps */}
      <instancedMesh
        ref={lampPostRef}
        args={[undefined, undefined, LAMP_LOCATIONS.length]}
        castShadow
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.065, 0.1, 3.7, 8]} />
        <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.55} />
      </instancedMesh>
      <instancedMesh
        ref={lampArmRef}
        args={[undefined, undefined, LAMP_LOCATIONS.length]}
        frustumCulled={false}
      >
        <boxGeometry args={[0.1, 0.09, 0.64]} />
        <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.55} />
      </instancedMesh>
      <instancedMesh
        ref={lampGlowRef}
        args={[undefined, undefined, LAMP_LOCATIONS.length]}
        frustumCulled={false}
      >
        <sphereGeometry args={[0.18, 10, 10]} />
        <meshStandardMaterial
          color="#fef3c7"
          emissive="#fbbf24"
          emissiveIntensity={0.95}
          roughness={0.2}
        />
      </instancedMesh>
      <instancedMesh
        ref={lampPoolRef}
        args={[undefined, undefined, LAMP_LOCATIONS.length]}
        frustumCulled={false}
      >
        <circleGeometry args={[1.15, 16]} />
        <meshBasicMaterial color="#fef3c7" transparent opacity={0.14} depthWrite={false} />
      </instancedMesh>

      {/* Instanced Bollards */}
      <instancedMesh
        ref={bollardRef}
        args={[undefined, undefined, BOLLARD_LOCATIONS.length]}
        castShadow
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.12, 0.14, 0.84, 10]} />
        <meshStandardMaterial color="#334155" roughness={0.5} metalness={0.4} />
      </instancedMesh>

      {/* Subtle District Perimeter Border Walls with Stone Coping */}
      <group>
        <mesh position={[0, 0.35, -40.5]} receiveShadow>
          <boxGeometry args={[85, 0.7, 0.8]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.72, -40.5]} receiveShadow>
          <boxGeometry args={[85.4, 0.12, 0.96]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.75} />
        </mesh>
        <mesh position={[-24.5, 0.35, 40.5]} receiveShadow>
          <boxGeometry args={[36, 0.7, 0.8]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
        </mesh>
        <mesh position={[24.5, 0.35, 40.5]} receiveShadow>
          <boxGeometry args={[36, 0.7, 0.8]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
        </mesh>
        <mesh position={[-42.5, 0.35, 0]} receiveShadow>
          <boxGeometry args={[0.8, 0.7, 81.8]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
        </mesh>
        <mesh position={[42.5, 0.35, 0]} receiveShadow>
          <boxGeometry args={[0.8, 0.7, 81.8]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
        </mesh>
      </group>

      {/* Stylized Drifting Daytime Clouds */}
      {cloudsEnabled && (
        <group ref={cloudsRef}>
          {CLOUD_DATA.map((c, idx) => (
            <group key={idx} position={c.pos} scale={c.scale}>
              <mesh position={[0, 0, 0]}>
                <boxGeometry args={[5.5, 1.4, 2.8]} />
                <meshStandardMaterial color="#ffffff" roughness={0.95} />
              </mesh>
              <mesh position={[-1.4, 0.7, 0.2]}>
                <boxGeometry args={[2.8, 1.2, 2.2]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.95} />
              </mesh>
              <mesh position={[1.3, 0.55, -0.2]}>
                <boxGeometry args={[2.4, 1.0, 2.0]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.95} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* Subtle frosty breeze shimmer */}
      <points ref={motesRef} geometry={moteGeometry} frustumCulled={false}>
        <pointsMaterial
          color="#f8fafc"
          size={0.14}
          transparent
          opacity={0.45}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}
