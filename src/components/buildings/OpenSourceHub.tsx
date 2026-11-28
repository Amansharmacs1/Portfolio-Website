import type { BuildingConfig } from '../../data/buildings';
import { ArchitecturalSign } from './ArchitecturalSign';

interface SubBuildingProps {
  config: BuildingConfig;
  isHighlighted: boolean;
}

export function OpenSourceHub({ config, isHighlighted }: SubBuildingProps) {
  const glow = isHighlighted ? 0.95 : 0.45;

  return (
    <group>
      {/* Innovation terrace plinth */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[12.8, 0.4, 8.2]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.12, 4.4]} receiveShadow>
        <boxGeometry args={[5.2, 0.24, 0.95]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
      </mesh>

      {/* Main cantilevered architectural core */}
      <mesh position={[0, 2.75, -1.25]} castShadow receiveShadow>
        <boxGeometry args={[12.0, 4.7, 5.1]} />
        <meshStandardMaterial color="#f5f3ec" roughness={0.72} />
      </mesh>

      {/* Upper offset studio box */}
      <mesh position={[1.4, 5.5, -0.3]} castShadow receiveShadow>
        <boxGeometry args={[8.4, 1.9, 6.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.55} />
      </mesh>
      <mesh position={[1.4, 5.5, 2.82]}>
        <planeGeometry args={[6.8, 1.1]} />
        <meshStandardMaterial
          color="#a7f3d0"
          emissive="#10b981"
          emissiveIntensity={isHighlighted ? 0.5 : 0.24}
          transparent
          opacity={0.62}
          roughness={0.15}
        />
      </mesh>

      {/* Visible collaborative interior studio */}
      <mesh position={[0, 0.44, 1.75]} receiveShadow>
        <boxGeometry args={[10.4, 0.08, 3.6]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.45} />
      </mesh>
      <mesh position={[0, 2.5, 1.32]}>
        <planeGeometry args={[10.2, 3.8]} />
        <meshStandardMaterial
          color="#d1fae5"
          emissive="#10b981"
          emissiveIntensity={isHighlighted ? 0.35 : 0.18}
          roughness={0.5}
        />
      </mesh>
      {/* Empty studio worktables visible inside */}
      {[-2.8, 2.8].map((x, idx) => (
        <mesh key={idx} position={[x, 0.92, 2.05]} castShadow>
          <boxGeometry args={[2.0, 0.12, 1.0]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.45} />
        </mesh>
      ))}

      {/* Faceted Glass Curtain Wall */}
      <mesh position={[-3.3, 2.55, 3.55]}>
        <planeGeometry args={[3.9, 3.9]} />
        <meshStandardMaterial
          color="#a7f3d0"
          emissive="#10b981"
          emissiveIntensity={isHighlighted ? 0.32 : 0.12}
          transparent
          opacity={0.42}
          roughness={0.12}
        />
      </mesh>
      <mesh position={[3.3, 2.55, 3.55]}>
        <planeGeometry args={[3.9, 3.9]} />
        <meshStandardMaterial
          color="#a7f3d0"
          emissive="#10b981"
          emissiveIntensity={isHighlighted ? 0.32 : 0.12}
          transparent
          opacity={0.42}
          roughness={0.12}
        />
      </mesh>

      {/* Geometric diagonal structural mullions */}
      {[-4.2, -1.8, 1.8, 4.2].map((x, idx) => (
        <mesh
          key={idx}
          position={[x, 2.55, 3.62]}
          rotation={[0, 0, idx % 2 === 0 ? 0.14 : -0.14]}
          castShadow
        >
          <boxGeometry args={[0.16, 4.2, 0.22]} />
          <meshStandardMaterial color="#0f766e" roughness={0.45} metalness={0.4} />
        </mesh>
      ))}

      {/* Glass entrance portal */}
      <mesh position={[0, 1.95, 3.58]}>
        <boxGeometry args={[2.3, 3.1, 0.14]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.45} />
      </mesh>
      <mesh position={[0, 1.9, 3.66]}>
        <planeGeometry args={[1.85, 2.65]} />
        <meshStandardMaterial color="#ecfdf5" transparent opacity={0.58} roughness={0.1} />
      </mesh>

      {/* Green-teal illuminated roof ring */}
      <mesh position={[0, 4.95, 0.2]} castShadow>
        <boxGeometry args={[12.5, 0.3, 7.8]} />
        <meshStandardMaterial color="#334155" roughness={0.55} />
      </mesh>
      <mesh position={[0, 4.82, 4.12]}>
        <boxGeometry args={[12.3, 0.1, 0.1]} />
        <meshStandardMaterial
          color="#34d399"
          emissive="#10b981"
          emissiveIntensity={glow * 1.3}
        />
      </mesh>

      {/* Geometric rooftop node sculpture (left terrace) */}
      <mesh position={[-4.2, 5.75, 1.5]} castShadow>
        <octahedronGeometry args={[0.62, 0]} />
        <meshStandardMaterial
          color="#10b981"
          emissive="#059669"
          emissiveIntensity={glow * 0.7}
          roughness={0.25}
          metalness={0.4}
        />
      </mesh>

      {/* Exterior Signboard */}
      <ArchitecturalSign
        text={config.signText}
        width={4.6}
        height={0.95}
        bgColor="#0f172a"
        accentColor="#10b981"
        position={[0, 4.2, 3.92]}
        emissiveIntensity={isHighlighted ? 0.6 : 0.3}
      />
    </group>
  );
}
