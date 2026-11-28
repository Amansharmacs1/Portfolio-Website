import type { BuildingConfig } from '../../data/buildings';
import {
  EntrancePlanter,
  EntrancePortal,
  RooftopUtility,
  WindowBay,
} from './ArchitecturalDetails';
import { ArchitecturalSign } from './ArchitecturalSign';

interface SubBuildingProps {
  config: BuildingConfig;
  isHighlighted: boolean;
}

/**
 * Largest & most visually prominent landmark building in the district.
 */
export function ProjectShowroom({ config, isHighlighted }: SubBuildingProps) {
  const glow = isHighlighted ? 0.98 : 0.48;

  return (
    <group>
      {/* Grand two-tier stone podium & illuminated entrance steps */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[14.2, 0.4, 9.2]} />
        <meshStandardMaterial color="#e8e3d9" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.1, 4.95]} receiveShadow>
        <boxGeometry args={[7.2, 0.2, 1.3]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.22, 4.6]} receiveShadow>
        <boxGeometry args={[5.8, 0.14, 0.7]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.18, 5.62]}>
        <boxGeometry args={[6.8, 0.04, 0.05]} />
        <meshStandardMaterial color="#a78bfa" emissive="#7c3aed" emissiveIntensity={glow} />
      </mesh>

      {/* Main lower exhibition hall + dark slate flank wings */}
      <mesh position={[0, 2.7, -1.8]} castShadow receiveShadow>
        <boxGeometry args={[13.4, 4.8, 5.2]} />
        <meshStandardMaterial color="#f8f6f1" roughness={0.7} />
      </mesh>
      <mesh position={[-6.1, 2.7, 2.3]} castShadow receiveShadow>
        <boxGeometry args={[1.3, 4.8, 3.4]} />
        <meshStandardMaterial color="#273244" roughness={0.52} metalness={0.2} />
      </mesh>
      <mesh position={[6.1, 2.7, 2.3]} castShadow receiveShadow>
        <boxGeometry args={[1.3, 4.8, 3.4]} />
        <meshStandardMaterial color="#273244" roughness={0.52} metalness={0.2} />
      </mesh>

      {/* Side architectural glass slots */}
      {[-6.78, 6.78].map((sx, idx) => (
        <mesh key={idx} position={[sx, 3.3, -1.2]} rotation={[0, idx === 0 ? -Math.PI / 2 : Math.PI / 2, 0]}>
          <planeGeometry args={[3.6, 2.4]} />
          <meshStandardMaterial
            color="#c4b5fd"
            emissive="#6366f1"
            emissiveIntensity={0.2}
            transparent
            opacity={0.48}
            roughness={0.1}
          />
        </mesh>
      ))}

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
          emissiveIntensity={isHighlighted ? 0.36 : 0.2}
          roughness={0.55}
        />
      </mesh>
      {/* Mezzanine balcony + glass railing visible inside */}
      <mesh position={[0, 3.55, 1.45]}>
        <boxGeometry args={[10.6, 0.22, 1.4]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.5} />
      </mesh>
      <mesh position={[0, 3.95, 2.1]}>
        <planeGeometry args={[10.4, 0.55]} />
        <meshStandardMaterial color="#ddd6fe" transparent opacity={0.55} roughness={0.1} />
      </mesh>

      {/* Exhibition display screens & pedestals inside ground gallery */}
      {[-3.4, 0, 3.4].map((x, idx) => (
        <group key={idx} position={[x, 0.48, 2.2]}>
          <mesh position={[0, 0.52, 0]} castShadow>
            <cylinderGeometry args={[0.55, 0.65, 1.04, 16]} />
            <meshStandardMaterial color="#ffffff" roughness={0.45} />
          </mesh>
          <mesh position={[0, 1.08, 0]}>
            <cylinderGeometry args={[0.5, 0.5, 0.06, 16]} />
            <meshStandardMaterial color="#a78bfa" emissive="#7c3aed" emissiveIntensity={glow} />
          </mesh>
          {/* Miniature floating exhibition screen / sculpture silhouette */}
          <mesh position={[0, 1.5, 0]} rotation={[0, idx * 0.4, 0]}>
            <boxGeometry args={[idx === 1 ? 0.85 : 0.55, 0.5, 0.08]} />
            <meshStandardMaterial color="#c4b5fd" emissive="#6366f1" emissiveIntensity={glow * 0.8} />
          </mesh>
        </group>
      ))}

      {/* Upper cantilevered gallery volume with vertical sun-breaker fins */}
      <mesh position={[0, 6.2, 0.3]} castShadow receiveShadow>
        <boxGeometry args={[14.4, 2.6, 8.6]} />
        <meshStandardMaterial color="#f4f1ea" roughness={0.7} />
      </mesh>
      {/* Upper terrace balcony ledge & glass balustrade */}
      <mesh position={[0, 4.92, 4.82]} castShadow>
        <boxGeometry args={[13.8, 0.16, 0.7]} />
        <meshStandardMaterial color="#334155" roughness={0.5} />
      </mesh>
      <mesh position={[0, 5.26, 5.14]}>
        <planeGeometry args={[13.2, 0.52]} />
        <meshStandardMaterial color="#c4b5fd" transparent opacity={0.48} roughness={0.1} />
      </mesh>

      {/* Upper panoramic ribbon window with architectural mullions */}
      <WindowBay
        width={11.8}
        height={1.55}
        position={[0, 6.22, 4.62]}
        tintColor="#c4b5fd"
        emissiveColor="#6366f1"
        emissiveIntensity={isHighlighted ? 0.5 : 0.25}
        mullions={5}
      />

      {/* Sweeping double-height lower glass curtain walls */}
      <WindowBay
        width={4.05}
        height={4.05}
        position={[-3.3, 2.55, 3.96]}
        tintColor="#ddd6fe"
        emissiveColor="#7c3aed"
        emissiveIntensity={isHighlighted ? 0.32 : 0.14}
        mullions={2}
      />
      <WindowBay
        width={4.05}
        height={4.05}
        position={[3.3, 2.55, 3.96]}
        tintColor="#ddd6fe"
        emissiveColor="#7c3aed"
        emissiveIntensity={isHighlighted ? 0.32 : 0.14}
        mullions={2}
      />

      {/* Grand Double Glass Portal */}
      <EntrancePortal
        position={[0, 0.4, 4.02]}
        width={2.75}
        height={3.45}
        accentColor="#7c3aed"
        isHighlighted={isHighlighted}
      />

      {/* Sculptural angled architectural columns */}
      {[-5.0, -1.6, 1.6, 5.0].map((x, idx) => (
        <mesh key={idx} position={[x, 2.75, 4.35]} rotation={[-0.08, 0, 0]} castShadow>
          <boxGeometry args={[0.24, 4.9, 0.32]} />
          <meshStandardMaterial color="#334155" roughness={0.45} metalness={0.45} />
        </mesh>
      ))}

      {/* Outdoor Exhibition Monoliths + Planters flanking steps */}
      {[-4.2, 4.2].map((x, idx) => (
        <group key={idx} position={[x, 0.4, 4.7]}>
          <mesh position={[0, 0.42, 0]} castShadow>
            <boxGeometry args={[0.7, 0.84, 0.45]} />
            <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0.9, 0]}>
            <octahedronGeometry args={[0.22, 0]} />
            <meshStandardMaterial color="#a78bfa" emissive="#7c3aed" emissiveIntensity={glow} />
          </mesh>
        </group>
      ))}
      <EntrancePlanter position={[-5.7, 0.4, 4.7]} flowerColor="#a78bfa" scale={0.9} />
      <EntrancePlanter position={[5.7, 0.4, 4.7]} flowerColor="#a78bfa" scale={0.9} />

      {/* Asymmetric sculptural wave roof crown + illuminated indigo/purple cove */}
      <mesh position={[0, 7.68, 0.35]} rotation={[0.04, 0, 0]} castShadow>
        <boxGeometry args={[15.0, 0.36, 9.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.48} metalness={0.42} />
      </mesh>
      <mesh position={[0, 7.45, 4.96]}>
        <boxGeometry args={[14.2, 0.12, 0.12]} />
        <meshStandardMaterial color="#a78bfa" emissive="#7c3aed" emissiveIntensity={glow * 1.35} />
      </mesh>
      {/* Roof architectural gallery clerestory & light masts */}
      <mesh position={[2.4, 8.2, -0.4]} castShadow>
        <boxGeometry args={[7.8, 0.78, 2.8]} />
        <meshStandardMaterial color="#312e81" roughness={0.55} />
      </mesh>
      <mesh position={[2.4, 8.22, 1.02]}>
        <planeGeometry args={[6.8, 0.38]} />
        <meshStandardMaterial color="#c4b5fd" emissive="#8b5cf6" emissiveIntensity={glow * 0.9} />
      </mesh>
      <RooftopUtility position={[-4.5, 7.85, -1.2]} accentColor="#a78bfa" />

      {/* Prominent Showroom Sign */}
      <ArchitecturalSign
        text={config.signText}
        width={6.2}
        height={1.15}
        bgColor="#1e1b4b"
        accentColor="#8b5cf6"
        position={[0, 4.88, 4.68]}
        emissiveIntensity={isHighlighted ? 0.68 : 0.34}
      />
    </group>
  );
}
