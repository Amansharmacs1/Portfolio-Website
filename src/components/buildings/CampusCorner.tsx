import type { BuildingConfig } from '../../data/buildings';
import { EntrancePlanter, EntrancePortal, WindowBay } from './ArchitecturalDetails';
import { ArchitecturalSign } from './ArchitecturalSign';

interface SubBuildingProps {
  config: BuildingConfig;
  isHighlighted: boolean;
}

export function CampusCorner({ config, isHighlighted }: SubBuildingProps) {
  const glow = isHighlighted ? 0.9 : 0.38;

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

      {/* Warm brick-terracotta accent band & roof parapet */}
      <mesh position={[0, 4.45, -0.8]} castShadow>
        <boxGeometry args={[10.9, 0.55, 5.65]} />
        <meshStandardMaterial color="#b96d53" roughness={0.7} />
      </mesh>
      <mesh position={[0, 4.82, -0.8]} castShadow>
        <boxGeometry args={[11.1, 0.16, 5.85]} />
        <meshStandardMaterial color="#e6e1d6" roughness={0.75} />
      </mesh>

      {/* Clock / Bell Towerlet rising on left wing */}
      <group position={[-3.6, 0, -0.8]}>
        <mesh position={[0, 5.8, 0]} castShadow>
          <boxGeometry args={[2.5, 2.7, 2.5]} />
          <meshStandardMaterial color="#ede8dc" roughness={0.74} />
        </mesh>
        {/* Tower roof spire */}
        <mesh position={[0, 7.55, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[1.95, 1.25, 4]} />
          <meshStandardMaterial color="#0f766e" roughness={0.55} />
        </mesh>
        {/* Finial spire */}
        <mesh position={[0, 8.32, 0]}>
          <cylinderGeometry args={[0.04, 0.08, 0.45, 8]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.7} roughness={0.25} />
        </mesh>
        {/* Clock face with frame */}
        <mesh position={[0, 5.95, 1.26]}>
          <circleGeometry args={[0.64, 24]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.5} />
        </mesh>
        <mesh position={[0, 5.95, 1.28]}>
          <circleGeometry args={[0.54, 24]} />
          <meshStandardMaterial
            color="#fefce8"
            emissive="#fde68a"
            emissiveIntensity={glow * 0.85}
          />
        </mesh>
      </group>

      {/* Colonnade porch pillars with stone plinth bases */}
      {[-4.2, -1.7, 1.7, 4.2].map((x, idx) => (
        <group key={idx} position={[x, 0.36, 2.75]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <boxGeometry args={[0.58, 0.32, 0.58]} />
            <meshStandardMaterial color="#dcd5c6" roughness={0.75} />
          </mesh>
          <mesh position={[0, 1.95, 0]} castShadow>
            <boxGeometry args={[0.42, 3.6, 0.42]} />
            <meshStandardMaterial color="#e5dfd2" roughness={0.72} />
          </mesh>
        </group>
      ))}
      {/* Porch roof */}
      <mesh position={[0, 4.15, 2.35]} castShadow>
        <boxGeometry args={[10.2, 0.32, 2.2]} />
        <meshStandardMaterial color="#334155" roughness={0.6} />
      </mesh>

      {/* Academic framed windows & entrance */}
      <WindowBay
        width={1.75}
        height={2.5}
        position={[-3.0, 2.3, 1.92]}
        tintColor="#ccfbf1"
        emissiveColor="#0d9488"
        emissiveIntensity={isHighlighted ? 0.36 : 0.18}
        mullions={1}
        frameColor="#1e293b"
      />
      <WindowBay
        width={1.75}
        height={2.5}
        position={[3.0, 2.3, 1.92]}
        tintColor="#ccfbf1"
        emissiveColor="#0d9488"
        emissiveIntensity={isHighlighted ? 0.36 : 0.18}
        mullions={1}
        frameColor="#1e293b"
      />
      <EntrancePortal
        position={[0, 0.36, 1.95]}
        width={2.15}
        height={2.9}
        accentColor="#0d9488"
        isHighlighted={isHighlighted}
      />

      {/* Courtyard benches + flowering planters */}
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
      <EntrancePlanter position={[-4.8, 0.36, 3.65]} flowerColor="#2dd4bf" scale={0.8} />
      <EntrancePlanter position={[4.8, 0.36, 3.65]} flowerColor="#2dd4bf" scale={0.8} />

      {/* Exterior Signboard */}
      <ArchitecturalSign
        text={config.signText}
        width={4.6}
        height={0.95}
        bgColor="#134e4a"
        accentColor="#2dd4bf"
        position={[0, 4.35, 3.45]}
        emissiveIntensity={isHighlighted ? 0.65 : 0.32}
      />
    </group>
  );
}
