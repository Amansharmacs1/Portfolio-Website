import { useEffect, useMemo, useRef } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { ArchitecturalSign } from '../buildings/ArchitecturalSign';

interface CentralPlazaProps {
  onGroundClick: (x: number, z: number) => void;
  wasDragRef: React.MutableRefObject<boolean>;
  isMobile: boolean;
  sprayCount?: number;
}

const BENCH_POSITIONS: Array<{ pos: [number, number, number]; rotY: number }> = [
  { pos: [-6.8, 0, -6.8], rotY: Math.PI * 0.25 },
  { pos: [6.8, 0, -6.8], rotY: -Math.PI * 0.25 },
  { pos: [-7.5, 0, 5.5], rotY: Math.PI * 0.72 },
  { pos: [7.5, 0, 5.5], rotY: -Math.PI * 0.72 },
];

const PLAZA_PLANTER_CORNERS: Array<{ pos: [number, number, number]; color: string }> = [
  { pos: [-4.2, 0, 10.2], color: '#fbbf24' },
  { pos: [4.2, 0, 10.2], color: '#fb7185' },
  { pos: [-4.2, 0, -10.2], color: '#38bdf8' },
  { pos: [4.2, 0, -10.2], color: '#fbbf24' },
];

export function CentralPlaza({
  onGroundClick,
  wasDragRef,
  isMobile,
  sprayCount = 36,
}: CentralPlazaProps) {
  const jetGroupRef = useRef<THREE.Group>(null);
  const rippleInnerRef = useRef<THREE.Mesh>(null);
  const rippleOuterRef = useRef<THREE.Mesh>(null);
  const sprayRef = useRef<THREE.Points>(null);

  const materials = useMemo(
    () => ({
      ivoryStone: new THREE.MeshStandardMaterial({ color: '#efeae2', roughness: 0.76 }),
      warmStone: new THREE.MeshStandardMaterial({ color: '#e2dcd2', roughness: 0.8 }),
      slateTrim: new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.62 }),
      water: new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        emissive: '#0284c7',
        emissiveIntensity: 0.34,
        roughness: 0.08,
        metalness: 0.35,
        transparent: true,
        opacity: 0.86,
      }),
      wood: new THREE.MeshStandardMaterial({ color: '#b47b4d', roughness: 0.7 }),
      metal: new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.42, metalness: 0.58 }),
    }),
    []
  );

  // Lightweight animated fountain droplet spray geometry
  const sprayGeo = useMemo(() => {
    const count = Math.max(8, sprayCount);
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = 0.65 + (i % 4) * 0.35;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = 0.7 + (i % 5) * 0.25;
      positions[i * 3 + 2] = Math.sin(a) * r;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [sprayCount]);

  useEffect(() => {
    return () => {
      sprayGeo.dispose();
    };
  }, [sprayGeo]);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (jetGroupRef.current) {
      jetGroupRef.current.children.forEach((child, idx) => {
        const s = 0.86 + Math.sin(t * 4.8 + idx * 1.05) * 0.24;
        child.scale.set(1, s, 1);
      });
    }
    if (rippleInnerRef.current) {
      const phase1 = (t * 0.55) % 1;
      const s1 = 0.75 + phase1 * 0.75;
      rippleInnerRef.current.scale.set(s1, s1, 1);
      const mat = rippleInnerRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.65 * (1 - phase1);
    }
    if (rippleOuterRef.current) {
      const phase2 = (t * 0.55 + 0.5) % 1;
      const s2 = 0.75 + phase2 * 0.75;
      rippleOuterRef.current.scale.set(s2, s2, 1);
      const mat = rippleOuterRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.6 * (1 - phase2);
    }
    if (sprayRef.current) {
      const posAttr = sprayRef.current.geometry.getAttribute('position') as THREE.BufferAttribute;
      const count = posAttr.count;
      for (let i = 0; i < count; i++) {
        const life = (t * 0.9 + i / count) % 1;
        const angle = (i / count) * Math.PI * 2;
        const r = 0.35 + life * 1.45;
        const y = 1.68 + Math.sin(life * Math.PI) * 0.85 - life * 1.15;
        posAttr.setXYZ(i, Math.cos(angle) * r, Math.max(0.48, y), Math.sin(angle) * r);
      }
      posAttr.needsUpdate = true;
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (wasDragRef.current) return;
    onGroundClick(e.point.x, e.point.z);
  };

  return (
    <group>
      {/* Outer curb bevel */}
      <mesh position={[0, 0.015, 0]} receiveShadow onClick={handleClick}>
        <cylinderGeometry args={[12.15, 12.35, 0.04, 48]} />
        <primitive object={materials.warmStone} attach="material" />
      </mesh>

      {/* Main plaza stone surface */}
      <mesh position={[0, 0.032, 0]} receiveShadow onClick={handleClick}>
        <cylinderGeometry args={[11.6, 11.85, 0.055, 48]} />
        <primitive object={materials.ivoryStone} attach="material" />
      </mesh>

      {/* Outer slate inlay ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.064, 0]} receiveShadow>
        <ringGeometry args={[10.55, 10.9, 48]} />
        <primitive object={materials.slateTrim} attach="material" />
      </mesh>

      {/* Mid architectural ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.064, 0]} receiveShadow>
        <ringGeometry args={[7.4, 7.75, 48]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.75} />
      </mesh>

      {/* Inner fountain apron medallion */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.064, 0]} receiveShadow>
        <ringGeometry args={[3.9, 4.3, 40]} />
        <primitive object={materials.slateTrim} attach="material" />
      </mesh>

      {/* 8 Radial compass stone lines pointing toward district precincts */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
        <mesh
          key={idx}
          rotation={[0, (idx * Math.PI) / 4, 0]}
          position={[0, 0.06, 0]}
          receiveShadow
        >
          <boxGeometry args={[0.14, 0.003, 21.0]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.78} />
        </mesh>
      ))}

      {/* CENTRAL ARCHITECTURAL FOUNTAIN */}
      <group position={[0, 0, 0]}>
        {!isMobile && (
          <pointLight position={[0, 2.2, 0]} intensity={1.1} distance={9} color="#38bdf8" />
        )}

        {/* Outer stepped stone base */}
        <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[3.05, 3.22, 0.32, 32]} />
          <primitive object={materials.warmStone} attach="material" />
        </mesh>
        <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.75, 2.88, 0.34, 32]} />
          <primitive object={materials.ivoryStone} attach="material" />
        </mesh>
        {/* Basin coping rim */}
        <mesh position={[0, 0.54, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.6, 2.7, 0.14, 32]} />
          <primitive object={materials.slateTrim} attach="material" />
        </mesh>
        {/* Glowing basin floor */}
        <mesh position={[0, 0.43, 0]}>
          <cylinderGeometry args={[2.42, 2.42, 0.06, 32]} />
          <meshStandardMaterial color="#0369a1" roughness={0.4} />
        </mesh>
        {/* Shimmering water surface */}
        <mesh position={[0, 0.48, 0]}>
          <cylinderGeometry args={[2.44, 2.44, 0.05, 32]} />
          <primitive object={materials.water} attach="material" />
        </mesh>

        {/* Dual concentric animated water ripples */}
        <mesh ref={rippleInnerRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.515, 0]}>
          <ringGeometry args={[1.05, 1.18, 32]} />
          <meshBasicMaterial color="#e0f2fe" transparent opacity={0.55} depthWrite={false} />
        </mesh>
        <mesh ref={rippleOuterRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.516, 0]}>
          <ringGeometry args={[1.05, 1.18, 32]} />
          <meshBasicMaterial color="#bae6fd" transparent opacity={0.45} depthWrite={false} />
        </mesh>

        {/* Sculpted central pedestal + upper overflow dish */}
        <mesh position={[0, 0.98, 0]} castShadow>
          <cylinderGeometry args={[0.52, 0.88, 1.15, 16]} />
          <primitive object={materials.ivoryStone} attach="material" />
        </mesh>
        <mesh position={[0, 1.56, 0]} castShadow>
          <cylinderGeometry args={[1.22, 0.46, 0.28, 24]} />
          <primitive object={materials.ivoryStone} attach="material" />
        </mesh>
        <mesh position={[0, 1.69, 0]}>
          <cylinderGeometry args={[1.08, 1.08, 0.05, 24]} />
          <primitive object={materials.water} attach="material" />
        </mesh>
        {/* Top glowing teal crystal spire */}
        <mesh position={[0, 2.12, 0]} castShadow>
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#2dd4bf"
            emissive="#14b8a6"
            emissiveIntensity={0.85}
            roughness={0.18}
            metalness={0.4}
          />
        </mesh>

        {/* Animated fountain water jets */}
        <group ref={jetGroupRef}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
            const a = (idx / 8) * Math.PI * 2;
            return (
              <mesh
                key={idx}
                position={[Math.cos(a) * 1.48, 0.92, Math.sin(a) * 1.48]}
                rotation={[Math.sin(a) * 0.26, 0, -Math.cos(a) * 0.26]}
              >
                <cylinderGeometry args={[0.03, 0.065, 0.96, 8]} />
                <meshStandardMaterial
                  color="#bae6fd"
                  emissive="#38bdf8"
                  emissiveIntensity={0.4}
                  transparent
                  opacity={0.78}
                />
              </mesh>
            );
          })}
        </group>

        {/* Lightweight animated water droplet spray */}
        <points ref={sprayRef} geometry={sprayGeo} frustumCulled={false}>
          <pointsMaterial
            color="#e0f2fe"
            size={0.11}
            transparent
            opacity={0.85}
            sizeAttenuation
            depthWrite={false}
          />
        </points>
      </group>

      {/* CENTRAL PLAZA WELCOME MONUMENT SIGN */}
      <group position={[-5.4, 0, 9.2]} rotation={[0, 0.35, 0]}>
        <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.5, 0.44, 1.0]} />
          <primitive object={materials.ivoryStone} attach="material" />
        </mesh>
        {/* Base warm LED trim */}
        <mesh position={[0, 0.45, 0.48]}>
          <boxGeometry args={[4.1, 0.05, 0.05]} />
          <meshStandardMaterial color="#2dd4bf" emissive="#14b8a6" emissiveIntensity={0.8} />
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
          text="AMAN'S VIRTUAL WORLD"
          subtitle="INTERACTIVE TECH MARKETPLACE"
          width={3.85}
          height={0.96}
          bgColor="#172030"
          accentColor="#14b8a6"
          position={[0, 1.44, 0.04]}
        />
      </group>

      {/* PLAZA CORNER FLOWER PLANTERS */}
      {PLAZA_PLANTER_CORNERS.map((p, idx) => (
        <group key={idx} position={p.pos}>
          <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.1, 0.44, 0.72]} />
            <primitive object={materials.warmStone} attach="material" />
          </mesh>
          <mesh position={[0, 0.52, 0]} castShadow>
            <dodecahedronGeometry args={[0.36, 1]} />
            <meshStandardMaterial color="#4e7a70" roughness={0.85} />
          </mesh>
          <mesh position={[-0.28, 0.56, 0.06]}>
            <dodecahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial color="#e8f1f6" roughness={0.65} />
          </mesh>
          <mesh position={[0.28, 0.56, -0.06]}>
            <dodecahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial color="#f1f5f9" roughness={0.65} />
          </mesh>
        </group>
      ))}

      {/* PLAZA BENCHES WITH ARMRESTS */}
      {BENCH_POSITIONS.map((bench, i) => (
        <group key={i} position={bench.pos} rotation={[0, bench.rotY, 0]}>
          <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.95, 0.1, 0.56]} />
            <primitive object={materials.wood} attach="material" />
          </mesh>
          <mesh position={[0, 0.75, -0.22]} rotation={[-0.12, 0, 0]} castShadow>
            <boxGeometry args={[1.95, 0.34, 0.08]} />
            <primitive object={materials.wood} attach="material" />
          </mesh>
          {[-0.86, 0.86].map((ax, j) => (
            <group key={j} position={[ax, 0, 0]}>
              <mesh position={[0, 0.22, 0]} castShadow>
                <boxGeometry args={[0.1, 0.44, 0.5]} />
                <primitive object={materials.metal} attach="material" />
              </mesh>
              <mesh position={[0, 0.56, 0]} castShadow>
                <boxGeometry args={[0.08, 0.06, 0.52]} />
                <primitive object={materials.metal} attach="material" />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
}
