import { EDUCATION } from '../../data/experience';
import { PERSONAL_PROFILE } from '../../data/socialLinks';
import { InteractiveObject } from '../interactions/InteractiveObject';
import type { InteractiveTarget } from '../interactions/InteractionRegistry';
import {
  ExhibitionDeskStation,
  ExhibitionKiosk,
  IndoorPlant,
  WallScreenPanel,
} from './ExhibitionPanels';
import { InteriorRoomShell } from './InteriorRoomShell';
import { getInteriorInteractiveTargets } from './interiorLayouts';

interface InteriorProps {
  nearestTargetId: string | null;
  wasDragRef: React.MutableRefObject<boolean>;
  isMobile: boolean;
  onFloorClick: (x: number, z: number) => void;
  onInteractTarget: (target: InteractiveTarget) => void;
  onExit: () => void;
}

export function CampusCornerInterior({
  nearestTargetId,
  wasDragRef,
  isMobile,
  onFloorClick,
  onInteractTarget,
  onExit,
}: InteriorProps) {
  const targets = getInteriorInteractiveTargets('campus-corner');
  const aboutKiosk = targets.find((t) => t.id === 'campus-about-kiosk')!;
  const eduWall = targets.find((t) => t.id === 'campus-education-wall')!;
  const leadBoard = targets.find((t) => t.id === 'campus-leadership-board')!;

  return (
    <InteriorRoomShell
      buildingId="campus-corner"
      roomTitle="CAMPUS CORNER"
      roomSubtitle="ABOUT AMAN · CHITKARA UNIVERSITY · LEADERSHIP"
      nearestTargetId={nearestTargetId}
      wasDragRef={wasDragRef}
      onFloorClick={onFloorClick}
      onExit={onExit}
    >
      {/* University hall floor rug */}
      <mesh position={[0, 0.015, -0.6]} receiveShadow>
        <boxGeometry args={[13.2, 0.02, 8.6]} />
        <meshStandardMaterial color="#d5ece7" roughness={0.78} />
      </mesh>

      {/* North Wall Real Portrait & Campus Leadership Photos */}
      <WallScreenPanel
        title="Aman Sharma"
        subtitle="B.E. CSE · Chitkara University HP"
        imagePath={PERSONAL_PROFILE.profileImageUrl}
        accentColor="#0d9488"
        position={[-4.8, 2.65, -7.88]}
        width={1.75}
        height={2.35}
      />
      <WallScreenPanel
        title="Chitkara University"
        subtitle={`B.E. Computer Science · CGPA ${EDUCATION.cgpa}`}
        imagePath="/portfolio/iste1.jpeg"
        accentColor="#0f766e"
        position={[0, 2.65, -7.88]}
        width={3.2}
        height={1.95}
      />
      <WallScreenPanel
        title="Unstop Campus Ambassador"
        subtitle="Jan 2026 – June 2026"
        imagePath="/portfolio/unstop1.jpeg"
        accentColor="#14b8a6"
        position={[4.8, 2.65, -7.88]}
        width={2.35}
        height={2.15}
      />

      {/* About Me Station */}
      <InteractiveObject
        position={[-5.0, 0, -3.4]}
        isActive={nearestTargetId === aboutKiosk.id}
        accentColor="#0d9488"
        ringRadius={1.45}
        onInteract={() => onInteractTarget(aboutKiosk)}
        wasDragRef={wasDragRef}
      >
        <ExhibitionDeskStation
          title="About Me"
          subtitle="Full-Stack & Systems Focus"
          imagePath={PERSONAL_PROFILE.profileImageUrl}
          accentColor="#0d9488"
          isHighlighted={nearestTargetId === aboutKiosk.id}
        />
      </InteractiveObject>

      {/* Education Kiosk */}
      <InteractiveObject
        position={[0, 0, -4.0]}
        isActive={nearestTargetId === eduWall.id}
        accentColor="#0f766e"
        ringRadius={1.5}
        onInteract={() => onInteractTarget(eduWall)}
        wasDragRef={wasDragRef}
      >
        <ExhibitionKiosk
          title="Chitkara University"
          subtitle={`CGPA ${EDUCATION.cgpa} · B.E. CSE`}
          accentColor="#0f766e"
          isHighlighted={nearestTargetId === eduWall.id}
        />
      </InteractiveObject>

      {/* Leadership Timeline Station */}
      <InteractiveObject
        position={[5.0, 0, -3.4]}
        isActive={nearestTargetId === leadBoard.id}
        accentColor="#14b8a6"
        ringRadius={1.45}
        onInteract={() => onInteractTarget(leadBoard)}
        wasDragRef={wasDragRef}
      >
        <ExhibitionDeskStation
          title="ISTE & Unstop"
          subtitle="President · Joint Sec · Ambassador"
          imagePath="/portfolio/iste1.jpeg"
          accentColor="#14b8a6"
          isHighlighted={nearestTargetId === leadBoard.id}
        />
      </InteractiveObject>

      <IndoorPlant position={[-8.0, 0, -6.6]} />
      <IndoorPlant position={[8.0, 0, -6.6]} />
      {!isMobile && (
        <>
          <IndoorPlant position={[-8.0, 0, 6.6]} />
          <IndoorPlant position={[8.0, 0, 6.6]} />
        </>
      )}
    </InteriorRoomShell>
  );
}
