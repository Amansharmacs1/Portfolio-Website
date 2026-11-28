import { SKILL_CATEGORIES } from '../../data/skills';
import { InteractiveObject } from '../interactions/InteractiveObject';
import type { InteractiveTarget } from '../interactions/InteractionRegistry';
import {
  ExhibitionDeskStation,
  IndoorPlant,
  WallScreenPanel,
} from './ExhibitionPanels';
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
      roomTitle="TECH STORE"
      roomSubtitle="TECHNICAL ARSENAL & ENGINEERING STACK"
      nearestTargetId={nearestTargetId}
      wasDragRef={wasDragRef}
      onFloorClick={onFloorClick}
      onExit={onExit}
    >
      {/* Clean showroom floor zone */}
      <mesh position={[0, 0.015, -1.6]} receiveShadow>
        <boxGeometry args={[15.6, 0.02, 9.6]} />
        <meshStandardMaterial color="#e0ebfa" roughness={0.68} />
      </mesh>

      {/* North Wall Typographic Skill Zone Panels */}
      <WallScreenPanel
        title="Programming Languages"
        subtitle="Java · JavaScript · TypeScript · C · C++"
        accentColor="#3b82f6"
        position={[-5.6, 2.65, -8.38]}
        width={3.6}
        height={1.75}
      />
      <WallScreenPanel
        title="Full-Stack & Cloud"
        subtitle="React · Node.js · MongoDB · Docker · AWS"
        accentColor="#0d9488"
        position={[0, 2.65, -8.38]}
        width={3.8}
        height={1.75}
      />
      <WallScreenPanel
        title="Core CS Fundamentals"
        subtitle="DSA · OOP · DBMS · OS · Networks · Design"
        accentColor="#475569"
        position={[5.6, 2.65, -8.38]}
        width={3.6}
        height={1.75}
      />

      {/* 6 Grounded Technology Workstation Desks */}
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
            ringRadius={1.5}
            onInteract={() => onInteractTarget(target)}
            wasDragRef={wasDragRef}
          >
            <ExhibitionDeskStation
              title={cat.title}
              subtitle={cat.skills.slice(0, 3).map((s) => s.name).join(' · ')}
              accentColor={cat.accentColor}
              isHighlighted={isActive}
              deskWidth={2.2}
            />
          </InteractiveObject>
        );
      })}

      <IndoorPlant position={[-9.2, 0, -7.2]} />
      <IndoorPlant position={[9.2, 0, -7.2]} />
      {!isMobile && (
        <>
          <IndoorPlant position={[-9.2, 0, 7.2]} />
          <IndoorPlant position={[9.2, 0, 7.2]} />
        </>
      )}
    </InteriorRoomShell>
  );
}
