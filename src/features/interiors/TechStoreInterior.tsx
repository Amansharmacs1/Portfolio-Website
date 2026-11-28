import { ArchitecturalSign } from '../../components/buildings/ArchitecturalSign';
import { SKILL_CATEGORIES } from '../../data/skills';
import { InteractiveObject } from '../interactions/InteractiveObject';
import type { InteractiveTarget } from '../interactions/InteractionRegistry';
import { InteriorRoomShell } from './InteriorRoomShell';
import { getInteriorInteractiveTargets, TECH_STATION_COORDS } from './interiorLayouts';

interface InteriorProps {
  nearestTargetId: string | null;
  wasDragRef: React.MutableRefObject<boolean>;
  isMobile: boolean;
  onFloorClick: (x: number, z: number) => void;
  onInteractTarget: (target: InteractiveTarget) => void;
  onExit: () => void;
}

export function TechStoreInterior({
  nearestTargetId,
  wasDragRef,
  isMobile,
  onFloorClick,
  onInteractTarget,
  onExit,
}: InteriorProps) {
  const targets = getInteriorInteractiveTargets('tech-store');

  return (
    <InteriorRoomShell
      buildingId="tech-store"
      roomTitle="TECH STORE LAB"
      roomSubtitle="INTERACTIVE TECHNOLOGY & SKILLS STATIONS"
      nearestTargetId={nearestTargetId}
      wasDragRef={wasDragRef}
      onFloorClick={onFloorClick}
      onExit={onExit}
    >
      {/* Sleek laboratory floor grid inlay */}
      <mesh position={[0, 0.015, -0.5]} receiveShadow>
        <boxGeometry args={[14.5, 0.02, 8.6]} />
        <meshStandardMaterial color="#dbeafe" roughness={0.65} />
      </mesh>

      {/* 7 Physical Skill Category Stations */}
      {SKILL_CATEGORIES.map((cat, idx) => {
        const [sx, sz] = TECH_STATION_COORDS[idx] ?? [0, 0];
        const target = targets.find((t) => t.payloadId === cat.id)!;
        const isActive = nearestTargetId === target.id;

        return (
          <InteractiveObject
            key={cat.id}
            position={[sx, 0, sz]}
            isActive={isActive}
            accentColor={cat.accentColor}
            ringRadius={1.45}
            onInteract={() => onInteractTarget(target)}
            wasDragRef={wasDragRef}
          >
            {/* Tech Workstation Pedestal */}
            <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.5, 0.96, 0.92]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.45} />
            </mesh>
            <mesh position={[0, 0.98, 0]}>
              <boxGeometry args={[1.38, 0.07, 0.8]} />
              <meshStandardMaterial
                color={cat.accentColor}
                emissive={cat.accentColor}
                emissiveIntensity={isActive ? 1.1 : 0.45}
              />
            </mesh>
            {/* Floating geometric node */}
            {!isMobile && (
              <mesh position={[0, 2.35, 0]} rotation={[0.4, 0.5, 0]}>
                <octahedronGeometry args={[0.24, 0]} />
                <meshStandardMaterial
                  color={cat.accentColor}
                  emissive={cat.accentColor}
                  emissiveIntensity={0.65}
                  metalness={0.4}
                  roughness={0.2}
                />
              </mesh>
            )}
            <ArchitecturalSign
              text={cat.title.toUpperCase()}
              subtitle={`${cat.skills.length} TECHNOLOGIES`}
              width={2.15}
              height={0.56}
              bgColor="#0f172a"
              accentColor={cat.accentColor}
              position={[0, 1.55, 0.05]}
              emissiveIntensity={isActive ? 0.65 : 0.3}
            />
          </InteractiveObject>
        );
      })}
    </InteriorRoomShell>
  );
}
