import { ArchitecturalSign } from '../../components/buildings/ArchitecturalSign';
import { EDUCATION } from '../../data/experience';
import { InteractiveObject } from '../interactions/InteractiveObject';
import type { InteractiveTarget } from '../interactions/InteractionRegistry';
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
      roomSubtitle="EDUCATION, ABOUT ME & JOURNEY"
      nearestTargetId={nearestTargetId}
      wasDragRef={wasDragRef}
      onFloorClick={onFloorClick}
      onExit={onExit}
    >
      {/* University courtyard inner stone rug */}
      <mesh position={[0, 0.015, -0.5]} receiveShadow>
        <boxGeometry args={[12.8, 0.02, 7.6]} />
        <meshStandardMaterial color="#ccfbf1" roughness={0.78} />
      </mesh>

      {/* About Me Station */}
      <InteractiveObject
        position={[-4.8, 0, -3.0]}
        isActive={nearestTargetId === aboutKiosk.id}
        accentColor="#0d9488"
        ringRadius={1.45}
        onInteract={() => onInteractTarget(aboutKiosk)}
        wasDragRef={wasDragRef}
      >
        <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.65, 1.04, 0.9]} />
          <meshStandardMaterial color="#f5f1e6" roughness={0.7} />
        </mesh>
        <ArchitecturalSign
          text="ABOUT AMAN"
          subtitle="FULL-STACK DEVELOPER"
          width={2.05}
          height={0.56}
          bgColor="#134e4a"
          accentColor="#2dd4bf"
          position={[0, 1.5, 0.08]}
          emissiveIntensity={nearestTargetId === aboutKiosk.id ? 0.65 : 0.32}
        />
      </InteractiveObject>

      {/* Education & CGPA Wall */}
      <InteractiveObject
        position={[0, 0, -3.6]}
        isActive={nearestTargetId === eduWall.id}
        accentColor="#0f766e"
        ringRadius={1.55}
        onInteract={() => onInteractTarget(eduWall)}
        wasDragRef={wasDragRef}
      >
        <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.8, 2.3, 0.45]} />
          <meshStandardMaterial color="#1e293b" roughness={0.55} />
        </mesh>
        <ArchitecturalSign
          text="CHITKARA UNIVERSITY"
          subtitle={`B.E. CSE · CGPA ${EDUCATION.cgpa}`}
          width={2.6}
          height={0.72}
          bgColor="#0f172a"
          accentColor="#14b8a6"
          position={[0, 1.45, 0.25]}
          emissiveIntensity={nearestTargetId === eduWall.id ? 0.65 : 0.34}
        />
      </InteractiveObject>

      {/* Leadership & Timeline Board */}
      <InteractiveObject
        position={[4.8, 0, -3.0]}
        isActive={nearestTargetId === leadBoard.id}
        accentColor="#14b8a6"
        ringRadius={1.45}
        onInteract={() => onInteractTarget(leadBoard)}
        wasDragRef={wasDragRef}
      >
        <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.65, 1.04, 0.9]} />
          <meshStandardMaterial color="#f5f1e6" roughness={0.7} />
        </mesh>
        <ArchitecturalSign
          text="JOURNEY & TIMELINE"
          subtitle="ISTE · UNSTOP AMBASSADOR"
          width={2.15}
          height={0.56}
          bgColor="#134e4a"
          accentColor="#2dd4bf"
          position={[0, 1.5, 0.08]}
          emissiveIntensity={nearestTargetId === leadBoard.id ? 0.65 : 0.32}
        />
      </InteractiveObject>
    </InteriorRoomShell>
  );
}
