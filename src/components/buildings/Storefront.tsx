import { EntrancePlanter, WindowBay } from './ArchitecturalDetails';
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
  const glow = isHighlighted ? 0.62 : 0.28;

  return (
    <group position={position}>
      {/* Shop shell */}
      <mesh position={[0, 1.95, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.8, 3.9, 4.4]} />
        <meshStandardMaterial color="#f5f2eb" roughness={0.78} />
      </mesh>

      {/* Decorative cornice & parapet cap */}
      <mesh position={[0, 4.02, 0]} castShadow>
        <boxGeometry args={[2.92, 0.28, 4.55]} />
        <meshStandardMaterial color="#334155" roughness={0.62} />
      </mesh>
      <mesh position={[0, 3.85, 2.26]}>
        <boxGeometry args={[2.85, 0.06, 0.08]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={glow} />
      </mesh>

      {/* Warm visible interior recess + display pedestal */}
      <mesh position={[0, 1.55, 1.55]}>
        <boxGeometry args={[2.3, 2.5, 1.25]} />
        <meshStandardMaterial
          color="#fef3c7"
          emissive="#fbbf24"
          emissiveIntensity={glow}
          roughness={0.5}
        />
      </mesh>
      <mesh position={[-0.35, 0.72, 1.68]}>
        <boxGeometry args={[0.75, 0.68, 0.5]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
      </mesh>

      {/* Framed Glass Storefront Display Window */}
      <WindowBay
        width={1.42}
        height={2.15}
        position={[-0.35, 1.55, 2.21]}
        tintColor="#bae6fd"
        emissiveColor={accentColor}
        emissiveIntensity={isHighlighted ? 0.36 : 0.16}
        mullions={0}
      />

      {/* Recessed Glass Shop Door + Brass Handle */}
      <mesh position={[0.78, 1.25, 2.21]}>
        <boxGeometry args={[0.68, 2.35, 0.08]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.35} />
      </mesh>
      <mesh position={[0.78, 1.35, 2.26]}>
        <planeGeometry args={[0.48, 1.8]} />
        <meshStandardMaterial color="#e0f2fe" transparent opacity={0.52} roughness={0.1} />
      </mesh>
      <mesh position={[0.6, 1.22, 2.28]}>
        <boxGeometry args={[0.04, 0.28, 0.04]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Sloped boutique awning + front trim */}
      <mesh position={[0, 2.65, 2.65]} rotation={[0.32, 0, 0]} castShadow>
        <boxGeometry args={[2.68, 0.14, 1.15]} />
        <meshStandardMaterial color={awningColor} roughness={0.7} />
      </mesh>
      <mesh position={[0, 2.47, 3.19]}>
        <boxGeometry args={[2.68, 0.12, 0.06]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.65} />
      </mesh>

      {/* Exterior warm lantern sconce */}
      <mesh position={[1.18, 2.35, 2.26]}>
        <sphereGeometry args={[0.09, 8, 8]} />
        <meshStandardMaterial color="#fef3c7" emissive="#fbbf24" emissiveIntensity={0.85} />
      </mesh>

      {/* Shop signboard */}
      <ArchitecturalSign
        text={label}
        width={2.45}
        height={0.58}
        bgColor="#172030"
        accentColor={accentColor}
        position={[0, 3.35, 2.26]}
        emissiveIntensity={isHighlighted ? 0.6 : 0.32}
      />

      {/* Sidewalk planter accent */}
      <EntrancePlanter position={[-1.05, 0, 2.7]} flowerColor={accentColor} scale={0.58} />
    </group>
  );
}
