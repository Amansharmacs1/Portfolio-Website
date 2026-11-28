import type { BuildingConfig } from '../../data/buildings';
import { ArchitecturalSign } from './ArchitecturalSign';

interface SubBuildingProps {
  config: BuildingConfig;
  isHighlighted: boolean;
}

export function CampusCorner({ config, isHighlighted }: SubBuildingProps) {
  const glow = isHighlighted ? 0.85 : 0.35;

  return (
    <group>
      {/* University stone courtyard terrace */}
      <mesh position={[0, 0.18, 0.3]} castShadow receiveShadow>
        <boxGeometry args={[11.4, 0.36, 8.2]} />
        <meshStandardMaterial color="#e6e1d6" roughness={0.8} />
      </mesh>

      {/* Main academic hall */}
      <mesh position={[0, 2.55, -0.8]} castShadow receiveShadow>
        <boxGeometry args={[10.6, 4.4, 5.4]} />
        <meshStandardMaterial color="#f5f1e6" roughness={0.75} />
      </mesh>

      {/* Warm brick-terracotta accent band */}
      <mesh position={[0, 4.45, -0.8]} castShadow>
        <boxGeometry args={[10.9, 0.55, 5.65]} />
        <meshStandardMaterial color="#b96d53" roughness={0.7} />
      </mesh>

      {/* Clock / Bell Towerlet rising on left wing */}
      <group position={[-3.6, 0, -0.8]}>
        <mesh position={[0, 5.8, 0]} castShadow>
          <boxGeometry args={[2.5, 2.7, 2.5]} />
          <meshStandardMaterial color="#ede8dc" roughness={0.74} />
        </mesh>
        {/* Tower roof cap */}
        <mesh position={[0, 7.55, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[1.95, 1.25, 4]} />
          <meshStandardMaterial color="#0f766e" roughness={0.58} />
        </mesh>
        {/* Minimalist illuminated clock face */}
        <mesh position={[0, 5.95, 1.27]}>
          <circleGeometry args={[0.58, 24]} />
          <meshStandardMaterial
            color="#fefce8"
            emissive="#fde68a"
            emissiveIntensity={glow * 0.8}
          />
        </mesh>
      </group>

      {/* Colonnade arches / porch pillars */}
      {[-4.2, -1.7, 1.7, 4.2].map((x, idx) => (
        <mesh key={idx} position={[x, 2.25, 2.75]} castShadow>
          <boxGeometry args={[0.42, 3.8, 0.42]} />
          <meshStandardMaterial color="#e5dfd2" roughness={0.72} />
        </mesh>
      ))}
      {/* Porch roof */}
      <mesh position={[0, 4.15, 2.35]} castShadow>
        <boxGeometry args={[10.2, 0.32, 2.2]} />
        <meshStandardMaterial color="#334155" roughness={0.6} />
      </mesh>

      {/* Academic windows & entrance */}
      {[-3.0, 3.0].map((x, idx) => (
        <mesh key={idx} position={[x, 2.3, 1.92]}>
          <planeGeometry args={[1.7, 2.5]} />
          <meshStandardMaterial
            color="#ccfbf1"
            emissive="#0d9488"
            emissiveIntensity={isHighlighted ? 0.35 : 0.16}
            transparent
            opacity={0.56}
            roughness={0.18}
          />
        </mesh>
      ))}
      <mesh position={[0, 1.8, 1.94]}>
        <boxGeometry args={[2.1, 2.9, 0.14]} />
        <meshStandardMaterial color="#1e293b" roughness={0.45} />
      </mesh>
      <mesh position={[0, 1.75, 2.02]}>
        <planeGeometry args={[1.65, 2.45]} />
        <meshStandardMaterial color="#f0fdfa" transparent opacity={0.55} roughness={0.15} />
      </mesh>

      {/* Courtyard benches on front terrace */}
      {[-2.9, 2.9].map((x, idx) => (
        <group key={idx} position={[x, 0.36, 3.65]}>
          <mesh position={[0, 0.28, 0]} castShadow>
            <boxGeometry args={[1.45, 0.1, 0.48]} />
            <meshStandardMaterial color="#b47b4d" roughness={0.75} />
          </mesh>
          <mesh position={[-0.55, 0.14, 0]}>
            <boxGeometry args={[0.1, 0.28, 0.42]} />
            <meshStandardMaterial color="#334155" roughness={0.5} />
          </mesh>
          <mesh position={[0.55, 0.14, 0]}>
            <boxGeometry args={[0.1, 0.28, 0.42]} />
            <meshStandardMaterial color="#334155" roughness={0.5} />
          </mesh>
        </group>
      ))}

      {/* Exterior Signboard */}
      <ArchitecturalSign
        text={config.signText}
        width={4.6}
        height={0.95}
        bgColor="#134e4a"
        accentColor="#2dd4bf"
        position={[0, 4.35, 3.45]}
        emissiveIntensity={isHighlighted ? 0.6 : 0.3}
      />
    </group>
  );
}
