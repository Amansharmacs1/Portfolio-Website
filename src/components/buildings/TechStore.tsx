import type { BuildingConfig } from '../../data/buildings';
import { ArchitecturalSign } from './ArchitecturalSign';

interface SubBuildingProps {
  config: BuildingConfig;
  isHighlighted: boolean;
}

export function TechStore({ config, isHighlighted }: SubBuildingProps) {
  const glow = isHighlighted ? 0.85 : 0.4;

  return (
    <group>
      {/* Stepped stone plinth */}
      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <boxGeometry args={[11.2, 0.36, 7.6]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.78} />
      </mesh>

      {/* Entrance front steps */}
      <mesh position={[0, 0.12, 4.15]} receiveShadow>
        <boxGeometry args={[4.4, 0.24, 0.9]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
      </mesh>

      {/* Main ivory architectural shell (back & side wings) */}
      <mesh position={[0, 2.7, -1.35]} castShadow receiveShadow>
        <boxGeometry args={[10.8, 4.8, 4.5]} />
        <meshStandardMaterial color="#f5f2eb" roughness={0.72} />
      </mesh>

      {/* Left & Right structural side piers */}
      <mesh position={[-5.0, 2.7, 2.2]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 4.8, 2.7]} />
        <meshStandardMaterial color="#e8e3d9" roughness={0.75} />
      </mesh>
      <mesh position={[5.0, 2.7, 2.2]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 4.8, 2.7]} />
        <meshStandardMaterial color="#e8e3d9" roughness={0.75} />
      </mesh>

      {/* Visible illuminated interior showroom floor & backdrop */}
      <mesh position={[0, 0.4, 1.4]} receiveShadow>
        <boxGeometry args={[9.2, 0.08, 3.6]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.45} />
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

      {/* Empty interior display plinths (Phase 1 architectural hint) */}
      {[-2.8, 0, 2.8].map((x, idx) => (
        <group key={idx} position={[x, 0.44, 1.85]}>
          <mesh position={[0, 0.42, 0]} castShadow>
            <boxGeometry args={[1.15, 0.84, 0.75]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.88, 0]}>
            <boxGeometry args={[0.85, 0.06, 0.55]} />
            <meshStandardMaterial
              color="#3b82f6"
              emissive="#3b82f6"
              emissiveIntensity={glow}
            />
          </mesh>
        </group>
      ))}

      {/* Large glass storefront panels */}
      <mesh position={[-2.95, 2.45, 3.38]}>
        <planeGeometry args={[3.15, 3.6]} />
        <meshStandardMaterial
          color="#bfdbfe"
          emissive="#3b82f6"
          emissiveIntensity={isHighlighted ? 0.35 : 0.12}
          transparent
          opacity={0.45}
          roughness={0.12}
          metalness={0.25}
        />
      </mesh>
      <mesh position={[2.95, 2.45, 3.38]}>
        <planeGeometry args={[3.15, 3.6]} />
        <meshStandardMaterial
          color="#bfdbfe"
          emissive="#3b82f6"
          emissiveIntensity={isHighlighted ? 0.35 : 0.12}
          transparent
          opacity={0.45}
          roughness={0.12}
          metalness={0.25}
        />
      </mesh>

      {/* Center double glass entrance */}
      <mesh position={[0, 1.9, 3.4]}>
        <boxGeometry args={[2.5, 3.0, 0.1]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.45} />
      </mesh>
      <mesh position={[-0.58, 1.85, 3.46]}>
        <planeGeometry args={[1.0, 2.6]} />
        <meshStandardMaterial color="#e0f2fe" transparent opacity={0.58} roughness={0.1} />
      </mesh>
      <mesh position={[0.58, 1.85, 3.46]}>
        <planeGeometry args={[1.0, 2.6]} />
        <meshStandardMaterial color="#e0f2fe" transparent opacity={0.58} roughness={0.1} />
      </mesh>

      {/* Modern blue accent mullions & exterior fins */}
      {[-4.4, -1.35, 1.35, 4.4].map((x, idx) => (
        <mesh key={idx} position={[x, 2.55, 3.48]} castShadow>
          <boxGeometry args={[0.16, 4.2, 0.28]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.5} />
        </mesh>
      ))}

      {/* Cantilevered entrance canopy with blue LED rim */}
      <mesh position={[0, 3.9, 4.1]} castShadow>
        <boxGeometry args={[10.4, 0.24, 1.9]} />
        <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.45} />
      </mesh>
      <mesh position={[0, 3.82, 5.06]}>
        <boxGeometry args={[10.2, 0.08, 0.08]} />
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#3b82f6"
          emissiveIntensity={glow * 1.4}
        />
      </mesh>

      {/* Roofline & Skylight Monitor */}
      <mesh position={[0, 5.25, -0.15]} castShadow>
        <boxGeometry args={[11.2, 0.35, 7.6]} />
        <meshStandardMaterial color="#334155" roughness={0.6} />
      </mesh>
      <mesh position={[0, 5.7, -0.4]} castShadow>
        <boxGeometry args={[6.4, 0.65, 3.6]} />
        <meshStandardMaterial
          color="#93c5fd"
          emissive="#2563eb"
          emissiveIntensity={isHighlighted ? 0.45 : 0.18}
          transparent
          opacity={0.78}
          roughness={0.2}
        />
      </mesh>

      {/* Exterior Signboard */}
      <ArchitecturalSign
        text={config.signText}
        width={4.6}
        height={0.95}
        bgColor="#172030"
        accentColor="#3b82f6"
        position={[0, 4.55, 3.72]}
        emissiveIntensity={isHighlighted ? 0.6 : 0.3}
      />
    </group>
  );
}
