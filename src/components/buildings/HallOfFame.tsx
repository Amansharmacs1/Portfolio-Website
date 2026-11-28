import type { BuildingConfig } from '../../data/buildings';
import { ArchitecturalSign } from './ArchitecturalSign';

interface SubBuildingProps {
  config: BuildingConfig;
  isHighlighted: boolean;
}

export function HallOfFame({ config, isHighlighted }: SubBuildingProps) {
  const glow = isHighlighted ? 0.9 : 0.42;

  return (
    <group>
      {/* Museum marble-ivory podium + front steps */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[11.8, 0.5, 8.0]} />
        <meshStandardMaterial color="#eee8dc" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.14, 4.35]} receiveShadow>
        <boxGeometry args={[6.4, 0.28, 0.95]} />
        <meshStandardMaterial color="#e2dacb" roughness={0.78} />
      </mesh>

      {/* Main museum hall */}
      <mesh position={[0, 2.85, -0.55]} castShadow receiveShadow>
        <boxGeometry args={[11.0, 4.7, 6.4]} />
        <meshStandardMaterial color="#f7f4ec" roughness={0.72} />
      </mesh>

      {/* Warm gold/amber gallery interior backdrop */}
      <mesh position={[0, 2.55, 2.68]}>
        <planeGeometry args={[7.4, 3.6]} />
        <meshStandardMaterial
          color="#fef3c7"
          emissive="#f59e0b"
          emissiveIntensity={isHighlighted ? 0.4 : 0.2}
          roughness={0.5}
        />
      </mesh>

      {/* Display windows flanking the colonnade */}
      {[-3.95, 3.95].map((x, idx) => (
        <group key={idx} position={[x, 2.45, 2.7]}>
          <mesh>
            <planeGeometry args={[1.9, 2.9]} />
            <meshStandardMaterial
              color="#fde68a"
              emissive="#d97706"
              emissiveIntensity={isHighlighted ? 0.35 : 0.15}
              transparent
              opacity={0.52}
              roughness={0.15}
            />
          </mesh>
          {/* Empty trophy pedestal visible behind display glass */}
          <mesh position={[0, -0.75, -0.45]}>
            <cylinderGeometry args={[0.36, 0.42, 0.9, 12]} />
            <meshStandardMaterial color="#d6cfc2" roughness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Grand glass museum entrance */}
      <mesh position={[0, 2.15, 2.72]}>
        <boxGeometry args={[2.5, 3.3, 0.14]} />
        <meshStandardMaterial color="#27272a" roughness={0.4} metalness={0.45} />
      </mesh>
      <mesh position={[0, 2.05, 2.8]}>
        <planeGeometry args={[2.0, 2.85]} />
        <meshStandardMaterial color="#fef9c3" transparent opacity={0.58} roughness={0.1} />
      </mesh>

      {/* Classical-modern front columns */}
      {[-4.75, -2.35, 2.35, 4.75].map((x, idx) => (
        <mesh key={idx} position={[x, 2.8, 3.55]} castShadow>
          <cylinderGeometry args={[0.24, 0.28, 4.6, 14]} />
          <meshStandardMaterial color="#e8e2d5" roughness={0.68} />
        </mesh>
      ))}

      {/* Museum architrave / frieze */}
      <mesh position={[0, 5.25, 0.6]} castShadow>
        <boxGeometry args={[11.6, 0.55, 7.6]} />
        <meshStandardMaterial color="#293548" roughness={0.55} />
      </mesh>
      {/* Warm gold accent trim strip */}
      <mesh position={[0, 4.98, 4.42]}>
        <boxGeometry args={[11.4, 0.1, 0.1]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={glow}
          metalness={0.5}
          roughness={0.25}
        />
      </mesh>

      {/* Stepped museum pediment + stylized golden trophy landmark on roof */}
      <mesh position={[0, 5.85, 0.4]} castShadow>
        <boxGeometry args={[7.4, 0.7, 5.0]} />
        <meshStandardMaterial color="#eae4d7" roughness={0.72} />
      </mesh>
      <group position={[0, 6.75, 2.2]}>
        <mesh position={[0, -0.35, 0]} castShadow>
          <cylinderGeometry args={[0.45, 0.55, 0.4, 12]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.18, 0]} castShadow>
          <cylinderGeometry args={[0.52, 0.2, 0.65, 16]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#f59e0b"
            emissiveIntensity={glow * 0.7}
            metalness={0.75}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Exterior Signboard */}
      <ArchitecturalSign
        text={config.signText}
        width={4.6}
        height={0.95}
        bgColor="#1c1917"
        accentColor="#f59e0b"
        position={[0, 4.45, 4.25]}
        emissiveIntensity={isHighlighted ? 0.6 : 0.3}
      />
    </group>
  );
}
