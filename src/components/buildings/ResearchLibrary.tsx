import type { BuildingConfig } from '../../data/buildings';
import { ArchitecturalSign } from './ArchitecturalSign';

interface SubBuildingProps {
  config: BuildingConfig;
  isHighlighted: boolean;
}

export function ResearchLibrary({ config, isHighlighted }: SubBuildingProps) {
  const glow = isHighlighted ? 0.85 : 0.38;

  return (
    <group>
      {/* Quiet stone plinth & steps */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[11.4, 0.4, 8.0]} />
        <meshStandardMaterial color="#e7e0d4" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.12, 4.32]} receiveShadow>
        <boxGeometry args={[4.4, 0.24, 0.9]} />
        <meshStandardMaterial color="#d6cfc2" roughness={0.82} />
      </mesh>

      {/* Main academic ivory & warm slate hall */}
      <mesh position={[0, 2.7, -0.6]} castShadow receiveShadow>
        <boxGeometry args={[10.8, 4.6, 6.4]} />
        <meshStandardMaterial color="#f5f1e8" roughness={0.76} />
      </mesh>

      {/* Warm amber reading room backdrop visible inside */}
      <mesh position={[0, 2.4, 2.62]}>
        <planeGeometry args={[8.8, 3.6]} />
        <meshStandardMaterial
          color="#ffedd5"
          emissive="#f59e0b"
          emissiveIntensity={isHighlighted ? 0.4 : 0.22}
          roughness={0.6}
        />
      </mesh>

      {/* Visible interior bookshelf silhouettes */}
      {[-3.4, 3.4].map((x, idx) => (
        <mesh key={idx} position={[x, 2.1, 2.1]} castShadow>
          <boxGeometry args={[1.6, 2.8, 0.5]} />
          <meshStandardMaterial color="#78350f" roughness={0.8} />
        </mesh>
      ))}

      {/* Large glass reading-room walls */}
      <mesh position={[-3.05, 2.4, 2.82]}>
        <planeGeometry args={[2.9, 3.5]} />
        <meshStandardMaterial
          color="#fed7aa"
          emissive="#ea580c"
          emissiveIntensity={isHighlighted ? 0.28 : 0.12}
          transparent
          opacity={0.44}
          roughness={0.15}
        />
      </mesh>
      <mesh position={[3.05, 2.4, 2.82]}>
        <planeGeometry args={[2.9, 3.5]} />
        <meshStandardMaterial
          color="#fed7aa"
          emissive="#ea580c"
          emissiveIntensity={isHighlighted ? 0.28 : 0.12}
          transparent
          opacity={0.44}
          roughness={0.15}
        />
      </mesh>

      {/* Bookshelf-inspired vertical timber/slate architectural louver fins */}
      {[-4.6, -3.85, -3.1, -2.35, -1.6, 1.6, 2.35, 3.1, 3.85, 4.6].map((x, idx) => (
        <mesh key={idx} position={[x, 2.55, 3.25]} castShadow>
          <boxGeometry args={[0.16, 4.2, 0.42]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? '#925e3c' : '#334155'}
            roughness={0.68}
          />
        </mesh>
      ))}

      {/* Recessed library glass entrance */}
      <mesh position={[0, 1.95, 2.85]}>
        <boxGeometry args={[2.3, 3.1, 0.16]} />
        <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.4} />
      </mesh>
      <mesh position={[0, 1.9, 2.94]}>
        <planeGeometry args={[1.85, 2.65]} />
        <meshStandardMaterial color="#fff7ed" transparent opacity={0.55} roughness={0.12} />
      </mesh>

      {/* Clerestory academic roof + warm cove */}
      <mesh position={[0, 5.15, 0.1]} castShadow>
        <boxGeometry args={[11.4, 0.36, 7.6]} />
        <meshStandardMaterial color="#334155" roughness={0.62} />
      </mesh>
      <mesh position={[0, 5.75, -0.4]} castShadow>
        <boxGeometry args={[8.4, 0.9, 4.2]} />
        <meshStandardMaterial color="#e8e2d5" roughness={0.72} />
      </mesh>
      <mesh position={[0, 5.75, 1.72]}>
        <planeGeometry args={[7.4, 0.48]} />
        <meshStandardMaterial
          color="#fdba74"
          emissive="#ea580c"
          emissiveIntensity={glow}
        />
      </mesh>

      {/* Exterior Signboard */}
      <ArchitecturalSign
        text={config.signText}
        width={4.8}
        height={0.95}
        bgColor="#292524"
        accentColor="#ea580c"
        position={[0, 4.45, 3.65]}
        emissiveIntensity={isHighlighted ? 0.6 : 0.3}
      />
    </group>
  );
}
