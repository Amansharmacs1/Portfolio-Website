import { ArchitecturalSign } from '../../components/buildings/ArchitecturalSign';
import { PROJECTS } from '../../data/projects';
import { InteractiveObject } from '../interactions/InteractiveObject';
import type { InteractiveTarget } from '../interactions/InteractionRegistry';
import { InteriorRoomShell } from './InteriorRoomShell';
import { getInteriorInteractiveTargets, PROJECT_BOOTH_COORDS } from './interiorLayouts';

interface InteriorProps {
  nearestTargetId: string | null;
  wasDragRef: React.MutableRefObject<boolean>;
  isMobile: boolean;
  onFloorClick: (x: number, z: number) => void;
  onInteractTarget: (target: InteractiveTarget) => void;
  onExit: () => void;
}

export function ProjectShowroomInterior({
  nearestTargetId,
  wasDragRef,
  isMobile,
  onFloorClick,
  onInteractTarget,
  onExit,
}: InteriorProps) {
  const targets = getInteriorInteractiveTargets('project-showroom');

  return (
    <InteriorRoomShell
      buildingId="project-showroom"
      roomTitle="PROJECT SHOWROOM"
      roomSubtitle="INTERACTIVE SOFTWARE EXHIBITION HALL"
      nearestTargetId={nearestTargetId}
      wasDragRef={wasDragRef}
      onFloorClick={onFloorClick}
      onExit={onExit}
    >
      {/* Directional exhibition floor runner */}
      <mesh position={[0, 0.015, 0.6]} receiveShadow>
        <boxGeometry args={[2.6, 0.02, 13.8]} />
        <meshStandardMaterial color="#ddd6fe" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.02, -3.2]} receiveShadow>
        <boxGeometry args={[14.5, 0.02, 1.8]} />
        <meshStandardMaterial color="#e0e7ff" roughness={0.7} />
      </mesh>

      {/* Glass partition screens framing flagship center */}
      {[-3.1, 3.1].map((gx, idx) => (
        <mesh key={idx} position={[gx, 1.45, -7.2]}>
          <boxGeometry args={[0.08, 2.5, 2.2]} />
          <meshStandardMaterial
            color="#c4b5fd"
            transparent
            opacity={0.35}
            roughness={0.1}
          />
        </mesh>
      ))}

      {/* 8 Project Display Booths */}
      {PROJECTS.map((project, idx) => {
        const [bx, bz] = PROJECT_BOOTH_COORDS[idx] ?? [0, 0];
        const target = targets.find((t) => t.payloadId === project.id)!;
        const isActive = nearestTargetId === target.id;
        const isFeatured = project.featured;

        return (
          <InteractiveObject
            key={project.id}
            position={[bx, 0, bz]}
            isActive={isActive}
            accentColor={project.accentColor}
            ringRadius={isFeatured ? 1.75 : 1.45}
            onInteract={() => onInteractTarget(target)}
            wasDragRef={wasDragRef}
          >
            {/* Exhibition Pedestal */}
            <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
              <cylinderGeometry
                args={[isFeatured ? 0.85 : 0.68, isFeatured ? 0.96 : 0.78, 1.1, 18]}
              />
              <meshStandardMaterial color="#ffffff" roughness={0.45} />
            </mesh>
            {/* Illuminated Pedestal Trim */}
            <mesh position={[0, 1.12, 0]}>
              <cylinderGeometry
                args={[isFeatured ? 0.82 : 0.64, isFeatured ? 0.82 : 0.64, 0.08, 18]}
              />
              <meshStandardMaterial
                color={project.accentColor}
                emissive={project.accentColor}
                emissiveIntensity={isActive ? 1.1 : 0.45}
              />
            </mesh>
            {/* Angled Display Screen / Exhibit Plaque */}
            {!isMobile && (
              <mesh position={[0, 1.55, -0.15]} rotation={[-0.25, 0, 0]} castShadow>
                <boxGeometry args={[isFeatured ? 1.5 : 1.15, 0.82, 0.08]} />
                <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.4} />
              </mesh>
            )}
            <ArchitecturalSign
              text={project.name.toUpperCase()}
              subtitle={project.category}
              width={isFeatured ? 2.15 : 1.85}
              height={0.58}
              bgColor="#172030"
              accentColor={project.accentColor}
              position={[0, 1.75, 0.08]}
              emissiveIntensity={isActive ? 0.65 : 0.32}
            />
          </InteractiveObject>
        );
      })}
    </InteriorRoomShell>
  );
}
