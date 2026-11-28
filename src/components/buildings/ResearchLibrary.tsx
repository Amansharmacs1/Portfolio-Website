import type { BuildingConfig } from '../../data/buildings';
import { EntrancePlanter, EntrancePortal, WindowBay } from './ArchitecturalDetails';
import { ArchitecturalSign } from './ArchitecturalSign';

interface SubBuildingProps {
  config: BuildingConfig;
  isHighlighted: boolean;
}

export function ResearchLibrary({ config, isHighlighted }: SubBuildingProps) {
  const glow = isHighlighted ? 0.92 : 0.42;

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
          emissiveIntensity={isHighlighted ? 0.42 : 0.22}
          roughness={0.6}
        />
      </mesh>

      {/* Multi-tier interior bookshelves + warm desk lamps */}
      {[-3.4, 3.4].map((x, idx) => (
        <group key={idx} position={[x, 0.42, 2.05]}>
          <mesh position={[0, 1.55, 0]} castShadow>
            <boxGeometry args={[1.65, 2.85, 0.5]} />
            <meshStandardMaterial color="#78350f" roughness={0.8} />
          </mesh>
          {/* Book shelf color tiers */}
          {[0.8, 1.5, 2.2].map((sy, j) => (
            <mesh key={j} position={[0, sy, 0.26]}>
              <boxGeometry args={[1.4, 0.22, 0.06]} />
              <meshStandardMaterial color={j === 1 ? '#d97706' : '#b45309'} roughness={0.7} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Large framed glass reading-room walls */}
      <WindowBay
        width={2.95}
        height={3.45}
        position={[-3.05, 2.4, 2.82]}
        tintColor="#fed7aa"
        emissiveColor="#ea580c"
        emissiveIntensity={isHighlighted ? 0.3 : 0.14}
        mullions={1}
        frameColor="#44403c"
      />
      <WindowBay
        width={2.95}
        height={3.45}
        position={[3.05, 2.4, 2.82]}
        tintColor="#fed7aa"
        emissiveColor="#ea580c"
        emissiveIntensity={isHighlighted ? 0.3 : 0.14}
        mullions={1}
        frameColor="#44403c"
      />

      {/* Bookshelf-inspired vertical timber/slate architectural louver fins */}
      {[-4.6, -3.85, -3.1, -2.35, -1.6, 1.6, 2.35, 3.1, 3.85, 4.6].map((x, idx) => (
        <mesh key={idx} position={[x, 2.55, 3.26]} castShadow>
          <boxGeometry args={[0.16, 4.2, 0.42]} />
          <meshStandardMaterial color={idx % 2 === 0 ? '#925e3c' : '#334155'} roughness={0.68} />
        </mesh>
      ))}

      {/* Recessed library glass entrance + planters */}
      <EntrancePortal
        position={[0, 0.4, 2.86]}
        width={2.35}
        height={3.05}
        accentColor="#ea580c"
        frameColor="#292524"
        isHighlighted={isHighlighted}
      />
      <EntrancePlanter position={[-3.1, 0.4, 3.7]} flowerColor="#fb923c" scale={0.8} />
      <EntrancePlanter position={[3.1, 0.4, 3.7]} flowerColor="#fb923c" scale={0.8} />

      {/* Warm outdoor reading bench & miniature book-stack accent */}
      <group position={[-4.5, 0.4, 3.7]}>
        <mesh position={[0, 0.25, 0]} castShadow>
          <boxGeometry args={[1.2, 0.1, 0.44]} />
          <meshStandardMaterial color="#b47b4d" roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.12, 0]}>
          <boxGeometry args={[0.95, 0.24, 0.36]} />
          <meshStandardMaterial color="#334155" roughness={0.5} />
        </mesh>
      </group>

      {/* Clerestory academic roof + warm timber cornice */}
      <mesh position={[0, 5.15, 0.1]} castShadow>
        <boxGeometry args={[11.4, 0.36, 7.6]} />
        <meshStandardMaterial color="#334155" roughness={0.62} />
      </mesh>
      <mesh position={[0, 4.94, 3.9]}>
        <boxGeometry args={[11.1, 0.1, 0.12]} />
        <meshStandardMaterial color="#b47b4d" roughness={0.7} />
      </mesh>
      <mesh position={[0, 5.75, -0.4]} castShadow>
        <boxGeometry args={[8.4, 0.9, 4.2]} />
        <meshStandardMaterial color="#e8e2d5" roughness={0.72} />
      </mesh>
      <mesh position={[0, 5.75, 1.72]}>
        <planeGeometry args={[7.4, 0.48]} />
        <meshStandardMaterial color="#fdba74" emissive="#ea580c" emissiveIntensity={glow} />
      </mesh>

      {/* Exterior Signboard */}
      <ArchitecturalSign
        text={config.signText}
        width={4.8}
        height={0.95}
        bgColor="#292524"
        accentColor="#ea580c"
        position={[0, 4.45, 3.65]}
        emissiveIntensity={isHighlighted ? 0.65 : 0.32}
      />
    </group>
  );
}
