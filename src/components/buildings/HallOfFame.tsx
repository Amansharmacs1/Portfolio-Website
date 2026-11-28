import type { BuildingConfig } from '../../data/buildings';
import { EntrancePlanter, EntrancePortal, WindowBay } from './ArchitecturalDetails';
import { ArchitecturalSign } from './ArchitecturalSign';

interface SubBuildingProps {
  config: BuildingConfig;
  isHighlighted: boolean;
}

export function HallOfFame({ config, isHighlighted }: SubBuildingProps) {
  const glow = isHighlighted ? 0.95 : 0.45;

  return (
    <group>
      {/* Museum marble-ivory podium + double front steps */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[11.8, 0.5, 8.0]} />
        <meshStandardMaterial color="#eee8dc" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.14, 4.35]} receiveShadow>
        <boxGeometry args={[6.4, 0.28, 0.95]} />
        <meshStandardMaterial color="#e2dacb" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.28, 4.05]} receiveShadow>
        <boxGeometry args={[5.4, 0.16, 0.5]} />
        <meshStandardMaterial color="#ebe4d7" roughness={0.76} />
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
          emissiveIntensity={isHighlighted ? 0.42 : 0.22}
          roughness={0.5}
        />
      </mesh>

      {/* Display windows with miniature gilded trophy pedestals inside */}
      {[-3.95, 3.95].map((x, idx) => (
        <group key={idx} position={[x, 2.45, 2.7]}>
          <WindowBay
            width={1.95}
            height={2.9}
            position={[0, 0, 0.02]}
            tintColor="#fde68a"
            emissiveColor="#d97706"
            emissiveIntensity={isHighlighted ? 0.36 : 0.16}
            mullions={0}
            frameColor="#44403c"
          />
          <mesh position={[0, -0.82, -0.45]}>
            <cylinderGeometry args={[0.36, 0.42, 0.85, 12]} />
            <meshStandardMaterial color="#d6cfc2" roughness={0.6} />
          </mesh>
          {/* Miniature golden trophy silhouette */}
          <mesh position={[0, -0.22, -0.45]}>
            <cylinderGeometry args={[0.24, 0.1, 0.36, 12]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#f59e0b"
              emissiveIntensity={glow * 0.6}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        </group>
      ))}

      {/* Grand Glass Museum Entrance */}
      <EntrancePortal
        position={[0, 0.5, 2.74]}
        width={2.5}
        height={3.25}
        accentColor="#f59e0b"
        frameColor="#292524"
        isHighlighted={isHighlighted}
      />

      {/* Classical-modern front columns with bases and golden capitals */}
      {[-4.75, -2.35, 2.35, 4.75].map((x, idx) => (
        <group key={idx} position={[x, 0.5, 3.55]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <boxGeometry args={[0.68, 0.32, 0.68]} />
            <meshStandardMaterial color="#dfd8ca" roughness={0.7} />
          </mesh>
          <mesh position={[0, 2.3, 0]} castShadow>
            <cylinderGeometry args={[0.24, 0.28, 4.2, 14]} />
            <meshStandardMaterial color="#ede7db" roughness={0.68} />
          </mesh>
          <mesh position={[0, 4.38, 0]} castShadow>
            <boxGeometry args={[0.66, 0.22, 0.66]} />
            <meshStandardMaterial color="#d97706" metalness={0.5} roughness={0.35} />
          </mesh>
        </group>
      ))}

      {/* Entrance Planters */}
      <EntrancePlanter position={[-3.3, 0.5, 4.1]} flowerColor="#f59e0b" scale={0.82} />
      <EntrancePlanter position={[3.3, 0.5, 4.1]} flowerColor="#f59e0b" scale={0.82} />

      {/* Museum architrave / frieze + warm gold accent trim */}
      <mesh position={[0, 5.25, 0.6]} castShadow>
        <boxGeometry args={[11.6, 0.55, 7.6]} />
        <meshStandardMaterial color="#293548" roughness={0.55} />
      </mesh>
      <mesh position={[0, 4.98, 4.42]}>
        <boxGeometry args={[11.4, 0.1, 0.1]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={glow}
          metalness={0.55}
          roughness={0.22}
        />
      </mesh>

      {/* Stepped museum pediment + stylized golden trophy monument on roof */}
      <mesh position={[0, 5.85, 0.4]} castShadow>
        <boxGeometry args={[7.4, 0.7, 5.0]} />
        <meshStandardMaterial color="#eae4d7" roughness={0.72} />
      </mesh>
      <mesh position={[0, 6.26, 0.4]} castShadow>
        <boxGeometry args={[4.4, 0.22, 3.0]} />
        <meshStandardMaterial color="#d97706" metalness={0.5} roughness={0.35} />
      </mesh>
      <group position={[0, 6.85, 2.2]}>
        <mesh position={[0, -0.35, 0]} castShadow>
          <cylinderGeometry args={[0.45, 0.55, 0.4, 12]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.18, 0]} castShadow>
          <cylinderGeometry args={[0.52, 0.2, 0.65, 16]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#f59e0b"
            emissiveIntensity={glow * 0.75}
            metalness={0.78}
            roughness={0.18}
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
        emissiveIntensity={isHighlighted ? 0.65 : 0.32}
      />
    </group>
  );
}
