import type { ThreeEvent } from '@react-three/fiber';
import { useMemo, type ReactNode } from 'react';
import type { BuildingId } from '../../data/buildings';
import { getPlaqueTexture } from '../../utils/portfolioTextures';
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
 * Complete enclosed 4-wall architectural room with wainscoting, corner columns,
 * side daylight windows, coffered skylight ceiling, South exit doorway wall,
 * and finished floor inlay.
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
  const wallHeight = 6.2;

  const headerW = Math.min(7.2, width * 0.44 - 0.16);
  const headerH = 1.02;
  const exitPlaqueW = 2.45;
  const exitPlaqueH = 0.44;

  const headerPlaque = useMemo(
    () => getPlaqueTexture(roomTitle, roomSubtitle, layout.accentColor, 'dark', headerW, headerH),
    [roomTitle, roomSubtitle, layout.accentColor, headerW, headerH]
  );

  const exitPlaque = useMemo(
    () =>
      getPlaqueTexture(
        'EXIT TO DISTRICT',
        'Press E or step onto mat',
        '#14b8a6',
        'dark',
        exitPlaqueW,
        exitPlaqueH
      ),
    []
  );

  const handleFloorPointerClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (wasDragRef.current) return;
    onFloorClick(e.point.x, e.point.z);
  };

  const doorWidth = 3.2;
  const southWingW = (width - doorWidth) / 2;

  return (
    <group>
      {/* Finished Interior Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
        onClick={handleFloorPointerClick}
      >
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color={layout.floorColor} roughness={0.62} />
      </mesh>

      {/* Architectural Floor Inlay Border & Center Medallion */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]} receiveShadow>
        <ringGeometry args={[Math.min(width, depth) * 0.34, Math.min(width, depth) * 0.36, 48]} />
        <meshStandardMaterial color={layout.floorAccentColor} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.01, layout.minZ + 0.8]} receiveShadow>
        <boxGeometry args={[width - 1.6, 0.012, 0.18]} />
        <meshStandardMaterial color={layout.wainscotColor} roughness={0.75} />
      </mesh>

      {/* ==================== NORTH WALL (Back) ==================== */}
      <group position={[0, 0, layout.minZ]}>
        {/* Upper wall */}
        <mesh position={[0, wallHeight / 2, -0.2]} receiveShadow>
          <boxGeometry args={[width + 0.6, wallHeight, 0.4]} />
          <meshStandardMaterial color={layout.wallColor} roughness={0.76} />
        </mesh>
        {/* Lower wainscoting panel */}
        <mesh position={[0, 0.65, 0.02]} receiveShadow>
          <boxGeometry args={[width, 1.3, 0.08]} />
          <meshStandardMaterial color={layout.wainscotColor} roughness={0.7} />
        </mesh>
        {/* Baseboard */}
        <mesh position={[0, 0.1, 0.05]}>
          <boxGeometry args={[width, 0.2, 0.12]} />
          <meshStandardMaterial color="#334155" roughness={0.55} />
        </mesh>
        {/* Cove accent trim */}
        <mesh position={[0, wallHeight - 0.3, 0.04]}>
          <boxGeometry args={[width - 1.0, 0.08, 0.08]} />
          <meshStandardMaterial
            color={layout.accentColor}
            emissive={layout.accentColor}
            emissiveIntensity={0.65}
          />
        </mesh>
        {/* Architectural Header Banner on North Wall */}
        <mesh position={[0, 4.95, 0.04]}>
          <boxGeometry args={[Math.min(7.4, width * 0.44), 1.15, 0.08]} />
          <meshStandardMaterial color="#172030" roughness={0.45} />
        </mesh>
        <mesh position={[0, 4.95, 0.09]}>
          <planeGeometry args={[Math.min(7.2, width * 0.44 - 0.16), 1.02]} />
          <meshStandardMaterial map={headerPlaque} roughness={0.35} />
        </mesh>
      </group>

      {/* ==================== WEST & EAST SIDE WALLS WITH WINDOWS ==================== */}
      {[-1, 1].map((side) => {
        const wallX = side * (width / 2);
        const inwardRot = side === -1 ? Math.PI / 2 : -Math.PI / 2;
        return (
          <group key={side} position={[wallX, 0, 0]} rotation={[0, inwardRot, 0]}>
            <mesh position={[0, wallHeight / 2, -0.2]} receiveShadow>
              <boxGeometry args={[depth + 0.6, wallHeight, 0.4]} />
              <meshStandardMaterial color={layout.wallColor} roughness={0.76} />
            </mesh>
            <mesh position={[0, 0.65, 0.02]} receiveShadow>
              <boxGeometry args={[depth, 1.3, 0.08]} />
              <meshStandardMaterial color={layout.wainscotColor} roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.1, 0.05]}>
              <boxGeometry args={[depth, 0.2, 0.12]} />
              <meshStandardMaterial color="#334155" roughness={0.55} />
            </mesh>
            {/* Twin Tall Architectural Daylight Windows */}
            {[-depth * 0.24, depth * 0.24].map((wz, wIdx) => (
              <group key={wIdx} position={[wz, 3.35, 0.04]}>
                <mesh>
                  <boxGeometry args={[3.4, 2.7, 0.08]} />
                  <meshStandardMaterial color="#334155" roughness={0.45} metalness={0.4} />
                </mesh>
                <mesh position={[0, 0, 0.045]}>
                  <planeGeometry args={[3.15, 2.45]} />
                  <meshStandardMaterial
                    color="#e0f2fe"
                    emissive="#bae6fd"
                    emissiveIntensity={0.48}
                    roughness={0.15}
                  />
                </mesh>
                <mesh position={[0, 0, 0.05]}>
                  <boxGeometry args={[0.07, 2.5, 0.04]} />
                  <meshStandardMaterial color="#334155" />
                </mesh>
              </group>
            ))}
          </group>
        );
      })}

      {/* ==================== SOUTH WALL WITH REAL DOORWAY ==================== */}
      <group position={[0, 0, layout.maxZ]}>
        {/* Left & right south wall wings */}
        {[-1, 1].map((side) => (
          <group
            key={side}
            position={[side * (doorWidth / 2 + southWingW / 2), 0, 0]}
          >
            <mesh position={[0, wallHeight / 2, 0.2]} receiveShadow>
              <boxGeometry args={[southWingW + 0.3, wallHeight, 0.4]} />
              <meshStandardMaterial color={layout.wallColor} roughness={0.76} />
            </mesh>
            <mesh position={[0, 0.65, -0.02]}>
              <boxGeometry args={[southWingW, 1.3, 0.08]} />
              <meshStandardMaterial color={layout.wainscotColor} roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.1, -0.05]}>
              <boxGeometry args={[southWingW, 0.2, 0.12]} />
              <meshStandardMaterial color="#334155" roughness={0.55} />
            </mesh>
          </group>
        ))}

        {/* Wall lintel above doorway */}
        <mesh position={[0, 4.85, 0.2]} receiveShadow>
          <boxGeometry args={[doorWidth + 0.2, 2.7, 0.4]} />
          <meshStandardMaterial color={layout.wallColor} roughness={0.76} />
        </mesh>

        {/* Steel Doorway Frame & Frosted Glass Exit Doors */}
        <mesh position={[0, 3.45, 0.02]}>
          <boxGeometry args={[doorWidth + 0.18, 0.16, 0.22]} />
          <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
        </mesh>
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 0.76, 1.72, 0.06]}>
            <mesh>
              <boxGeometry args={[1.48, 3.35, 0.08]} />
              <meshStandardMaterial
                color="#bae6fd"
                emissive="#e0f2fe"
                emissiveIntensity={0.35}
                transparent
                opacity={0.58}
                roughness={0.12}
              />
            </mesh>
            <mesh position={[-side * 0.56, -0.08, -0.06]}>
              <boxGeometry args={[0.05, 0.45, 0.05]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        ))}

        {/* Exit Sign Mounted Above Doorway */}
        <mesh position={[0, 3.92, -0.04]}>
          <boxGeometry args={[2.55, 0.52, 0.08]} />
          <meshStandardMaterial color="#0f172a" roughness={0.45} />
        </mesh>
        <mesh position={[0, 3.92, -0.09]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[2.45, 0.44]} />
          <meshStandardMaterial map={exitPlaque} roughness={0.35} />
        </mesh>
      </group>

      {/* ==================== CORNER ARCHITECTURAL COLUMNS ==================== */}
      {[
        [layout.minX + 0.24, layout.minZ + 0.24],
        [layout.maxX - 0.24, layout.minZ + 0.24],
        [layout.minX + 0.24, layout.maxZ - 0.24],
        [layout.maxX - 0.24, layout.maxZ - 0.24],
      ].map(([cx, cz], idx) => (
        <mesh key={idx} position={[cx, wallHeight / 2, cz]} castShadow receiveShadow>
          <boxGeometry args={[0.52, wallHeight, 0.52]} />
          <meshStandardMaterial color={layout.wainscotColor} roughness={0.68} />
        </mesh>
      ))}

      {/* ==================== COFFERED CEILING & SKYLIGHT BEAMS ==================== */}
      <group position={[0, wallHeight, 0]}>
        {/* Main ceiling deck */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.12, 0]}>
          <planeGeometry args={[width + 0.8, depth + 0.8]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.8} />
        </mesh>
        {/* Transverse architectural ceiling beams */}
        {[-depth * 0.3, 0, depth * 0.3].map((bz, idx) => (
          <mesh key={idx} position={[0, -0.14, bz]}>
            <boxGeometry args={[width, 0.28, 0.36]} />
            <meshStandardMaterial color="#334155" roughness={0.6} />
          </mesh>
        ))}
        {/* Longitudinal ceiling beams */}
        {[-width * 0.28, width * 0.28].map((bx, idx) => (
          <mesh key={idx} position={[bx, -0.14, 0]}>
            <boxGeometry args={[0.32, 0.28, depth]} />
            <meshStandardMaterial color="#334155" roughness={0.6} />
          </mesh>
        ))}
        {/* Soft recessed ceiling skylight panels */}
        {[-depth * 0.15, depth * 0.15].map((lz, idx) => (
          <mesh key={idx} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.04, lz]}>
            <planeGeometry args={[width * 0.46, depth * 0.18]} />
            <meshStandardMaterial
              color="#fffbeb"
              emissive="#fef3c7"
              emissiveIntensity={0.55}
              roughness={0.3}
            />
          </mesh>
        ))}
      </group>

      {/* Interactive Exit Doorway Mat */}
      <InteractiveObject
        position={[layout.exitPos[0], 0, layout.exitPos[1]]}
        isActive={nearestTargetId === `exit-${buildingId}`}
        accentColor="#14b8a6"
        ringRadius={1.25}
        onInteract={onExit}
        wasDragRef={wasDragRef}
      >
        <mesh position={[0, 0.025, 0]} receiveShadow>
          <boxGeometry args={[2.7, 0.035, 1.15]} />
          <meshStandardMaterial color="#1e293b" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.046, 0]}>
          <boxGeometry args={[2.4, 0.015, 0.14]} />
          <meshStandardMaterial color="#2dd4bf" emissive="#14b8a6" emissiveIntensity={0.85} />
        </mesh>
      </InteractiveObject>

      {children}
    </group>
  );
}
