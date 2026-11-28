import type { BuildingConfig } from '../../data/buildings';
import {
  EntrancePlanter,
  EntrancePortal,
  RooftopUtility,
  WindowBay,
} from './ArchitecturalDetails';
import { ArchitecturalSign } from './ArchitecturalSign';

interface SubBuildingProps {
  config: BuildingConfig;
  isHighlighted: boolean;
}

export function TechStore({ config, isHighlighted }: SubBuildingProps) {
  const glow = isHighlighted ? 0.95 : 0.45;

  return (
    <group>
      {/* Stepped stone plinth & entrance stairs */}
      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <boxGeometry args={[11.2, 0.36, 7.6]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.12, 4.15]} receiveShadow>
        <boxGeometry args={[4.4, 0.24, 0.9]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.24, 3.85]} receiveShadow>
        <boxGeometry args={[3.6, 0.12, 0.45]} />
        <meshStandardMaterial color="#dde2ea" roughness={0.76} />
      </mesh>

      {/* Main ivory architectural shell & side stone piers */}
      <mesh position={[0, 2.7, -1.35]} castShadow receiveShadow>
        <boxGeometry args={[10.8, 4.8, 4.5]} />
        <meshStandardMaterial color="#f5f2eb" roughness={0.72} />
      </mesh>
      <mesh position={[-5.0, 2.7, 2.2]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 4.8, 2.7]} />
        <meshStandardMaterial color="#e8e3d9" roughness={0.75} />
      </mesh>
      <mesh position={[5.0, 2.7, 2.2]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 4.8, 2.7]} />
        <meshStandardMaterial color="#e8e3d9" roughness={0.75} />
      </mesh>

      {/* Vertical cyan/blue accent light fins on side piers */}
      {[-5.0, 5.0].map((px, idx) => (
        <mesh key={idx} position={[px, 2.75, 3.58]}>
          <boxGeometry args={[0.12, 3.6, 0.08]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={glow} />
        </mesh>
      ))}

      {/* Side architectural windows */}
      {[-5.46, 5.46].map((sx, idx) => (
        <mesh key={idx} position={[sx, 2.75, -1.3]} rotation={[0, idx === 0 ? -Math.PI / 2 : Math.PI / 2, 0]}>
          <planeGeometry args={[2.6, 1.8]} />
          <meshStandardMaterial
            color="#bae6fd"
            emissive="#3b82f6"
            emissiveIntensity={0.18}
            transparent
            opacity={0.48}
            roughness={0.1}
          />
        </mesh>
      ))}

      {/* Visible illuminated interior showroom */}
      <mesh position={[0, 0.4, 1.4]} receiveShadow>
        <boxGeometry args={[9.2, 0.08, 3.6]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.42} />
      </mesh>
      <mesh position={[0, 2.5, 0.92]}>
        <planeGeometry args={[8.8, 3.9]} />
        <meshStandardMaterial
          color="#dbeafe"
          emissive="#60a5fa"
          emissiveIntensity={isHighlighted ? 0.38 : 0.22}
          roughness={0.5}
        />
      </mesh>
      {/* Interior ceiling light strip */}
      <mesh position={[0, 4.15, 2.05]}>
        <boxGeometry args={[8.0, 0.06, 0.2]} />
        <meshStandardMaterial color="#e0f2fe" emissive="#bae6fd" emissiveIntensity={0.9} />
      </mesh>

      {/* Visible Technology Display Objects on Interior Plinths */}
      {/* Left: Curved Studio Display Wall */}
      <group position={[-2.8, 0.44, 1.85]}>
        <mesh position={[0, 0.42, 0]} castShadow>
          <boxGeometry args={[1.2, 0.84, 0.75]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.25, -0.05]}>
          <boxGeometry args={[1.05, 0.62, 0.08]} />
          <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.5} />
        </mesh>
        <mesh position={[0, 1.25, 0]}>
          <planeGeometry args={[0.92, 0.5]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={glow} />
        </mesh>
      </group>

      {/* Center: Floating Processor / Core Cube Display */}
      <group position={[0, 0.44, 1.75]}>
        <mesh position={[0, 0.42, 0]} castShadow>
          <boxGeometry args={[1.15, 0.84, 0.75]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.88, 0]}>
          <boxGeometry args={[0.85, 0.06, 0.55]} />
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={glow} />
        </mesh>
        <mesh position={[0, 1.22, 0]} rotation={[0.45, 0.6, 0.2]}>
          <boxGeometry args={[0.36, 0.36, 0.36]} />
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#2563eb"
            emissiveIntensity={glow * 0.9}
            metalness={0.5}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Right: Miniature Server / Rack Tower */}
      <group position={[2.8, 0.44, 1.85]}>
        <mesh position={[0, 0.42, 0]} castShadow>
          <boxGeometry args={[1.2, 0.84, 0.75]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.2, 0]}>
          <boxGeometry args={[0.52, 0.72, 0.48]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.5} />
        </mesh>
        <mesh position={[0, 1.32, 0.25]}>
          <boxGeometry args={[0.34, 0.05, 0.02]} />
          <meshStandardMaterial color="#22d3ee" emissive="#06b6d4" emissiveIntensity={glow} />
        </mesh>
      </group>

      {/* Framed Glass Display Windows */}
      <WindowBay
        width={3.1}
        height={3.45}
        position={[-2.95, 2.4, 3.4]}
        tintColor="#bfdbfe"
        emissiveColor="#3b82f6"
        emissiveIntensity={isHighlighted ? 0.34 : 0.14}
        mullions={1}
      />
      <WindowBay
        width={3.1}
        height={3.45}
        position={[2.95, 2.4, 3.4]}
        tintColor="#bfdbfe"
        emissiveColor="#3b82f6"
        emissiveIntensity={isHighlighted ? 0.34 : 0.14}
        mullions={1}
      />

      {/* Double Glass Entrance Portal */}
      <EntrancePortal
        position={[0, 0.36, 3.42]}
        width={2.5}
        height={3.08}
        accentColor="#3b82f6"
        isHighlighted={isHighlighted}
      />

      {/* Entrance Planters */}
      <EntrancePlanter position={[-3.3, 0.36, 4.15]} flowerColor="#38bdf8" scale={0.85} />
      <EntrancePlanter position={[3.3, 0.36, 4.15]} flowerColor="#38bdf8" scale={0.85} />

      {/* Cantilevered entrance canopy with cyan/blue LED rim */}
      <mesh position={[0, 3.92, 4.1]} castShadow>
        <boxGeometry args={[10.4, 0.24, 1.9]} />
        <meshStandardMaterial color="#1e293b" roughness={0.42} metalness={0.48} />
      </mesh>
      <mesh position={[0, 3.83, 5.06]}>
        <boxGeometry args={[10.2, 0.08, 0.08]} />
        <meshStandardMaterial color="#38bdf8" emissive="#3b82f6" emissiveIntensity={glow * 1.35} />
      </mesh>

      {/* Roofline, Framed Skylight Monitor & Rooftop Utility */}
      <mesh position={[0, 5.25, -0.15]} castShadow>
        <boxGeometry args={[11.2, 0.35, 7.6]} />
        <meshStandardMaterial color="#334155" roughness={0.58} />
      </mesh>
      <mesh position={[0, 5.48, -0.4]} castShadow>
        <boxGeometry args={[6.8, 0.18, 4.0]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh position={[0, 5.76, -0.4]} castShadow>
        <boxGeometry args={[6.3, 0.56, 3.5]} />
        <meshStandardMaterial
          color="#93c5fd"
          emissive="#2563eb"
          emissiveIntensity={isHighlighted ? 0.48 : 0.2}
          transparent
          opacity={0.72}
          roughness={0.14}
        />
      </mesh>
      <RooftopUtility position={[4.1, 5.42, -2.5]} accentColor="#38bdf8" />

      {/* Exterior Signboard */}
      <ArchitecturalSign
        text={config.signText}
        width={4.6}
        height={0.95}
        bgColor="#172030"
        accentColor="#3b82f6"
        position={[0, 4.56, 3.74]}
        emissiveIntensity={isHighlighted ? 0.65 : 0.32}
      />
    </group>
  );
}
