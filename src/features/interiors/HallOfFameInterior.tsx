import { ArchitecturalSign } from '../../components/buildings/ArchitecturalSign';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../../data/achievements';
import { InteractiveObject } from '../interactions/InteractiveObject';
import type { InteractiveTarget } from '../interactions/InteractionRegistry';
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
      roomSubtitle="AWARDS, CERTIFICATIONS & LEADERSHIP GALLERY"
      nearestTargetId={nearestTargetId}
      wasDragRef={wasDragRef}
      onFloorClick={onFloorClick}
      onExit={onExit}
    >
      {/* Warm Gallery Carpet Runner */}
      <mesh position={[0, 0.015, 0.4]} receiveShadow>
        <boxGeometry args={[2.8, 0.02, 11.2]} />
        <meshStandardMaterial color="#fde68a" roughness={0.8} />
      </mesh>

      {/* Classical interior colonnade pillars */}
      {[-8.4, 8.4].map((px, idx) => (
        <mesh key={idx} position={[px, 2.5, -5.8]} castShadow>
          <cylinderGeometry args={[0.3, 0.34, 5.0, 14]} />
          <meshStandardMaterial color="#ebe4d5" roughness={0.68} />
        </mesh>
      ))}

      {/* 4 Illuminated Trophy Pedestals */}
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
            <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.48, 0.58, 1.04, 14]} />
              <meshStandardMaterial color="#fffbeb" roughness={0.5} />
            </mesh>
            {/* Golden trophy chalice */}
            <mesh position={[0, 1.28, 0]} castShadow>
              <cylinderGeometry args={[0.28, 0.12, 0.44, 14]} />
              <meshStandardMaterial
                color="#fbbf24"
                emissive="#f59e0b"
                emissiveIntensity={isActive ? 0.95 : 0.45}
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
            <ArchitecturalSign
              text={ach.title.split('—')[0].trim().toUpperCase()}
              subtitle={ach.category}
              width={2.05}
              height={0.52}
              bgColor="#1c1917"
              accentColor="#f59e0b"
              position={[0, 1.9, 0.08]}
              emissiveIntensity={isActive ? 0.65 : 0.3}
            />
          </InteractiveObject>
        );
      })}

      {/* Certifications Display Stand */}
      <InteractiveObject
        position={[-4.5, 0, 1.0]}
        isActive={nearestTargetId === certTarget.id}
        accentColor="#d97706"
        ringRadius={1.45}
        onInteract={() => onInteractTarget(certTarget)}
        wasDragRef={wasDragRef}
      >
        <mesh position={[0, 0.9, 0]} castShadow>
          <boxGeometry args={[2.1, 1.8, 0.35]} />
          <meshStandardMaterial color="#292524" roughness={0.6} />
        </mesh>
        <ArchitecturalSign
          text="CERTIFICATIONS"
          subtitle={`${CERTIFICATIONS.length} VERIFIED CREDENTIALS`}
          width={1.95}
          height={0.62}
          bgColor="#1c1917"
          accentColor="#f59e0b"
          position={[0, 1.25, 0.2]}
          emissiveIntensity={nearestTargetId === certTarget.id ? 0.65 : 0.32}
        />
      </InteractiveObject>

      {/* Leadership Timeline Exhibit */}
      <InteractiveObject
        position={[4.5, 0, 1.0]}
        isActive={nearestTargetId === leadTarget.id}
        accentColor="#0d9488"
        ringRadius={1.45}
        onInteract={() => onInteractTarget(leadTarget)}
        wasDragRef={wasDragRef}
      >
        <mesh position={[0, 0.9, 0]} castShadow>
          <boxGeometry args={[2.1, 1.8, 0.35]} />
          <meshStandardMaterial color="#1e293b" roughness={0.6} />
        </mesh>
        <ArchitecturalSign
          text="ISTE LEADERSHIP"
          subtitle="CORE · JOINT SEC · PRESIDENT"
          width={1.95}
          height={0.62}
          bgColor="#134e4a"
          accentColor="#2dd4bf"
          position={[0, 1.25, 0.2]}
          emissiveIntensity={nearestTargetId === leadTarget.id ? 0.65 : 0.32}
        />
      </InteractiveObject>
    </InteriorRoomShell>
  );
}
