import { PROJECTS } from '../../data/projects';
import { InteractiveObject } from '../interactions/InteractiveObject';
import type { InteractiveTarget } from '../interactions/InteractionRegistry';
import {
  ExhibitionKiosk,
  IndoorPlant,
  WallScreenPanel,
} from './ExhibitionPanels';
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
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <InteriorRoomShell
      buildingId="project-showroom"
      roomTitle="PROJECT SHOWROOM"
      roomSubtitle="FEATURED SOFTWARE, AI & FULL-STACK EXHIBITION"
      nearestTargetId={nearestTargetId}
      wasDragRef={wasDragRef}
      onFloorClick={onFloorClick}
      onExit={onExit}
    >
      {/* Gallery carpet walkways */}
      <mesh position={[0, 0.015, 0.4]} receiveShadow>
        <boxGeometry args={[2.8, 0.02, 14.5]} />
        <meshStandardMaterial color="#e0e7ff" roughness={0.74} />
      </mesh>
      <mesh position={[0, 0.016, -3.5]} receiveShadow>
        <boxGeometry args={[17.5, 0.02, 2.2]} />
        <meshStandardMaterial color="#ede9fe" roughness={0.74} />
      </mesh>

      {/* North Wall Large Featured Project Screens */}
      {featured.slice(0, 3).map((proj, idx) => (
        <WallScreenPanel
          key={proj.id}
          title={proj.name}
          subtitle={`${proj.category} · ${proj.year}`}
          imagePath={proj.image}
          accentColor={proj.accentColor}
          position={[(idx - 1) * 6.8, 2.65, -9.38]}
          width={3.6}
          height={2.05}
          isHighlighted={nearestTargetId === `booth-${proj.id}`}
        />
      ))}

      {/* Side Wall Showcase Screens */}
      {!isMobile && (
        <>
          <WallScreenPanel
            title="DreamNest AI"
            subtitle="3D Layouts & Floor Plans"
            imagePath="/portfolio/dreamnest.png"
            accentColor="#0284c7"
            position={[-12.38, 2.65, 0]}
            rotationY={Math.PI / 2}
            width={3.1}
            height={1.75}
          />
          <WallScreenPanel
            title="TransferHub"
            subtitle="WebRTC Peer-to-Peer Sharing"
            imagePath="/portfolio/transferhub.png"
            accentColor="#0284c7"
            position={[12.38, 2.65, 0]}
            rotationY={-Math.PI / 2}
            width={3.1}
            height={1.75}
          />
        </>
      )}

      {/* 10 Grounded Interactive Project Exhibition Kiosks */}
      {PROJECTS.map((project, idx) => {
        const [bx, bz] = PROJECT_BOOTH_COORDS[idx] ?? [0, 0];
        const target = targets.find((t) => t.payloadId === project.id)!;
        const isActive = nearestTargetId === target.id;

        return (
          <InteractiveObject
            key={project.id}
            position={[bx, 0, bz]}
            isActive={isActive}
            accentColor={project.accentColor}
            ringRadius={1.48}
            onInteract={() => onInteractTarget(target)}
            wasDragRef={wasDragRef}
          >
            <ExhibitionKiosk
              title={project.name}
              subtitle={project.tagline}
              imagePath={project.image}
              accentColor={project.accentColor}
              isHighlighted={isActive}
            />
          </InteractiveObject>
        );
      })}

      {/* Gallery corner indoor greenery */}
      <IndoorPlant position={[-11.2, 0, -8.2]} scale={1.15} />
      <IndoorPlant position={[11.2, 0, -8.2]} scale={1.15} />
      {!isMobile && (
        <>
          <IndoorPlant position={[-11.2, 0, 8.2]} />
          <IndoorPlant position={[11.2, 0, 8.2]} />
        </>
      )}
    </InteriorRoomShell>
  );
}
