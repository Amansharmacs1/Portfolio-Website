import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CharacterProps {
  isMovingRef: React.MutableRefObject<{ isMoving: boolean; speed: number }>;
}

/**
 * Stylized low/mid-poly developer character with articulated limbs,
 * casual layered hoodie, sneakers, glasses, and procedural idle + walk cycles.
 */
export function Character({ isMovingRef }: CharacterProps) {
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);

  const phaseRef = useRef(0);
  const blendRef = useRef(0);

  const materials = useMemo(
    () => ({
      skin: new THREE.MeshStandardMaterial({ color: '#eab896', roughness: 0.65 }),
      hair: new THREE.MeshStandardMaterial({ color: '#1f2937', roughness: 0.8 }),
      hoodie: new THREE.MeshStandardMaterial({ color: '#2b4c7e', roughness: 0.72 }),
      hoodieTrim: new THREE.MeshStandardMaterial({ color: '#14b8a6', roughness: 0.5 }),
      shirt: new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.75 }),
      pants: new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.82 }),
      shoeUpper: new THREE.MeshStandardMaterial({ color: '#3b82f6', roughness: 0.6 }),
      shoeSole: new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.55 }),
      glasses: new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.3, metalness: 0.5 }),
      backpack: new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.75 }),
    }),
    []
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const moving = isMovingRef.current.isMoving;

    blendRef.current = THREE.MathUtils.lerp(blendRef.current, moving ? 1 : 0, Math.min(1, dt * 10));
    phaseRef.current += dt * (moving ? 9.5 : 2.1);

    const w = blendRef.current;
    const t = phaseRef.current;

    const swing = Math.sin(t) * 0.68 * w;
    const idleSway = Math.sin(t * 0.9) * 0.03 * (1 - w);

    if (leftLegRef.current && rightLegRef.current) {
      leftLegRef.current.rotation.x = swing;
      rightLegRef.current.rotation.x = -swing;
    }

    if (leftArmRef.current && rightArmRef.current) {
      leftArmRef.current.rotation.x = -swing * 0.78 + idleSway;
      rightArmRef.current.rotation.x = swing * 0.78 - idleSway;
      leftArmRef.current.rotation.z = 0.08;
      rightArmRef.current.rotation.z = -0.08;
    }

    if (bodyRef.current) {
      const bob = Math.abs(Math.sin(t)) * 0.075 * w + Math.sin(t * 1.4) * 0.014 * (1 - w);
      bodyRef.current.position.y = bob;
      bodyRef.current.rotation.x = 0.06 * w;
    }

    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.5) * 0.07 * (1 - w);
      headRef.current.rotation.x = -0.03 * w + Math.sin(t * 0.8) * 0.02 * (1 - w);
    }
  });

  return (
    <group>
      {/* Grounded contact shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <circleGeometry args={[0.48, 24]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.22} depthWrite={false} />
      </mesh>

      <group ref={bodyRef}>
        {/* Torso / Casual Hoodie */}
        <mesh position={[0, 1.02, 0]} castShadow material={materials.hoodie}>
          <boxGeometry args={[0.52, 0.58, 0.3]} />
        </mesh>

        {/* Hoodie hem & front pocket */}
        <mesh position={[0, 0.75, 0]} castShadow material={materials.hoodieTrim}>
          <boxGeometry args={[0.53, 0.06, 0.31]} />
        </mesh>
        <mesh position={[0, 0.88, 0.155]} material={materials.hoodie}>
          <boxGeometry args={[0.34, 0.16, 0.04]} />
        </mesh>

        {/* White tee collar */}
        <mesh position={[0, 1.31, 0.03]} material={materials.shirt}>
          <boxGeometry args={[0.24, 0.06, 0.2]} />
        </mesh>

        {/* Hood resting on upper back */}
        <mesh position={[0, 1.32, -0.14]} rotation={[0.25, 0, 0]} castShadow material={materials.hoodie}>
          <boxGeometry args={[0.36, 0.14, 0.16]} />
        </mesh>

        {/* Sleek tech backpack */}
        <mesh position={[0, 1.03, -0.2]} castShadow material={materials.backpack}>
          <boxGeometry args={[0.36, 0.42, 0.14]} />
        </mesh>
        <mesh position={[0, 1.06, -0.275]} material={materials.hoodieTrim}>
          <boxGeometry args={[0.22, 0.03, 0.01]} />
        </mesh>

        {/* Head */}
        <group ref={headRef} position={[0, 1.52, 0]}>
          <mesh castShadow material={materials.skin}>
            <boxGeometry args={[0.36, 0.36, 0.34]} />
          </mesh>
          {/* Stylized Hair */}
          <mesh position={[0, 0.15, -0.02]} castShadow material={materials.hair}>
            <boxGeometry args={[0.39, 0.14, 0.37]} />
          </mesh>
          <mesh position={[0, 0.06, -0.16]} material={materials.hair}>
            <boxGeometry args={[0.37, 0.22, 0.07]} />
          </mesh>
          {/* Minimalist Dev Glasses */}
          <mesh position={[-0.08, 0.02, 0.175]} material={materials.glasses}>
            <boxGeometry args={[0.11, 0.065, 0.02]} />
          </mesh>
          <mesh position={[0.08, 0.02, 0.175]} material={materials.glasses}>
            <boxGeometry args={[0.11, 0.065, 0.02]} />
          </mesh>
          <mesh position={[0, 0.025, 0.175]} material={materials.glasses}>
            <boxGeometry args={[0.06, 0.015, 0.02]} />
          </mesh>
        </group>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.34, 1.24, 0]}>
          <mesh position={[0, -0.2, 0]} castShadow material={materials.hoodie}>
            <boxGeometry args={[0.14, 0.42, 0.15]} />
          </mesh>
          <mesh position={[0, -0.45, 0]} castShadow material={materials.skin}>
            <boxGeometry args={[0.11, 0.12, 0.12]} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group ref={rightArmRef} position={[0.34, 1.24, 0]}>
          <mesh position={[0, -0.2, 0]} castShadow material={materials.hoodie}>
            <boxGeometry args={[0.14, 0.42, 0.15]} />
          </mesh>
          <mesh position={[0, -0.45, 0]} castShadow material={materials.skin}>
            <boxGeometry args={[0.11, 0.12, 0.12]} />
          </mesh>
        </group>

        {/* Left Leg */}
        <group ref={leftLegRef} position={[-0.13, 0.72, 0]}>
          <mesh position={[0, -0.3, 0]} castShadow material={materials.pants}>
            <boxGeometry args={[0.18, 0.56, 0.2]} />
          </mesh>
          <mesh position={[0, -0.62, 0.04]} castShadow material={materials.shoeUpper}>
            <boxGeometry args={[0.19, 0.1, 0.28]} />
          </mesh>
          <mesh position={[0, -0.68, 0.04]} material={materials.shoeSole}>
            <boxGeometry args={[0.2, 0.04, 0.29]} />
          </mesh>
        </group>

        {/* Right Leg */}
        <group ref={rightLegRef} position={[0.13, 0.72, 0]}>
          <mesh position={[0, -0.3, 0]} castShadow material={materials.pants}>
            <boxGeometry args={[0.18, 0.56, 0.2]} />
          </mesh>
          <mesh position={[0, -0.62, 0.04]} castShadow material={materials.shoeUpper}>
            <boxGeometry args={[0.19, 0.1, 0.28]} />
          </mesh>
          <mesh position={[0, -0.68, 0.04]} material={materials.shoeSole}>
            <boxGeometry args={[0.2, 0.04, 0.29]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
