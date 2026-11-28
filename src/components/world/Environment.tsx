import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface EnvironmentProps {
  isMobile: boolean;
}

const TREE_LOCATIONS: Array<[number, number, number]> = [
  // Plaza border trees
  [-9.8, -1.8, 1.05],
  [9.8, -1.8, 1.05],
  [-4.8, -9.4, 0.95],
  [4.8, -9.4, 0.95],
  // Mid-district trees
  [-11.5, -21, 1.15],
  [11.5, -21, 1.15],
  [-15.5, -1.5, 1.0],
  [15.5, -1.5, 1.0],
  [-6.5, 21, 1.05],
  [6.5, 21, 1.05],
  // Perimeter park trees
  [-32, -24, 1.25],
  [-34, -4, 1.15],
  [-33, 18, 1.2],
  [-27, 32, 1.1],
  [32, -24, 1.25],
  [34, -4, 1.15],
  [33, 18, 1.2],
  [27, 32, 1.1],
  [-16, -34, 1.2],
  [16, -34, 1.2],
  [0, -37, 1.1],
  [-9, 36, 1.05],
  [9, 36, 1.05],
];

const BUSH_LOCATIONS: Array<[number, number, number]> = [
  [-8.6, 8.2, 0.85],
  [8.6, 8.2, 0.85],
  [-10.4, 1.4, 0.75],
  [10.4, 1.4, 0.75],
  [-4.2, 13.5, 0.7],
  [4.2, 13.5, 0.7],
  [-4.2, 24.5, 0.75],
  [4.2, 24.5, 0.75],
  [-14.5, -20.5, 0.9],
  [14.5, -20.5, 0.9],
  [-28, -2, 0.95],
  [28, -2, 0.95],
  [-26, 20, 0.85],
  [26, 20, 0.85],
  [-5.5, -19.5, 0.75],
  [5.5, -19.5, 0.75],
];

const LAMP_LOCATIONS: Array<[number, number]> = [
  [-3.2, 13.5],
  [3.2, 13.5],
  [-3.2, 23.0],
  [3.2, 23.0],
  [-3.2, -13.5],
  [3.2, -13.5],
  [-11.8, -6.5],
  [11.8, -6.5],
  [-12.5, 4.5],
  [12.5, 4.5],
  [-9.2, 24.0],
  [9.2, 24.0],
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

export function Environment({ isMobile }: EnvironmentProps) {
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const canopyLowerRef = useRef<THREE.InstancedMesh>(null);
  const canopyUpperRef = useRef<THREE.InstancedMesh>(null);
  const bushRef = useRef<THREE.InstancedMesh>(null);
  const flowerRef = useRef<THREE.InstancedMesh>(null);
  const lampPostRef = useRef<THREE.InstancedMesh>(null);
  const lampGlowRef = useRef<THREE.InstancedMesh>(null);
  const bollardRef = useRef<THREE.InstancedMesh>(null);
  const cloudsRef = useRef<THREE.Group>(null);
  const motesRef = useRef<THREE.Points>(null);

  useEffect(() => {
    const dummy = new THREE.Object3D();

    // Populate Trees
    TREE_LOCATIONS.forEach(([x, z, s], i) => {
      dummy.position.set(x, 0.9 * s, z);
      dummy.rotation.set(0, i * 0.7, 0);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      trunkRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 2.35 * s, z);
      dummy.scale.set(s, s * 1.05, s);
      dummy.updateMatrix();
      canopyLowerRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 3.35 * s, z);
      dummy.scale.set(s * 0.72, s * 0.75, s * 0.72);
      dummy.updateMatrix();
      canopyUpperRef.current?.setMatrixAt(i, dummy.matrix);
    });
    if (trunkRef.current) trunkRef.current.instanceMatrix.needsUpdate = true;
    if (canopyLowerRef.current) canopyLowerRef.current.instanceMatrix.needsUpdate = true;
    if (canopyUpperRef.current) canopyUpperRef.current.instanceMatrix.needsUpdate = true;

    // Populate Bushes & Flower accent tops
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
    if (bushRef.current) bushRef.current.instanceMatrix.needsUpdate = true;
    if (flowerRef.current) flowerRef.current.instanceMatrix.needsUpdate = true;

    // Populate Street Lamps
    LAMP_LOCATIONS.forEach(([x, z], i) => {
      dummy.position.set(x, 1.85, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      lampPostRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 3.78, z);
      dummy.updateMatrix();
      lampGlowRef.current?.setMatrixAt(i, dummy.matrix);
    });
    if (lampPostRef.current) lampPostRef.current.instanceMatrix.needsUpdate = true;
    if (lampGlowRef.current) lampGlowRef.current.instanceMatrix.needsUpdate = true;

    // Populate Bollards
    BOLLARD_LOCATIONS.forEach(([x, z], i) => {
      dummy.position.set(x, 0.42, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      bollardRef.current?.setMatrixAt(i, dummy.matrix);
    });
    if (bollardRef.current) bollardRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  // Sparse sunlit dust/breeze motes
  const moteGeometry = useMemo(() => {
    const count = isMobile ? 32 : 70;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 68;
      positions[i * 3 + 1] = 1.2 + Math.random() * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 64;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [isMobile]);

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
      {/* Instanced Stylized Trees */}
      <instancedMesh ref={trunkRef} args={[undefined, undefined, TREE_LOCATIONS.length]} castShadow>
        <cylinderGeometry args={[0.16, 0.24, 1.8, 7]} />
        <meshStandardMaterial color="#7c5b43" roughness={0.9} />
      </instancedMesh>
      <instancedMesh
        ref={canopyLowerRef}
        args={[undefined, undefined, TREE_LOCATIONS.length]}
        castShadow
        receiveShadow
      >
        <dodecahedronGeometry args={[1.25, 1]} />
        <meshStandardMaterial color="#4f8f66" roughness={0.82} />
      </instancedMesh>
      <instancedMesh
        ref={canopyUpperRef}
        args={[undefined, undefined, TREE_LOCATIONS.length]}
        castShadow
      >
        <dodecahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial color="#67a87c" roughness={0.78} />
      </instancedMesh>

      {/* Instanced Bushes & Blossoms */}
      <instancedMesh
        ref={bushRef}
        args={[undefined, undefined, BUSH_LOCATIONS.length]}
        castShadow
        receiveShadow
      >
        <dodecahedronGeometry args={[0.65, 1]} />
        <meshStandardMaterial color="#5ca06f" roughness={0.85} />
      </instancedMesh>
      <instancedMesh ref={flowerRef} args={[undefined, undefined, BUSH_LOCATIONS.length]}>
        <dodecahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial color="#fbbf24" roughness={0.6} />
      </instancedMesh>

      {/* Instanced Street Lamps */}
      <instancedMesh
        ref={lampPostRef}
        args={[undefined, undefined, LAMP_LOCATIONS.length]}
        castShadow
      >
        <cylinderGeometry args={[0.07, 0.11, 3.7, 8]} />
        <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.55} />
      </instancedMesh>
      <instancedMesh ref={lampGlowRef} args={[undefined, undefined, LAMP_LOCATIONS.length]}>
        <sphereGeometry args={[0.24, 10, 10]} />
        <meshStandardMaterial
          color="#fef3c7"
          emissive="#fbbf24"
          emissiveIntensity={0.85}
          roughness={0.2}
        />
      </instancedMesh>

      {/* Instanced Bollards */}
      <instancedMesh
        ref={bollardRef}
        args={[undefined, undefined, BOLLARD_LOCATIONS.length]}
        castShadow
      >
        <cylinderGeometry args={[0.12, 0.14, 0.84, 10]} />
        <meshStandardMaterial color="#334155" roughness={0.5} metalness={0.4} />
      </instancedMesh>

      {/* Subtle District Perimeter Border Walls (marks walkable boundary cleanly) */}
      <group>
        {/* North perimeter */}
        <mesh position={[0, 0.35, -40.5]} receiveShadow>
          <boxGeometry args={[85, 0.7, 0.8]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
        </mesh>
        {/* South perimeter with entrance opening */}
        <mesh position={[-24.5, 0.35, 40.5]} receiveShadow>
          <boxGeometry args={[36, 0.7, 0.8]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
        </mesh>
        <mesh position={[24.5, 0.35, 40.5]} receiveShadow>
          <boxGeometry args={[36, 0.7, 0.8]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
        </mesh>
        {/* West & East perimeters */}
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
      {!isMobile && (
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

      {/* Subtle sunlit breeze motes */}
      <points ref={motesRef} geometry={moteGeometry}>
        <pointsMaterial
          color="#fffbeb"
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
