import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { BuildingConfig } from '../../data/buildings';

interface SubBuildingProps {
  config: BuildingConfig;
  isHighlighted: boolean;
}

/**
 * Generates a high-contrast construction billboard texture with diagonal hazard stripes.
 */
function createCookingSignTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  // Dark steel background
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Diagonal yellow/black hazard stripes along top & bottom bands
  const drawHazardBand = (y: number, h: number) => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, y, canvas.width, h);
    ctx.clip();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, y, canvas.width, h);
    ctx.fillStyle = '#0f172a';
    for (let x = -h; x < canvas.width + h; x += 56) {
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + 28, y + h);
      ctx.lineTo(x + 28 + h, y);
      ctx.lineTo(x + h, y);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  };

  drawHazardBand(0, 34);
  drawHazardBand(canvas.height - 34, 34);

  // Inner subtle amber border
  ctx.strokeStyle = 'rgba(250, 204, 21, 0.45)';
  ctx.lineWidth = 5;
  ctx.strokeRect(20, 48, canvas.width - 40, canvas.height - 96);

  // Top status pill
  ctx.fillStyle = '#eab308';
  const pillW = 290;
  const pillH = 38;
  const pillX = (canvas.width - pillW) / 2;
  ctx.fillRect(pillX, 68, pillW, pillH);

  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 22px "JetBrains Mono", monospace';
  ctx.fillText('UNDER CONSTRUCTION', canvas.width / 2, 88);

  // Main headline
  ctx.fillStyle = '#fef08a';
  ctx.font = '900 72px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.fillText('SOMETHING IS COOKING', canvas.width / 2, 168);

  // Subtitle
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 28px "JetBrains Mono", monospace';
  ctx.fillText('NEW STORE OPENING SOON  •  STAY TUNED', canvas.width / 2, 234);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a compact banner texture for the upper scaffolding.
 */
function createBannerTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 112;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#facc15';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);

  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 42px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.fillText('WORK IN PROGRESS', canvas.width / 2, canvas.height / 2 + 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

interface WorkerProps {
  position: [number, number, number];
  rotationY?: number;
  helmetColor: string;
  vestColor: string;
  shirtColor: string;
  mode: 'hammer' | 'weld' | 'foreman' | 'carry';
}

/**
 * Stylized low-poly construction worker matching the district's Character & NPC style.
 */
function ConstructionWorker({
  position,
  rotationY = 0,
  helmetColor,
  vestColor,
  shirtColor,
  mode,
}: WorkerProps) {
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const weldLightRef = useRef<THREE.MeshStandardMaterial>(null);

  const mats = useMemo(
    () => ({
      skin: new THREE.MeshStandardMaterial({ color: '#e5b28e', roughness: 0.68 }),
      shirt: new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.78 }),
      vest: new THREE.MeshStandardMaterial({ color: vestColor, roughness: 0.62 }),
      stripe: new THREE.MeshStandardMaterial({
        color: '#e2e8f0',
        emissive: '#f8fafc',
        emissiveIntensity: 0.25,
        roughness: 0.3,
        metalness: 0.4,
      }),
      helmet: new THREE.MeshStandardMaterial({ color: helmetColor, roughness: 0.35, metalness: 0.1 }),
      jeans: new THREE.MeshStandardMaterial({ color: '#1e3a5f', roughness: 0.84 }),
      boots: new THREE.MeshStandardMaterial({ color: '#451a03', roughness: 0.72 }),
      toolWood: new THREE.MeshStandardMaterial({ color: '#b45309', roughness: 0.8 }),
      toolMetal: new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.35, metalness: 0.75 }),
    }),
    [helmetColor, shirtColor, vestColor]
  );

  useEffect(() => {
    return () => {
      Object.values(mats).forEach((m) => m.dispose());
    };
  }, [mats]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;

    if (mode === 'hammer') {
      const swing = Math.sin(t * 5.2);
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = -1.2 + swing * 0.78;
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = -0.35 + Math.sin(t * 2.6) * 0.08;
      }
      if (headRef.current) {
        headRef.current.rotation.x = 0.18 + Math.max(0, swing) * 0.06;
      }
    } else if (mode === 'weld') {
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = -0.95 + Math.sin(t * 3.1) * 0.08;
        rightArmRef.current.rotation.y = Math.sin(t * 1.9) * 0.12;
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = -0.65;
      }
      if (headRef.current) {
        headRef.current.rotation.x = 0.28;
      }
      if (weldLightRef.current) {
        const flicker = Math.sin(t * 31) * Math.cos(t * 19);
        weldLightRef.current.emissiveIntensity = flicker > -0.25 ? 2.4 + Math.abs(flicker) * 1.8 : 0.4;
      }
    } else if (mode === 'foreman') {
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = -0.9;
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = -0.45 + Math.sin(t * 1.8) * 0.22;
      }
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 0.9) * 0.32;
        headRef.current.rotation.x = -0.14 + Math.sin(t * 1.4) * 0.08;
      }
    } else if (mode === 'carry' && rootRef.current) {
      // Walk back and forth along a clear X track carrying lumber (clear of scaffold & sign)
      const cycle = Math.sin(t * 0.65);
      const dir = Math.cos(t * 0.65) >= 0 ? 1 : -1;
      rootRef.current.position.x = position[0] + cycle * 1.5;
      rootRef.current.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      const walk = Math.sin(t * 6.8) * 0.46;
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = walk;
        rightLegRef.current.rotation.x = -walk;
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = -0.95;
        rightArmRef.current.rotation.x = -0.95;
      }
      rootRef.current.position.y = position[1] + Math.abs(Math.sin(t * 6.8)) * 0.04;
    }
  });

  return (
    <group ref={rootRef} position={position} rotation={[0, rotationY, 0]}>
      {/* Grounded shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[0.38, 16]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.2} depthWrite={false} />
      </mesh>

      {/* Torso with hi-vis vest & reflective stripe */}
      <mesh position={[0, 0.98, 0]} castShadow material={mats.vest}>
        <boxGeometry args={[0.46, 0.54, 0.28]} />
      </mesh>
      <mesh position={[0, 0.88, 0]} material={mats.stripe}>
        <boxGeometry args={[0.475, 0.06, 0.295]} />
      </mesh>
      <mesh position={[0, 1.07, 0]} material={mats.stripe}>
        <boxGeometry args={[0.475, 0.05, 0.295]} />
      </mesh>

      {/* Head + Hard Hat */}
      <group ref={headRef} position={[0, 1.44, 0]}>
        <mesh castShadow material={mats.skin}>
          <boxGeometry args={[0.31, 0.31, 0.29]} />
        </mesh>
        {/* Helmet dome */}
        <mesh position={[0, 0.16, 0]} castShadow material={mats.helmet}>
          <boxGeometry args={[0.36, 0.16, 0.34]} />
        </mesh>
        <mesh position={[0, 0.25, 0]} castShadow material={mats.helmet}>
          <boxGeometry args={[0.26, 0.06, 0.26]} />
        </mesh>
        {/* Helmet brim */}
        <mesh position={[0, 0.1, 0.05]} castShadow material={mats.helmet}>
          <boxGeometry args={[0.39, 0.04, 0.42]} />
        </mesh>
        {/* Welding visor for welder */}
        {mode === 'weld' && (
          <mesh position={[0, 0.02, 0.16]}>
            <boxGeometry args={[0.26, 0.16, 0.04]} />
            <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.25} />
          </mesh>
        )}
      </group>

      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.29, 1.18, 0]}>
        <mesh position={[0, -0.18, 0]} castShadow material={mats.shirt}>
          <boxGeometry args={[0.13, 0.36, 0.13]} />
        </mesh>
        <mesh position={[0, -0.39, 0]} material={mats.skin}>
          <boxGeometry args={[0.1, 0.1, 0.1]} />
        </mesh>
        {mode === 'foreman' && (
          <mesh position={[0.04, -0.38, 0.14]} rotation={[0.5, 0, 0]}>
            <boxGeometry args={[0.24, 0.3, 0.03]} />
            <meshStandardMaterial color="#e0f2fe" roughness={0.6} />
          </mesh>
        )}
      </group>

      {/* Right Arm + Tool */}
      <group ref={rightArmRef} position={[0.29, 1.18, 0]}>
        <mesh position={[0, -0.18, 0]} castShadow material={mats.shirt}>
          <boxGeometry args={[0.13, 0.36, 0.13]} />
        </mesh>
        <mesh position={[0, -0.39, 0]} material={mats.skin}>
          <boxGeometry args={[0.1, 0.1, 0.1]} />
        </mesh>
        {mode === 'hammer' && (
          <group position={[0, -0.4, 0.1]}>
            <mesh position={[0, 0, 0.14]} rotation={[Math.PI / 2, 0, 0]} material={mats.toolWood}>
              <cylinderGeometry args={[0.025, 0.025, 0.34, 6]} />
            </mesh>
            <mesh position={[0, 0.03, 0.3]} material={mats.toolMetal}>
              <boxGeometry args={[0.08, 0.18, 0.09]} />
            </mesh>
          </group>
        )}
        {mode === 'weld' && (
          <group position={[0, -0.38, 0.12]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.toolMetal}>
              <cylinderGeometry args={[0.022, 0.03, 0.32, 6]} />
            </mesh>
            <mesh position={[0, 0, 0.19]}>
              <sphereGeometry args={[0.07, 8, 8]} />
              <meshStandardMaterial
                ref={weldLightRef}
                color="#e0f2fe"
                emissive="#38bdf8"
                emissiveIntensity={2.5}
              />
            </mesh>
          </group>
        )}
      </group>

      {/* Carried lumber plank */}
      {mode === 'carry' && (
        <mesh position={[0, 0.92, 0.42]} rotation={[0, 0.04, 0]} castShadow>
          <boxGeometry args={[1.65, 0.09, 0.24]} />
          <meshStandardMaterial color="#d97706" roughness={0.82} />
        </mesh>
      )}

      {/* Legs & Work Boots */}
      <group ref={leftLegRef} position={[-0.11, 0.7, 0]}>
        <mesh position={[0, -0.28, 0]} castShadow material={mats.jeans}>
          <boxGeometry args={[0.16, 0.56, 0.18]} />
        </mesh>
        <mesh position={[0, -0.62, 0.03]} castShadow material={mats.boots}>
          <boxGeometry args={[0.17, 0.12, 0.24]} />
        </mesh>
      </group>
      <group ref={rightLegRef} position={[0.11, 0.7, 0]}>
        <mesh position={[0, -0.28, 0]} castShadow material={mats.jeans}>
          <boxGeometry args={[0.16, 0.56, 0.18]} />
        </mesh>
        <mesh position={[0, -0.62, 0.03]} castShadow material={mats.boots}>
          <boxGeometry args={[0.17, 0.12, 0.24]} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Animated hazard barricade A-frame.
 */
function HazardBarricade({
  position,
  rotationY = 0,
}: {
  position: [number, number, number];
  rotationY?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {[-0.65, 0.65].map((lx, idx) => (
        <group key={idx} position={[lx, 0, 0]}>
          <mesh position={[0, 0.45, -0.14]} rotation={[0.2, 0, 0]} castShadow>
            <boxGeometry args={[0.07, 0.94, 0.07]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.45, 0.14]} rotation={[-0.2, 0, 0]} castShadow>
            <boxGeometry args={[0.07, 0.94, 0.07]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.6} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.74, 0]} castShadow>
        <boxGeometry args={[1.65, 0.22, 0.08]} />
        <meshStandardMaterial color="#facc15" roughness={0.48} />
      </mesh>
      {[-0.5, 0, 0.5].map((sx, idx) => (
        <mesh key={idx} position={[sx, 0.74, 0.042]}>
          <boxGeometry args={[0.22, 0.22, 0.01]} />
          <meshStandardMaterial color="#0f172a" roughness={0.55} />
        </mesh>
      ))}
      <mesh position={[0, 0.44, 0]} castShadow>
        <boxGeometry args={[1.65, 0.14, 0.07]} />
        <meshStandardMaterial color="#f97316" roughness={0.52} />
      </mesh>
    </group>
  );
}

/**
 * Traffic safety cone.
 */
function SafetyCone({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.03, 0]} castShadow>
        <boxGeometry args={[0.38, 0.06, 0.38]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.27, 0]} castShadow>
        <coneGeometry args={[0.14, 0.48, 8]} />
        <meshStandardMaterial color="#f97316" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.31, 0]}>
        <cylinderGeometry args={[0.075, 0.095, 0.09, 8]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.35} />
      </mesh>
    </group>
  );
}

export function UnderConstructionStore({ config, isHighlighted }: SubBuildingProps) {
  const craneJibRef = useRef<THREE.Group>(null);
  const craneLoadRef = useRef<THREE.Group>(null);
  const beaconMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const mixerDrumRef = useRef<THREE.Mesh>(null);
  const hangingLampRef = useRef<THREE.Group>(null);
  const steamGroupRef = useRef<THREE.Group>(null);
  const sparkGroupRef = useRef<THREE.Group>(null);

  const signTexture = useMemo(() => createCookingSignTexture(), []);
  const bannerTexture = useMemo(() => createBannerTexture(), []);

  useEffect(() => {
    return () => {
      signTexture.dispose();
      bannerTexture.dispose();
    };
  }, [signTexture, bannerTexture]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;

    // Slow slewing tower crane jib & gentle suspended beam sway
    if (craneJibRef.current) {
      craneJibRef.current.rotation.y = 0.2 + Math.sin(t * 0.24) * 0.42;
    }
    if (craneLoadRef.current) {
      craneLoadRef.current.position.y = -2.6 + Math.sin(t * 0.55) * 0.42;
      craneLoadRef.current.rotation.z = Math.sin(t * 1.1) * 0.04;
      craneLoadRef.current.rotation.y = Math.sin(t * 0.4) * 0.14;
    }
    // Red aviation warning light blink
    if (beaconMatRef.current) {
      beaconMatRef.current.emissiveIntensity = Math.sin(t * 4.5) > 0.2 ? 2.4 : 0.25;
    }
    // Cement mixer rotating drum
    if (mixerDrumRef.current) {
      mixerDrumRef.current.rotation.z = t * 1.8;
    }
    // Swinging hanging work lamp inside the half-built storefront
    if (hangingLampRef.current) {
      hangingLampRef.current.rotation.z = Math.sin(t * 1.7) * 0.07;
    }
    // Rising "Something is Cooking" steam / dust puffs above the site
    if (steamGroupRef.current) {
      steamGroupRef.current.children.forEach((child, idx) => {
        const phase = (t * 0.45 + idx * 0.25) % 1;
        child.position.y = 4.6 + phase * 3.1;
        child.position.x = Math.sin(t * 1.1 + idx * 2.1) * 0.55 + (idx - 1.5) * 0.65;
        const s = 0.25 + phase * 0.65;
        child.scale.setScalar(s);
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = Math.sin(phase * Math.PI) * 0.34;
      });
    }
    // Tiny rising welding sparks near the welder
    if (sparkGroupRef.current) {
      sparkGroupRef.current.children.forEach((child, idx) => {
        const phase = (t * 2.6 + idx * 0.2) % 1;
        const angle = idx * 1.25 + Math.sin(t * 7 + idx) * 0.3;
        child.position.set(
          Math.cos(angle) * phase * 0.72,
          phase * (0.95 - phase * 0.6),
          Math.sin(angle) * phase * 0.58
        );
        child.scale.setScalar(Math.max(0.1, 1 - phase));
      });
    }
  });

  const signGlow = isHighlighted ? 0.62 : 0.36;

  return (
    <group>
      {/* Compacted construction site gravel/sand apron */}
      <mesh position={[0, 0.07, 0.15]} receiveShadow>
        <boxGeometry args={[10.8, 0.08, 7.1]} />
        <meshStandardMaterial color="#cbb99d" roughness={0.96} />
      </mesh>

      {/* Poured concrete foundation slab */}
      <mesh position={[0, 0.16, -0.35]} castShadow receiveShadow>
        <boxGeometry args={[9.4, 0.22, 5.6]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
      </mesh>

      {/* Concrete corner columns with exposed steel rebar rods */}
      {[
        [-4.2, -2.6],
        [4.2, -2.6],
        [-4.2, 2.0],
        [4.2, 2.0],
        [-1.3, 2.0],
        [1.3, 2.0],
      ].map(([cx, cz], idx) => {
        const colH = cz < 0 ? 4.35 : 3.65;
        return (
          <group key={idx} position={[cx, 0.27, cz]}>
            <mesh position={[0, colH / 2, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.42, colH, 0.42]} />
              <meshStandardMaterial color="#94a3b8" roughness={0.82} />
            </mesh>
            {/* Rebar rods poking upward */}
            {[-0.1, 0.1].map((rx, rIdx) => (
              <mesh key={rIdx} position={[rx, colH + 0.34, 0]}>
                <cylinderGeometry args={[0.025, 0.025, 0.72, 6]} />
                <meshStandardMaterial color="#7c2d12" roughness={0.65} metalness={0.55} />
              </mesh>
            ))}
          </group>
        );
      })}

      {/* Partially built terracotta/brick walls */}
      {/* Back wall (nearly complete) */}
      <mesh position={[0, 2.05, -2.65]} castShadow receiveShadow>
        <boxGeometry args={[8.1, 3.6, 0.36]} />
        <meshStandardMaterial color="#b96444" roughness={0.88} />
      </mesh>
      {/* Left wall (complete ground floor) */}
      <mesh position={[-4.2, 1.85, -0.35]} castShadow receiveShadow>
        <boxGeometry args={[0.36, 3.2, 4.3]} />
        <meshStandardMaterial color="#c06d4d" roughness={0.88} />
      </mesh>
      {/* Right wall (stepped mid-masonry!) */}
      <mesh position={[4.2, 1.15, -0.35]} castShadow receiveShadow>
        <boxGeometry args={[0.36, 1.8, 4.3]} />
        <meshStandardMaterial color="#c06d4d" roughness={0.88} />
      </mesh>
      <mesh position={[4.2, 2.38, -1.35]} castShadow receiveShadow>
        <boxGeometry args={[0.36, 0.72, 2.25]} />
        <meshStandardMaterial color="#a8553a" roughness={0.88} />
      </mesh>
      <mesh position={[4.2, 2.95, -2.0]} castShadow receiveShadow>
        <boxGeometry args={[0.36, 0.45, 0.95]} />
        <meshStandardMaterial color="#c06d4d" roughness={0.88} />
      </mesh>

      {/* Exposed concrete header & steel I-beams across top of ground floor */}
      <mesh position={[0, 3.75, 2.0]} castShadow>
        <boxGeometry args={[8.9, 0.36, 0.4]} />
        <meshStandardMaterial color="#64748b" roughness={0.55} metalness={0.55} />
      </mesh>
      <mesh position={[-4.2, 3.88, -0.35]} castShadow>
        <boxGeometry args={[0.32, 0.28, 4.9]} />
        <meshStandardMaterial color="#475569" roughness={0.5} metalness={0.6} />
      </mesh>
      <mesh position={[4.2, 3.88, -0.35]} castShadow>
        <boxGeometry args={[0.32, 0.28, 4.9]} />
        <meshStandardMaterial color="#475569" roughness={0.5} metalness={0.6} />
      </mesh>
      <mesh position={[0, 4.02, -2.6]} castShadow>
        <boxGeometry args={[8.9, 0.32, 0.36]} />
        <meshStandardMaterial color="#475569" roughness={0.5} metalness={0.6} />
      </mesh>

      {/* Partial wooden roof joists & plywood decking planks */}
      {[-3.2, -1.9, -0.6, 0.7, 2.0, 3.2].map((jx, idx) => (
        <mesh key={idx} position={[jx, 4.08, -0.35]} castShadow>
          <boxGeometry args={[0.18, 0.22, 4.9]} />
          <meshStandardMaterial color="#d97706" roughness={0.85} />
        </mesh>
      ))}
      <mesh position={[-2.1, 4.24, -1.2]} castShadow receiveShadow>
        <boxGeometry args={[4.4, 0.12, 3.1]} />
        <meshStandardMaterial color="#e0b072" roughness={0.86} />
      </mesh>

      {/* Upper-level open steel framing posts (unfinished second tier) */}
      {[
        [-4.2, -2.6],
        [0, -2.6],
        [4.2, -2.6],
        [-4.2, 2.0],
        [4.2, 2.0],
      ].map(([px, pz], idx) => (
        <mesh key={idx} position={[px, 5.1, pz]} castShadow>
          <boxGeometry args={[0.18, 2.1, 0.18]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.45} metalness={0.5} />
        </mesh>
      ))}
      {/* Top partial horizontal girder */}
      <mesh position={[-2.1, 6.1, -2.6]} castShadow>
        <boxGeometry args={[4.5, 0.2, 0.2]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.45} metalness={0.5} />
      </mesh>

      {/* Interior warm glow & swinging work lamp */}
      <group ref={hangingLampRef} position={[0, 3.6, 0.4]}>
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.9, 6]} />
          <meshStandardMaterial color="#1e293b" roughness={0.6} />
        </mesh>
        <mesh position={[0, -0.95, 0]}>
          <coneGeometry args={[0.24, 0.22, 10]} />
          <meshStandardMaterial color="#facc15" roughness={0.45} metalness={0.3} />
        </mesh>
        <mesh position={[0, -1.04, 0]}>
          <sphereGeometry args={[0.12, 10, 10]} />
          <meshStandardMaterial
            color="#fef9c3"
            emissive="#fbbf24"
            emissiveIntensity={2.1}
          />
        </mesh>
      </group>
      <pointLight
        position={[0, 2.4, 0.8]}
        color="#fde68a"
        intensity={isHighlighted ? 9 : 6}
        distance={10}
        decay={2}
      />

      {/* Plywood sheet leaning against left interior wall */}
      <mesh position={[-3.7, 1.05, 0.6]} rotation={[0, 0, -0.22]} castShadow>
        <boxGeometry args={[0.1, 1.7, 1.4]} />
        <meshStandardMaterial color="#eab676" roughness={0.86} />
      </mesh>

      {/* Front-Left Multi-Tier Tubular Steel Scaffolding */}
      <group position={[-2.75, 0.26, 2.65]}>
        {[-1.5, 0, 1.5].map((sx, idx) => (
          <group key={idx}>
            <mesh position={[sx, 2.15, -0.35]} castShadow>
              <cylinderGeometry args={[0.045, 0.045, 4.3, 6]} />
              <meshStandardMaterial color="#64748b" metalness={0.7} roughness={0.35} />
            </mesh>
            <mesh position={[sx, 2.15, 0.35]} castShadow>
              <cylinderGeometry args={[0.045, 0.045, 4.3, 6]} />
              <meshStandardMaterial color="#64748b" metalness={0.7} roughness={0.35} />
            </mesh>
          </group>
        ))}
        {/* Plank walkways */}
        <mesh position={[0, 1.85, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.25, 0.1, 0.82]} />
          <meshStandardMaterial color="#d97706" roughness={0.84} />
        </mesh>
        <mesh position={[0, 3.65, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.25, 0.1, 0.82]} />
          <meshStandardMaterial color="#d97706" roughness={0.84} />
        </mesh>
        {/* Horizontal guard rails */}
        <mesh position={[0, 2.65, 0.35]}>
          <boxGeometry args={[3.15, 0.06, 0.06]} />
          <meshStandardMaterial color="#facc15" roughness={0.45} />
        </mesh>
        <mesh position={[0, 4.18, 0.35]}>
          <boxGeometry args={[3.15, 0.06, 0.06]} />
          <meshStandardMaterial color="#facc15" roughness={0.45} />
        </mesh>
        {/* Scaffold Banner */}
        <mesh position={[0, 3.22, 0.39]}>
          <planeGeometry args={[2.75, 0.6]} />
          <meshStandardMaterial
            map={bannerTexture}
            emissiveMap={bannerTexture}
            emissive="#ffffff"
            emissiveIntensity={0.22}
            roughness={0.5}
          />
        </mesh>
      </group>

      {/* Iconic Yellow Tower Crane (back-right corner rising into the skyline!) */}
      <group position={[4.55, 0.1, -2.55]}>
        {/* Heavy concrete counterweight base pad */}
        <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.6, 0.5, 1.6]} />
          <meshStandardMaterial color="#64748b" roughness={0.85} />
        </mesh>
        {/* Vertical lattice mast columns */}
        {[
          [-0.28, -0.28],
          [0.28, -0.28],
          [-0.28, 0.28],
          [0.28, 0.28],
        ].map(([mx, mz], idx) => (
          <mesh key={idx} position={[mx, 5.4, mz]} castShadow>
            <boxGeometry args={[0.11, 10.2, 0.11]} />
            <meshStandardMaterial color="#eab308" roughness={0.42} metalness={0.35} />
          </mesh>
        ))}
        {/* Horizontal bracing rings */}
        {[1.4, 2.8, 4.2, 5.6, 7.0, 8.4, 9.8].map((by, idx) => (
          <mesh key={idx} position={[0, by, 0]}>
            <boxGeometry args={[0.68, 0.09, 0.68]} />
            <meshStandardMaterial color="#ca8a04" roughness={0.48} metalness={0.35} />
          </mesh>
        ))}
        {/* Peak apex + blinking aviation light */}
        <mesh position={[0, 11.1, 0]} castShadow>
          <coneGeometry args={[0.42, 1.4, 4]} />
          <meshStandardMaterial color="#eab308" roughness={0.4} metalness={0.35} />
        </mesh>
        <mesh position={[0, 11.88, 0]}>
          <sphereGeometry args={[0.14, 10, 10]} />
          <meshStandardMaterial
            ref={beaconMatRef}
            color="#fca5a5"
            emissive="#ef4444"
            emissiveIntensity={2.0}
          />
        </mesh>

        {/* Slowly Rotating Jib Arm + Operator Cab + Suspended Beam */}
        <group ref={craneJibRef} position={[0, 10.2, 0]}>
          {/* Operator cab */}
          <mesh position={[-0.45, -0.35, 0.42]} castShadow>
            <boxGeometry args={[0.85, 0.9, 0.85]} />
            <meshStandardMaterial color="#facc15" roughness={0.4} />
          </mesh>
          <mesh position={[-0.45, -0.25, 0.86]}>
            <planeGeometry args={[0.62, 0.5]} />
            <meshStandardMaterial color="#bae6fd" metalness={0.3} roughness={0.1} />
          </mesh>
          {/* Main forward jib */}
          <mesh position={[-4.2, 0.28, 0]} castShadow>
            <boxGeometry args={[8.8, 0.46, 0.46]} />
            <meshStandardMaterial color="#facc15" roughness={0.42} metalness={0.3} />
          </mesh>
          {/* Rear counter-jib + concrete counterweight blocks */}
          <mesh position={[2.1, 0.28, 0]} castShadow>
            <boxGeometry args={[3.4, 0.36, 0.44]} />
            <meshStandardMaterial color="#ca8a04" roughness={0.45} metalness={0.3} />
          </mesh>
          <mesh position={[3.15, 0.15, 0]} castShadow>
            <boxGeometry args={[1.2, 0.9, 0.9]} />
            <meshStandardMaterial color="#475569" roughness={0.85} />
          </mesh>
          {/* Trolley + Cable + Suspended Steel Beam */}
          <group position={[-6.0, 0.0, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.55, 0.28, 0.55]} />
              <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.35} />
            </mesh>
            <mesh position={[0, -1.35, 0]}>
              <cylinderGeometry args={[0.025, 0.025, 2.7, 6]} />
              <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.4} />
            </mesh>
            <group ref={craneLoadRef} position={[0, -2.6, 0]}>
              {/* Hook block */}
              <mesh>
                <boxGeometry args={[0.3, 0.28, 0.2]} />
                <meshStandardMaterial color="#eab308" roughness={0.4} />
              </mesh>
              {/* Sling cables */}
              <mesh position={[-0.6, -0.35, 0]} rotation={[0, 0, -0.95]}>
                <cylinderGeometry args={[0.015, 0.015, 1.4, 5]} />
                <meshStandardMaterial color="#334155" />
              </mesh>
              <mesh position={[0.6, -0.35, 0]} rotation={[0, 0, 0.95]}>
                <cylinderGeometry args={[0.015, 0.015, 1.4, 5]} />
                <meshStandardMaterial color="#334155" />
              </mesh>
              {/* Suspended steel girder */}
              <mesh position={[0, -0.78, 0]} castShadow>
                <boxGeometry args={[2.8, 0.24, 0.34]} />
                <meshStandardMaterial color="#3b82f6" metalness={0.55} roughness={0.38} />
              </mesh>
            </group>
          </group>
        </group>
      </group>

      {/* Stacked Construction Materials */}
      {/* Cinderblock pallet (front-right yard) */}
      <group position={[3.65, 0.12, 2.6]}>
        <mesh position={[0, 0.08, 0]} castShadow>
          <boxGeometry args={[1.3, 0.16, 1.1]} />
          <meshStandardMaterial color="#a16207" roughness={0.9} />
        </mesh>
        {[0, 0.26, 0.52].map((ry, idx) => (
          <mesh key={idx} position={[0, 0.29 + ry, 0]} castShadow>
            <boxGeometry args={[1.05 - idx * 0.08, 0.24, 0.88]} />
            <meshStandardMaterial color={idx % 2 === 0 ? '#b96444' : '#94a3b8'} roughness={0.88} />
          </mesh>
        ))}
      </group>

      {/* Lumber stack (left yard) */}
      <group position={[-4.95, 0.12, 0.8]}>
        {[0, 0.12, 0.24].map((py, idx) => (
          <mesh key={idx} position={[0, 0.08 + py, 0]} castShadow>
            <boxGeometry args={[0.9, 0.1, 2.2]} />
            <meshStandardMaterial color={idx % 2 === 0 ? '#d97706' : '#b45309'} roughness={0.85} />
          </mesh>
        ))}
      </group>

      {/* Portable Concrete Mixer with rotating drum */}
      <group position={[2.85, 0.12, -0.35]}>
        <mesh position={[0, 0.25, 0]} castShadow>
          <boxGeometry args={[1.0, 0.14, 0.72]} />
          <meshStandardMaterial color="#1e293b" roughness={0.6} metalness={0.5} />
        </mesh>
        {[-0.36, 0.36].map((wx, idx) => (
          <mesh key={idx} position={[wx, 0.2, 0.4]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.08, 12]} />
            <meshStandardMaterial color="#0f172a" roughness={0.85} />
          </mesh>
        ))}
        <group position={[0, 0.78, 0]} rotation={[0.45, 0, 0.35]}>
          <mesh ref={mixerDrumRef} castShadow>
            <cylinderGeometry args={[0.38, 0.5, 0.92, 12]} />
            <meshStandardMaterial color="#f97316" roughness={0.45} metalness={0.25} />
          </mesh>
        </group>
      </group>

      {/* Sand / Gravel mound */}
      <mesh position={[3.35, 0.12, -1.55]} castShadow receiveShadow>
        <coneGeometry args={[1.1, 0.72, 9]} />
        <meshStandardMaterial color="#d6c09d" roughness={0.98} />
      </mesh>

      {/* 4 Animated Construction Workers */}
      {/* 1. Carpenter hammering on upper scaffold walkway */}
      <ConstructionWorker
        position={[-2.95, 2.16, 2.65]}
        rotationY={Math.PI}
        helmetColor="#facc15"
        vestColor="#eab308"
        shirtColor="#334155"
        mode="hammer"
      />
      {/* 2. Welder working inside the open ground-floor storefront */}
      <ConstructionWorker
        position={[0.75, 0.27, 0.95]}
        rotationY={-0.6}
        helmetColor="#f97316"
        vestColor="#f97316"
        shirtColor="#475569"
        mode="weld"
      />
      {/* Rising Welding Sparks */}
      <group ref={sparkGroupRef} position={[0.42, 1.05, 1.25]}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <mesh key={i}>
            <boxGeometry args={[0.06, 0.06, 0.06]} />
            <meshBasicMaterial color={i % 2 === 0 ? '#fef08a' : '#7dd3fc'} />
          </mesh>
        ))}
      </group>

      {/* 3. Helper walking back and forth carrying lumber */}
      <ConstructionWorker
        position={[0.6, 0.12, 3.1]}
        helmetColor="#f8fafc"
        vestColor="#84cc16"
        shirtColor="#1e3a8a"
        mode="carry"
      />
      {/* 4. Foreman checking blueprints beside the big sign */}
      <ConstructionWorker
        position={[-2.55, 0.1, 4.2]}
        rotationY={0.55}
        helmetColor="#f8fafc"
        vestColor="#f59e0b"
        shirtColor="#0f172a"
        mode="foreman"
      />

      {/* Rising "Something is Cooking" steam/dust puffs above roof framing */}
      <group ref={steamGroupRef} position={[0, 0, -0.2]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i}>
            <dodecahedronGeometry args={[0.48, 0]} />
            <meshBasicMaterial color="#fffbeb" transparent opacity={0.28} depthWrite={false} />
          </mesh>
        ))}
      </group>

      {/* Front Hazard Barricades & Safety Cones */}
      <HazardBarricade position={[-3.95, 0.06, 3.65]} rotationY={0.08} />
      <HazardBarricade position={[3.95, 0.06, 3.65]} rotationY={-0.08} />
      <SafetyCone position={[-5.1, 0.06, 3.25]} />
      <SafetyCone position={[-2.9, 0.06, 3.85]} />
      <SafetyCone position={[2.85, 0.06, 3.85]} />
      <SafetyCone position={[5.05, 0.06, 3.25]} />

      {/* Big Bold "SOMETHING IS COOKING" Site Billboard */}
      <group position={[0.4, 0.06, 3.85]}>
        {/* Timber support posts */}
        {[-1.95, 1.95].map((px, idx) => (
          <mesh key={idx} position={[px, 1.05, -0.1]} castShadow>
            <boxGeometry args={[0.16, 2.1, 0.16]} />
            <meshStandardMaterial color="#78350f" roughness={0.88} />
          </mesh>
        ))}
        {/* Steel frame backing */}
        <mesh position={[0, 1.48, -0.02]} castShadow>
          <boxGeometry args={[4.68, 1.54, 0.14]} />
          <meshStandardMaterial color="#1e293b" roughness={0.48} metalness={0.45} />
        </mesh>
        {/* Custom hazard-striped CanvasTexture face */}
        <mesh position={[0, 1.48, 0.06]}>
          <planeGeometry args={[4.5, 1.4]} />
          <meshStandardMaterial
            map={signTexture}
            emissiveMap={signTexture}
            emissive="#ffffff"
            emissiveIntensity={signGlow}
            roughness={0.38}
          />
        </mesh>
      </group>

      {/* Subtle highlight accent light strip when hovered/selected */}
      {isHighlighted && (
        <mesh position={[0, 0.1, 3.95]}>
          <boxGeometry args={[config.colliderHalfExtents[0] * 1.9, 0.06, 0.08]} />
          <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={1.6} />
        </mesh>
      )}
    </group>
  );
}
