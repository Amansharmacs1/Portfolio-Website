import type { ThreeEvent } from '@react-three/fiber';
import type { ReactNode } from 'react';
import type { BuildingId } from '../../data/buildings';
import { ArchitecturalSign } from '../../components/buildings/ArchitecturalSign';
import { InteractiveObject } from '../interactions/InteractiveObject';
import { INTERIOR_LAYOUTS } from './interiorLayouts';

interface InteriorRoomShellProps {
  buildingId: BuildingId;
  roomTitle: string;
  roomSubtitle: string;
  nearestTargetId: string | null;
  wasDragRef: React.MutableRefObject<boolean>;
  onFloorClick: (x: number, z: number) => void;
  onExit: () => void;
  children: ReactNode;
}

/**
 * Shared architectural shell for enterable building interiors:
 * walkable floor, perimeter cutaway walls (open south side so camera never clips),
 * header signage, and glowing exit doorway mat.
 */
export function InteriorRoomShell({
  buildingId,
  roomTitle,
  roomSubtitle,
  nearestTargetId,
  wasDragRef,
  onFloorClick,
  onExit,
  children,
}: InteriorRoomShellProps) {
  const layout = INTERIOR_LAYOUTS[buildingId];
  const width = layout.maxX - layout.minX;
  const depth = layout.maxZ - layout.minZ;
  const wallHeight = 5.4;

  const handleFloorPointerClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (wasDragRef.current) return;
    onFloorClick(e.point.x, e.point.z);
  };

  return (
    <group>
      {/* Subtle studio outer backdrop pad */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]}>
        <planeGeometry args={[90, 90]} />
        <meshStandardMaterial color="#d8e1ec" roughness={0.95} />
      </mesh>

      {/* Main Walkable Interior Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
        onClick={handleFloorPointerClick}
      >
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color={layout.floorColor} roughness={0.68} />
      </mesh>

      {/* Outer Floor Frame & Baseboard Trim */}
      <mesh position={[0, 0.015, 0]} receiveShadow>
        <boxGeometry args={[width + 0.8, 0.03, depth + 0.8]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.75} />
      </mesh>

      {/* Back North Wall */}
      <mesh position={[0, wallHeight / 2, layout.minZ - 0.25]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.6, wallHeight, 0.45]} />
        <meshStandardMaterial color={layout.wallColor} roughness={0.78} />
      </mesh>
      {/* Back Wall Cove Accent Strip */}
      <mesh position={[0, wallHeight - 0.35, layout.minZ + 0.02]}>
        <boxGeometry args={[width - 1.2, 0.1, 0.08]} />
        <meshStandardMaterial
          color={layout.accentColor}
          emissive={layout.accentColor}
          emissiveIntensity={0.65}
        />
      </mesh>

      {/* Left West Wall */}
      <mesh position={[layout.minX - 0.25, wallHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.45, wallHeight, depth + 0.6]} />
        <meshStandardMaterial color={layout.wallColor} roughness={0.78} />
      </mesh>
      {/* Right East Wall */}
      <mesh position={[layout.maxX + 0.25, wallHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.45, wallHeight, depth + 0.6]} />
        <meshStandardMaterial color={layout.wallColor} roughness={0.78} />
      </mesh>

      {/* Low South Threshold Curb (keeps camera unobstructed!) */}
      <mesh position={[-width * 0.28, 0.22, layout.maxZ + 0.15]} receiveShadow>
        <boxGeometry args={[width * 0.44, 0.44, 0.3]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.75} />
      </mesh>
      <mesh position={[width * 0.28, 0.22, layout.maxZ + 0.15]} receiveShadow>
        <boxGeometry args={[width * 0.44, 0.44, 0.3]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.75} />
      </mesh>

      {/* Room Title Header Sign on North Wall */}
      <ArchitecturalSign
        text={roomTitle}
        subtitle={roomSubtitle}
        width={Math.min(7.8, width * 0.46)}
        height={1.15}
        bgColor="#172030"
        accentColor={layout.accentColor}
        position={[0, 4.15, layout.minZ + 0.08]}
        emissiveIntensity={0.35}
      />

      {/* Interactive South Exit Portal Mat */}
      <InteractiveObject
        position={[layout.exitPos[0], 0, layout.exitPos[1]]}
        isActive={nearestTargetId === `exit-${buildingId}`}
        accentColor="#14b8a6"
        ringRadius={1.35}
        onInteract={onExit}
        wasDragRef={wasDragRef}
      >
        <mesh position={[0, 0.025, 0]} receiveShadow>
          <boxGeometry args={[2.8, 0.04, 1.35]} />
          <meshStandardMaterial color="#172030" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[2.45, 0.02, 0.14]} />
          <meshStandardMaterial color="#2dd4bf" emissive="#14b8a6" emissiveIntensity={0.85} />
        </mesh>
        <ArchitecturalSign
          text="EXIT TO DISTRICT"
          width={2.5}
          height={0.55}
          bgColor="#0f172a"
          accentColor="#14b8a6"
          position={[0, 0.52, 0.55]}
          rotation={[-0.45, 0, 0]}
          emissiveIntensity={0.38}
        />
      </InteractiveObject>

      {children}
    </group>
  );
}
