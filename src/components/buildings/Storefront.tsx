import { ArchitecturalSign } from './ArchitecturalSign';

interface StorefrontProps {
  label: string;
  accentColor: string;
  awningColor: string;
  position: [number, number, number];
  isHighlighted: boolean;
}

/**
 * Individual mini-shop module used along Social Plaza's commercial street.
 */
export function Storefront({
  label,
  accentColor,
  awningColor,
  position,
  isHighlighted,
}: StorefrontProps) {
  const glow = isHighlighted ? 0.55 : 0.25;

  return (
    <group position={position}>
      {/* Shop shell */}
      <mesh position={[0, 1.95, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.8, 3.9, 4.4]} />
        <meshStandardMaterial color="#f5f2eb" roughness={0.78} />
      </mesh>

      {/* Roof parapet cap */}
      <mesh position={[0, 4.02, 0]} castShadow>
        <boxGeometry args={[2.92, 0.28, 4.55]} />
        <meshStandardMaterial color="#334155" roughness={0.65} />
      </mesh>

      {/* Warm visible interior recess */}
      <mesh position={[0, 1.55, 1.55]}>
        <boxGeometry args={[2.3, 2.5, 1.25]} />
        <meshStandardMaterial
          color="#fef3c7"
          emissive="#fbbf24"
          emissiveIntensity={glow}
          roughness={0.5}
        />
      </mesh>

      {/* Glass storefront window */}
      <mesh position={[-0.35, 1.55, 2.21]}>
        <planeGeometry args={[1.45, 2.2]} />
        <meshStandardMaterial
          color="#bae6fd"
          emissive={accentColor}
          emissiveIntensity={isHighlighted ? 0.35 : 0.14}
          transparent
          opacity={0.52}
          roughness={0.15}
          metalness={0.2}
        />
      </mesh>

      {/* Glass shop door */}
      <mesh position={[0.78, 1.25, 2.21]}>
        <boxGeometry args={[0.68, 2.35, 0.08]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh position={[0.78, 1.35, 2.26]}>
        <planeGeometry args={[0.48, 1.8]} />
        <meshStandardMaterial color="#e0f2fe" transparent opacity={0.55} roughness={0.1} />
      </mesh>

      {/* Sloped boutique awning */}
      <mesh position={[0, 2.65, 2.65]} rotation={[0.32, 0, 0]} castShadow>
        <boxGeometry args={[2.68, 0.14, 1.15]} />
        <meshStandardMaterial color={awningColor} roughness={0.7} />
      </mesh>

      {/* Shop signboard */}
      <ArchitecturalSign
        text={label}
        width={2.45}
        height={0.58}
        bgColor="#172030"
        accentColor={accentColor}
        position={[0, 3.35, 2.26]}
        emissiveIntensity={isHighlighted ? 0.55 : 0.3}
      />

      {/* Sidewalk planter accent */}
      <mesh position={[-1.05, 0.32, 2.68]} castShadow>
        <boxGeometry args={[0.45, 0.45, 0.45]} />
        <meshStandardMaterial color="#64748b" roughness={0.8} />
      </mesh>
      <mesh position={[-1.05, 0.65, 2.68]} castShadow>
        <dodecahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial color="#4f8f66" roughness={0.85} />
      </mesh>
    </group>
  );
}
