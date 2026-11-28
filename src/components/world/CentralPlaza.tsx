import { useMemo, useRef } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { ArchitecturalSign } from '../buildings/ArchitecturalSign';

interface CentralPlazaProps {
  onGroundClick: (x: number, z: number) => void;
  wasDragRef: React.MutableRefObject<boolean>;
}

const BENCH_POSITIONS: Array<{ pos: [number, number, number]; rotY: number }> = [
  { pos: [-6.8, 0, -6.8], rotY: Math.PI * 0.25 },
  { pos: [6.8, 0, -6.8], rotY: -Math.PI * 0.25 },
  { pos: [-7.5, 0, 5.5], rotY: Math.PI * 0.72 },
  { pos: [7.5, 0, 5.5], rotY: -Math.PI * 0.72 },
];

export function CentralPlaza({ onGroundClick, wasDragRef }: CentralPlazaProps) {
  const jetGroupRef = useRef<THREE.Group>(null);
  const rippleRef = useRef<THREE.Mesh>(null);

  const materials = useMemo(
    () => ({
      ivoryStone: new THREE.MeshStandardMaterial({ color: '#ede9e1', roughness: 0.78 }),
      slateTrim: new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.65 }),
      water: new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        emissive: '#0284c7',
        emissiveIntensity: 0.25,
        roughness: 0.15,
        metalness: 0.2,
        transparent: true,
        opacity: 0.88,
      }),
      wood: new THREE.MeshStandardMaterial({ color: '#b47b4d', roughness: 0.72 }),
      metal: new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.45, metalness: 0.55 }),
    }),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (jetGroupRef.current) {
      jetGroupRef.current.children.forEach((child, idx) => {
        const s = 0.85 + Math.sin(t * 4.5 + idx * 1.1) * 0.22;
        child.scale.set(1, s, 1);
      });
    }
    if (rippleRef.current) {
      const pulse = 1 + Math.sin(t * 2.5) * 0.08;
      rippleRef.current.scale.set(pulse, pulse, 1);
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (wasDragRef.current) return;
    onGroundClick(e.point.x, e.point.z);
  };

  return (
    <group>
      {/* Outer plaza stone octagon/circle */}
      <mesh position={[0, 0.025, 0]} receiveShadow onClick={handleClick}>
        <cylinderGeometry args={[11.6, 11.9, 0.06, 48]} />
        <primitive object={materials.ivoryStone} attach="material" />
      </mesh>

      {/* Slate architectural inlay ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]} receiveShadow>
        <ringGeometry args={[8.8, 9.25, 48]} />
        <primitive object={materials.slateTrim} attach="material" />
      </mesh>

      {/* Inner warm medallion ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]} receiveShadow>
        <ringGeometry args={[4.2, 4.55, 40]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.75} />
      </mesh>

      {/* CENTRAL ARCHITECTURAL FOUNTAIN */}
      <group position={[0, 0, 0]}>
        {/* Outer basin step */}
        <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.8, 2.95, 0.44, 32]} />
          <primitive object={materials.ivoryStone} attach="material" />
        </mesh>
        {/* Basin rim */}
        <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.55, 2.65, 0.14, 32]} />
          <primitive object={materials.slateTrim} attach="material" />
        </mesh>
        {/* Glowing water surface */}
        <mesh position={[0, 0.42, 0]}>
          <cylinderGeometry args={[2.4, 2.4, 0.08, 32]} />
          <primitive object={materials.water} attach="material" />
        </mesh>
        {/* Animated water ripple ring */}
        <mesh ref={rippleRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.47, 0]}>
          <ringGeometry args={[1.1, 1.28, 32]} />
          <meshBasicMaterial color="#e0f2fe" transparent opacity={0.55} />
        </mesh>

        {/* Central sculpted pedestal */}
        <mesh position={[0, 0.95, 0]} castShadow>
          <cylinderGeometry args={[0.55, 0.85, 1.15, 16]} />
          <primitive object={materials.ivoryStone} attach="material" />
        </mesh>
        {/* Upper water dish */}
        <mesh position={[0, 1.55, 0]} castShadow>
          <cylinderGeometry args={[1.15, 0.45, 0.28, 24]} />
          <primitive object={materials.ivoryStone} attach="material" />
        </mesh>
        {/* Top glowing teal core */}
        <mesh position={[0, 2.05, 0]} castShadow>
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#2dd4bf"
            emissive="#14b8a6"
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={0.35}
          />
        </mesh>

        {/* Animated fountain water jets */}
        <group ref={jetGroupRef}>
          {[0, 1, 2, 3, 4, 5].map((idx) => {
            const a = (idx / 6) * Math.PI * 2;
            return (
              <mesh
                key={idx}
                position={[Math.cos(a) * 1.45, 0.85, Math.sin(a) * 1.45]}
                rotation={[Math.sin(a) * 0.25, 0, -Math.cos(a) * 0.25]}
              >
                <cylinderGeometry args={[0.035, 0.07, 0.9, 8]} />
                <meshStandardMaterial
                  color="#bae6fd"
                  emissive="#38bdf8"
                  emissiveIntensity={0.35}
                  transparent
                  opacity={0.78}
                />
              </mesh>
            );
          })}
        </group>
      </group>

      {/* CENTRAL PLAZA WELCOME MONUMENT SIGN */}
      <group position={[-5.4, 0, 9.2]} rotation={[0, 0.35, 0]}>
        <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.44, 0.95]} />
          <primitive object={materials.ivoryStone} attach="material" />
        </mesh>
        {/* Twin architectural pillars */}
        <mesh position={[-1.95, 1.05, 0]} castShadow>
          <boxGeometry args={[0.24, 1.5, 0.24]} />
          <primitive object={materials.metal} attach="material" />
        </mesh>
        <mesh position={[1.95, 1.05, 0]} castShadow>
          <boxGeometry args={[0.24, 1.5, 0.24]} />
          <primitive object={materials.metal} attach="material" />
        </mesh>
        <ArchitecturalSign
          text="AMAN'S DEVELOPER DISTRICT"
          subtitle="INTERACTIVE TECH MARKETPLACE"
          width={3.8}
          height={0.95}
          bgColor="#172030"
          accentColor="#14b8a6"
          position={[0, 1.42, 0.04]}
        />
      </group>

      {/* PLAZA BENCHES */}
      {BENCH_POSITIONS.map((bench, i) => (
        <group key={i} position={bench.pos} rotation={[0, bench.rotY, 0]}>
          {/* Seat */}
          <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.9, 0.1, 0.56]} />
            <primitive object={materials.wood} attach="material" />
          </mesh>
          {/* Backrest */}
          <mesh position={[0, 0.74, -0.22]} rotation={[-0.12, 0, 0]} castShadow>
            <boxGeometry args={[1.9, 0.34, 0.08]} />
            <primitive object={materials.wood} attach="material" />
          </mesh>
          {/* Metal legs */}
          <mesh position={[-0.75, 0.22, 0]} castShadow>
            <boxGeometry args={[0.1, 0.44, 0.48]} />
            <primitive object={materials.metal} attach="material" />
          </mesh>
          <mesh position={[0.75, 0.22, 0]} castShadow>
            <boxGeometry args={[0.1, 0.44, 0.48]} />
            <primitive object={materials.metal} attach="material" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
