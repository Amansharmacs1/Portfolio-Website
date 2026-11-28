import { ArchitecturalSign } from '../../components/buildings/ArchitecturalSign';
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

export function ResearchLibraryInterior({
  nearestTargetId,
  wasDragRef,
  onFloorClick,
  onInteractTarget,
  onExit,
}: InteriorProps) {
  const targets = getInteriorInteractiveTargets('research-library');
  const mainWall = targets.find((t) => t.id === 'research-edulife-wall')!;
  const westTable = targets.find((t) => t.id === 'research-reading-west')!;
  const eastTable = targets.find((t) => t.id === 'research-reading-east')!;

  return (
    <InteriorRoomShell
      buildingId="research-library"
      roomTitle="RESEARCH LIBRARY"
      roomSubtitle="EDULIFE APPLIED AI & VOICE RESEARCH"
      nearestTargetId={nearestTargetId}
      wasDragRef={wasDragRef}
      onFloorClick={onFloorClick}
      onExit={onExit}
    >
      {/* Warm wood reading rug */}
      <mesh position={[0, 0.015, -0.4]} receiveShadow>
        <boxGeometry args={[12.4, 0.02, 7.6]} />
        <meshStandardMaterial color="#fed7aa" roughness={0.82} />
      </mesh>

      {/* Perimeter Bookshelf Units along Left & Right walls */}
      {[-8.5, 8.5].map((bx, side) =>
        [-3.2, 0.2].map((bz, idx) => (
          <mesh key={`${side}-${idx}`} position={[bx, 1.5, bz]} castShadow receiveShadow>
            <boxGeometry args={[0.7, 3.0, 2.4]} />
            <meshStandardMaterial color="#78350f" roughness={0.8} />
          </mesh>
        ))
      )}

      {/* Primary EDULIFE Exhibition Wall */}
      <InteractiveObject
        position={[0, 0, -3.8]}
        isActive={nearestTargetId === mainWall.id}
        accentColor="#ea580c"
        ringRadius={1.65}
        onInteract={() => onInteractTarget(mainWall)}
        wasDragRef={wasDragRef}
      >
        <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.2, 2.3, 0.45]} />
          <meshStandardMaterial color="#292524" roughness={0.6} />
        </mesh>
        <ArchitecturalSign
          text="EDULIFE RESEARCH"
          subtitle="AI VOICE & PRODUCTIVITY ASSISTANT"
          width={2.9}
          height={0.78}
          bgColor="#292524"
          accentColor="#ea580c"
          position={[0, 1.45, 0.25]}
          emissiveIntensity={nearestTargetId === mainWall.id ? 0.65 : 0.32}
        />
      </InteractiveObject>

      {/* West & East Study Tables with Warm Desk Lamps */}
      {[
        { pos: [-4.8, 0, -1.6] as [number, number, number], target: westTable, label: 'NLP & SPEECH' },
        { pos: [4.8, 0, -1.6] as [number, number, number], target: eastTable, label: 'DOCS & REPO' },
      ].map(({ pos, target, label }) => {
        const isActive = nearestTargetId === target.id;
        return (
          <InteractiveObject
            key={target.id}
            position={pos}
            isActive={isActive}
            accentColor={target.accentColor}
            ringRadius={1.4}
            onInteract={() => onInteractTarget(target)}
            wasDragRef={wasDragRef}
          >
            <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.8, 0.9, 1.1]} />
              <meshStandardMaterial color="#925e3c" roughness={0.72} />
            </mesh>
            {/* Warm reading lamp */}
            <mesh position={[0.5, 1.12, -0.25]} castShadow>
              <coneGeometry args={[0.2, 0.26, 12]} />
              <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.8} />
            </mesh>
            <ArchitecturalSign
              text={label}
              width={1.7}
              height={0.46}
              bgColor="#292524"
              accentColor="#fb923c"
              position={[0, 1.45, 0.1]}
              emissiveIntensity={isActive ? 0.6 : 0.3}
            />
          </InteractiveObject>
        );
      })}
    </InteriorRoomShell>
  );
}
