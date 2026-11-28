import type { BuildingConfig } from '../../data/buildings';
import { ArchitecturalSign } from './ArchitecturalSign';

interface SubBuildingProps {
  config: BuildingConfig;
  isHighlighted: boolean;
}

/**
 * Largest & most visually prominent landmark building in the district.
 */
export function ProjectShowroom({ config, isHighlighted }: SubBuildingProps) {
  const glow = isHighlighted ? 0.95 : 0.45;

  return (
    <group>
      {/* Grand two-step architectural podium */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[14.2, 0.4, 9.2]} />
        <meshStandardMaterial color="#e6e2d8" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.12, 4.9]} receiveShadow>
        <boxGeometry args={[6.8, 0.24, 1.3]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.78} />
      </mesh>

      {/* Main lower exhibition hall (recessed back + wings) */}
      <mesh position={[0, 2.7, -1.8]} castShadow receiveShadow>
        <boxGeometry args={[13.4, 4.8, 5.2]} />
        <meshStandardMaterial color="#f8f6f1" roughness={0.7} />
      </mesh>
      <mesh position={[-6.1, 2.7, 2.3]} castShadow receiveShadow>
        <boxGeometry args={[1.3, 4.8, 3.4]} />
        <meshStandardMaterial color="#273244" roughness={0.55} />
      </mesh>
      <mesh position={[6.1, 2.7, 2.3]} castShadow receiveShadow>
        <boxGeometry args={[1.3, 4.8, 3.4]} />
        <meshStandardMaterial color="#273244" roughness={0.55} />
      </mesh>

      {/* Visible two-tier interior exhibition gallery */}
      <mesh position={[0, 0.44, 1.6]} receiveShadow>
        <boxGeometry args={[11.2, 0.08, 4.2]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.4} />
      </mesh>
      <mesh position={[0, 3.1, 0.85]}>
        <planeGeometry args={[10.8, 5.2]} />
        <meshStandardMaterial
          color="#ede9fe"
          emissive="#7c3aed"
          emissiveIntensity={isHighlighted ? 0.35 : 0.18}
          roughness={0.55}
        />
      </mesh>
      {/* Mezzanine balcony visible inside */}
      <mesh position={[0, 3.55, 1.45]}>
        <boxGeometry args={[10.6, 0.22, 1.4]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.5} />
      </mesh>
      {/* Empty exhibition pedestals inside ground gallery */}
      {[-3.4, 0, 3.4].map((x, idx) => (
        <group key={idx} position={[x, 0.48, 2.2]}>
          <mesh position={[0, 0.52, 0]} castShadow>
            <cylinderGeometry args={[0.55, 0.65, 1.04, 16]} />
            <meshStandardMaterial color="#ffffff" roughness={0.45} />
          </mesh>
          <mesh position={[0, 1.08, 0]}>
            <cylinderGeometry args={[0.5, 0.5, 0.06, 16]} />
            <meshStandardMaterial
              color="#a78bfa"
              emissive="#7c3aed"
              emissiveIntensity={glow}
            />
          </mesh>
        </group>
      ))}

      {/* Upper cantilevered gallery volume */}
      <mesh position={[0, 6.2, 0.3]} castShadow receiveShadow>
        <boxGeometry args={[14.4, 2.6, 8.6]} />
        <meshStandardMaterial color="#f4f1ea" roughness={0.7} />
      </mesh>

      {/* Upper panoramic ribbon window */}
      <mesh position={[0, 6.2, 4.62]}>
        <planeGeometry args={[11.6, 1.55]} />
        <meshStandardMaterial
          color="#c4b5fd"
          emissive="#6366f1"
          emissiveIntensity={isHighlighted ? 0.48 : 0.24}
          transparent
          opacity={0.62}
          roughness={0.15}
          metalness={0.25}
        />
      </mesh>

      {/* Sweeping double-height lower glass curtain wall */}
      <mesh position={[-3.3, 2.6, 3.95]}>
        <planeGeometry args={[4.1, 4.2]} />
        <meshStandardMaterial
          color="#ddd6fe"
          emissive="#7c3aed"
          emissiveIntensity={isHighlighted ? 0.3 : 0.12}
          transparent
          opacity={0.42}
          roughness={0.12}
        />
      </mesh>
      <mesh position={[3.3, 2.6, 3.95]}>
        <planeGeometry args={[4.1, 4.2]} />
        <meshStandardMaterial
          color="#ddd6fe"
          emissive="#7c3aed"
          emissiveIntensity={isHighlighted ? 0.3 : 0.12}
          transparent
          opacity={0.42}
          roughness={0.12}
        />
      </mesh>

      {/* Grand glass portal */}
      <mesh position={[0, 2.15, 4.02]}>
        <boxGeometry args={[2.7, 3.5, 0.16]} />
        <meshStandardMaterial color="#1e293b" roughness={0.35} metalness={0.5} />
      </mesh>
      <mesh position={[0, 2.05, 4.12]}>
        <planeGeometry args={[2.2, 3.0]} />
        <meshStandardMaterial color="#e0e7ff" transparent opacity={0.58} roughness={0.1} />
      </mesh>

      {/* Sculptural angled architectural columns */}
      {[-5.0, -1.6, 1.6, 5.0].map((x, idx) => (
        <mesh key={idx} position={[x, 2.75, 4.35]} rotation={[-0.08, 0, 0]} castShadow>
          <boxGeometry args={[0.24, 4.9, 0.32]} />
          <meshStandardMaterial color="#334155" roughness={0.45} metalness={0.45} />
        </mesh>
      ))}

      {/* Asymmetric sculptural roof crown + illuminated purple/indigo cove */}
      <mesh position={[0, 7.68, 0.35]} rotation={[0.04, 0, 0]} castShadow>
        <boxGeometry args={[15.0, 0.36, 9.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh position={[0, 7.45, 4.96]}>
        <boxGeometry args={[14.2, 0.12, 0.12]} />
        <meshStandardMaterial
          color="#a78bfa"
          emissive="#7c3aed"
          emissiveIntensity={glow * 1.3}
        />
      </mesh>
      {/* Roof architectural fin */}
      <mesh position={[2.8, 8.2, -0.4]} castShadow>
        <boxGeometry args={[7.2, 0.75, 2.4]} />
        <meshStandardMaterial color="#312e81" roughness={0.55} />
      </mesh>

      {/* Prominent Showroom Sign */}
      <ArchitecturalSign
        text={config.signText}
        width={6.2}
        height={1.15}
        bgColor="#1e1b4b"
        accentColor="#8b5cf6"
        position={[0, 4.85, 4.68]}
        emissiveIntensity={isHighlighted ? 0.65 : 0.32}
      />
    </group>
  );
}
