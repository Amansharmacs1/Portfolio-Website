import { ACHIEVEMENTS, CERTIFICATIONS } from '../../data/achievements';
import { InteractiveObject } from '../interactions/InteractiveObject';
import type { InteractiveTarget } from '../interactions/InteractionRegistry';
import {
  ExhibitionKiosk,
  GlassTrophyCase,
  IndoorPlant,
  WallScreenPanel,
} from './ExhibitionPanels';
import { InteriorRoomShell } from './InteriorRoomShell';
import { getInteriorInteractiveTargets, HALL_TROPHY_COORDS } from './interiorLayouts';

interface InteriorProps {
  nearestTargetId: string | null;
  wasDragRef: React.MutableRefObject<boolean>;
  isMobile: boolean;
  onFloorClick: (x: number, z: number) => void;
  onInteractTarget: (target: InteractiveTarget) => void;
  onExit: () => void;
}

export function HallOfFameInterior({
  nearestTargetId,
  wasDragRef,
  isMobile,
  onFloorClick,
  onInteractTarget,
  onExit,
}: InteriorProps) {
  const targets = getInteriorInteractiveTargets('hall-of-fame');
  const certTarget = targets.find((t) => t.id === 'hall-certificates')!;
  const leadTarget = targets.find((t) => t.id === 'hall-leadership')!;

  return (
    <InteriorRoomShell
      buildingId="hall-of-fame"
      roomTitle="HALL OF FAME"
      roomSubtitle="CAREER MILESTONES, CERTIFICATIONS & LEADERSHIP"
      nearestTargetId={nearestTargetId}
      wasDragRef={wasDragRef}
      onFloorClick={onFloorClick}
      onExit={onExit}
    >
      {/* Warm museum gallery runner */}
      <mesh position={[0, 0.015, 0.2]} receiveShadow>
        <boxGeometry args={[3.0, 0.02, 12.5]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.82} />
      </mesh>

      {/* North Wall Real Milestone & Leadership Photo Frames */}
      <WallScreenPanel
        title="National Hackathon Top-10"
        subtitle="WA-CRM Intelligence · Team Nexus Flow"
        imagePath="/portfolio/wacrm.jpg"
        accentColor="#f59e0b"
        position={[-4.6, 2.65, -8.38]}
        width={3.2}
        height={1.85}
      />
      <WallScreenPanel
        title="ISTE Student Chapter"
        subtitle="Core Member → Joint Secretary → President"
        imagePath="/portfolio/iste1.jpeg"
        accentColor="#d97706"
        position={[0, 2.65, -8.38]}
        width={3.2}
        height={1.85}
      />
      <WallScreenPanel
        title="Unstop Campus Ambassador"
        subtitle="Jan 2026 – June 2026 · Community Growth"
        imagePath="/portfolio/unstop1.jpeg"
        accentColor="#0d9488"
        position={[4.6, 2.65, -8.38]}
        width={3.2}
        height={1.85}
      />

      {/* 4 Glass Trophy Display Cases */}
      {ACHIEVEMENTS.map((ach, idx) => {
        const [hx, hz] = HALL_TROPHY_COORDS[idx] ?? [0, 0];
        const target = targets.find((t) => t.payloadId === ach.id)!;
        const isActive = nearestTargetId === target.id;

        return (
          <InteractiveObject
            key={ach.id}
            position={[hx, 0, hz]}
            isActive={isActive}
            accentColor="#f59e0b"
            ringRadius={1.35}
            onInteract={() => onInteractTarget(target)}
            wasDragRef={wasDragRef}
          >
            <GlassTrophyCase
              title={ach.title}
              subtitle={ach.issuerOrEvent}
              accentColor="#f59e0b"
              isHighlighted={isActive}
            />
          </InteractiveObject>
        );
      })}

      {/* Certifications Kiosk */}
      <InteractiveObject
        position={[-5.4, 0, 0.8]}
        isActive={nearestTargetId === certTarget.id}
        accentColor="#d97706"
        ringRadius={1.45}
        onInteract={() => onInteractTarget(certTarget)}
        wasDragRef={wasDragRef}
      >
        <ExhibitionKiosk
          title={`Certifications (${CERTIFICATIONS.length})`}
          subtitle="MERN · AI · Infosys · MongoDB · Prompts"
          accentColor="#d97706"
          isHighlighted={nearestTargetId === certTarget.id}
        />
      </InteractiveObject>

      {/* Leadership Kiosk */}
      <InteractiveObject
        position={[5.4, 0, 0.8]}
        isActive={nearestTargetId === leadTarget.id}
        accentColor="#0d9488"
        ringRadius={1.45}
        onInteract={() => onInteractTarget(leadTarget)}
        wasDragRef={wasDragRef}
      >
        <ExhibitionKiosk
          title="ISTE & Unstop Leadership"
          subtitle="Chitkara University Student Chapter"
          imagePath="/portfolio/iste1.jpeg"
          accentColor="#0d9488"
          isHighlighted={nearestTargetId === leadTarget.id}
        />
      </InteractiveObject>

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
