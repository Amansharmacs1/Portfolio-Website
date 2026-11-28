import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface AmbientNPCsProps {
  enabled: boolean;
}

interface NpcRoute {
  centerX: number;
  centerZ: number;
  radiusX: number;
  radiusZ: number;
  speed: number;
  phaseOffset: number;
  hoodieColor: string;
  hairColor: string;
}

const NPC_ROUTES: NpcRoute[] = [
  // Visitor strolling slowly around outer plaza promenade
  {
    centerX: 0,
    centerZ: 0,
    radiusX: 5.4,
    radiusZ: 5.4,
    speed: 0.26,
    phaseOffset: 0.4,
    hoodieColor: '#c2785c',
    hairColor: '#292524',
  },
  // Developer walking near Open Source Hub / North Avenue
  {
    centerX: 0,
    centerZ: -16.5,
    radiusX: 4.5,
    radiusZ: 1.6,
    speed: -0.34,
    phaseOffset: 2.1,
    hoodieColor: '#0f766e',
    hairColor: '#1e293b',
  },
  // Visitor browsing Social Plaza / South Promenade
  {
    centerX: 4.4,
    centerZ: 28.0,
    radiusX: 2.2,
    radiusZ: 1.5,
    speed: 0.3,
    phaseOffset: 4.2,
    hoodieColor: '#6d28d9',
    hairColor: '#3f2e21',
  },
];

function AmbientVisitor({ route }: { route: NpcRoute }) {
  const groupRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);

  const materials = useMemo(
    () => ({
      skin: new THREE.MeshStandardMaterial({ color: '#e5b28e', roughness: 0.68 }),
      hair: new THREE.MeshStandardMaterial({ color: route.hairColor, roughness: 0.8 }),
      hoodie: new THREE.MeshStandardMaterial({ color: route.hoodieColor, roughness: 0.72 }),
      pants: new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.82 }),
      shoes: new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.6 }),
    }),
    [route.hairColor, route.hoodieColor]
  );

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * route.speed + route.phaseOffset;
    const x = route.centerX + Math.cos(t) * route.radiusX;
    const z = route.centerZ + Math.sin(t) * route.radiusZ;
    const dx = -Math.sin(t) * route.radiusX * route.speed;
    const dz = Math.cos(t) * route.radiusZ * route.speed;

    if (groupRef.current) {
      groupRef.current.position.set(x, 0, z);
      groupRef.current.rotation.y = Math.atan2(dx, dz);
    }

    const walk = Math.sin(clock.elapsedTime * 6.5 + route.phaseOffset) * 0.45;
    if (leftLegRef.current && rightLegRef.current) {
      leftLegRef.current.rotation.x = walk;
      rightLegRef.current.rotation.x = -walk;
    }
    if (leftArmRef.current && rightArmRef.current) {
      leftArmRef.current.rotation.x = -walk * 0.7;
      rightArmRef.current.rotation.x = walk * 0.7;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[0.38, 16]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.18} depthWrite={false} />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 0.96, 0]} castShadow material={materials.hoodie}>
        <boxGeometry args={[0.44, 0.52, 0.26]} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.4, 0]} castShadow material={materials.skin}>
        <boxGeometry args={[0.3, 0.3, 0.28]} />
      </mesh>
      <mesh position={[0, 1.53, -0.02]} castShadow material={materials.hair}>
        <boxGeometry args={[0.32, 0.12, 0.3]} />
      </mesh>
      {/* Arms */}
      <mesh ref={leftArmRef} position={[-0.28, 0.95, 0]} castShadow material={materials.hoodie}>
        <boxGeometry args={[0.12, 0.42, 0.12]} />
      </mesh>
      <mesh ref={rightArmRef} position={[0.28, 0.95, 0]} castShadow material={materials.hoodie}>
        <boxGeometry args={[0.12, 0.42, 0.12]} />
      </mesh>
      {/* Legs */}
      <mesh ref={leftLegRef} position={[-0.11, 0.38, 0]} castShadow material={materials.pants}>
        <boxGeometry args={[0.15, 0.56, 0.16]} />
      </mesh>
      <mesh ref={rightLegRef} position={[0.11, 0.38, 0]} castShadow material={materials.pants}>
        <boxGeometry args={[0.15, 0.56, 0.16]} />
      </mesh>
      <mesh position={[-0.11, 0.06, 0.03]} material={materials.shoes}>
        <boxGeometry args={[0.16, 0.09, 0.22]} />
      </mesh>
      <mesh position={[0.11, 0.06, 0.03]} material={materials.shoes}>
        <boxGeometry args={[0.16, 0.09, 0.22]} />
      </mesh>
    </group>
  );
}

/**
 * Lightweight animated visitors bringing life to the developer district.
 * Automatically disabled in low-power / mobile quality tiers to preserve GPU headroom.
 */
export function AmbientNPCs({ enabled }: AmbientNPCsProps) {
  if (!enabled) return null;

  return (
    <group>
      {NPC_ROUTES.map((route, idx) => (
        <AmbientVisitor key={idx} route={route} />
      ))}
    </group>
  );
}
