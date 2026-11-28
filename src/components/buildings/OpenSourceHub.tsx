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

export function OpenSourceHub({ config, isHighlighted }: SubBuildingProps) {
  const glow = isHighlighted ? 0.98 : 0.48;

  return (
    <group>
      {/* Innovation terrace plinth & steps */}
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

      {/* Upper offset dark-slate studio box + panoramic window */}
      <mesh position={[1.4, 5.5, -0.3]} castShadow receiveShadow>
        <boxGeometry args={[8.4, 1.9, 6.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.52} metalness={0.2} />
      </mesh>
      <WindowBay
        width={6.8}
        height={1.12}
        position={[1.4, 5.5, 2.82]}
        tintColor="#a7f3d0"
        emissiveColor="#10b981"
        emissiveIntensity={isHighlighted ? 0.5 : 0.24}
        mullions={3}
        frameColor="#0f766e"
      />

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
          emissiveIntensity={isHighlighted ? 0.36 : 0.18}
          roughness={0.5}
        />
      </mesh>

      {/* Collaborative studio worktables + dual miniature monitors inside */}
      {[-2.9, 2.9].map((x, idx) => (
        <group key={idx} position={[x, 0.48, 2.05]}>
          <mesh position={[0, 0.44, 0]} castShadow>
            <boxGeometry args={[2.1, 0.1, 1.05]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.45} />
          </mesh>
          <mesh position={[-0.5, 0.18, 0]}>
            <boxGeometry args={[0.1, 0.4, 0.85]} />
            <meshStandardMaterial color="#334155" roughness={0.5} />
          </mesh>
          <mesh position={[0.5, 0.18, 0]}>
            <boxGeometry args={[0.1, 0.4, 0.85]} />
            <meshStandardMaterial color="#334155" roughness={0.5} />
          </mesh>
          {/* Collaborative monitor pair */}
          {[-0.48, 0.48].map((mx, j) => (
            <mesh key={j} position={[mx, 0.72, 0]}>
              <boxGeometry args={[0.52, 0.34, 0.06]} />
              <meshStandardMaterial
                color="#34d399"
                emissive="#10b981"
                emissiveIntensity={glow * 0.75}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Framed Faceted Glass Curtain Walls */}
      <WindowBay
        width={3.9}
        height={3.8}
        position={[-3.3, 2.5, 3.55]}
        tintColor="#a7f3d0"
        emissiveColor="#10b981"
        emissiveIntensity={isHighlighted ? 0.34 : 0.14}
        mullions={1}
        frameColor="#0f766e"
      />
      <WindowBay
        width={3.9}
        height={3.8}
        position={[3.3, 2.5, 3.55]}
        tintColor="#a7f3d0"
        emissiveColor="#10b981"
        emissiveIntensity={isHighlighted ? 0.34 : 0.14}
        mullions={1}
        frameColor="#0f766e"
      />

      {/* Geometric diagonal structural mullions */}
      {[-4.2, -1.8, 1.8, 4.2].map((x, idx) => (
        <mesh
          key={idx}
          position={[x, 2.55, 3.65]}
          rotation={[0, 0, idx % 2 === 0 ? 0.14 : -0.14]}
          castShadow
        >
          <boxGeometry args={[0.16, 4.2, 0.22]} />
          <meshStandardMaterial color="#0f766e" roughness={0.42} metalness={0.45} />
        </mesh>
      ))}

      {/* Glass entrance portal + planters */}
      <EntrancePortal
        position={[0, 0.4, 3.58]}
        width={2.35}
        height={3.1}
        accentColor="#10b981"
        isHighlighted={isHighlighted}
      />
      <EntrancePlanter position={[-3.3, 0.4, 4.15]} flowerColor="#34d399" scale={0.85} />
      <EntrancePlanter position={[3.3, 0.4, 4.15]} flowerColor="#34d399" scale={0.85} />

      {/* Green-teal illuminated roof ring */}
      <mesh position={[0, 4.95, 0.2]} castShadow>
        <boxGeometry args={[12.5, 0.3, 7.8]} />
        <meshStandardMaterial color="#334155" roughness={0.55} />
      </mesh>
      <mesh position={[0, 4.82, 4.12]}>
        <boxGeometry args={[12.3, 0.1, 0.1]} />
        <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={glow * 1.3} />
      </mesh>

      {/* Rooftop green garden planters + node sculpture + utility */}
      <EntrancePlanter position={[-4.8, 5.1, -1.2]} flowerColor="#34d399" scale={0.9} />
      <RooftopUtility position={[3.2, 6.45, -1.6]} accentColor="#10b981" />
      <mesh position={[-4.2, 5.8, 1.5]} castShadow>
        <octahedronGeometry args={[0.65, 0]} />
        <meshStandardMaterial
          color="#10b981"
          emissive="#059669"
          emissiveIntensity={glow * 0.78}
          roughness={0.22}
          metalness={0.45}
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
        emissiveIntensity={isHighlighted ? 0.65 : 0.32}
      />
    </group>
  );
}
