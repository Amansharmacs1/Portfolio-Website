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

export function ResearchLibraryInterior({
  nearestTargetId,
  wasDragRef,
  isMobile,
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
      roomSubtitle="EDULIFE PUBLICATION · CHITKARA TMG (2025)"
      nearestTargetId={nearestTargetId}
      wasDragRef={wasDragRef}
      onFloorClick={onFloorClick}
      onExit={onExit}
    >
      {/* Warm woven reading rug */}
      <mesh position={[0, 0.015, -0.6]} receiveShadow>
        <boxGeometry args={[12.8, 0.02, 8.8]} />
        <meshStandardMaterial color="#f5dfc6" roughness={0.85} />
      </mesh>

      {/* North Wall Real Publication & EduLife Interface Frames */}
      <WallScreenPanel
        title="EduLife Research Paper"
        subtitle="Chitkara University TMG (2025)"
        imagePath="/portfolio/publication.png"
        accentColor="#ea580c"
        position={[-3.2, 2.65, -7.88]}
        width={2.1}
        height={2.45}
      />
      <WallScreenPanel
        title="EduLife Voice Assistant"
        subtitle="Python Speech Recognition, NLP & Spline 3D"
        imagePath="/portfolio/edulife.png"
        accentColor="#d97706"
        position={[2.4, 2.65, -7.88]}
        width={3.8}
        height={2.15}
      />

      {/* Tall Library Bookshelves Along Side Wall Center Piers */}
      {[-8.8, 8.8].map((bx, side) => (
        <group key={side} position={[bx, 0, 0]}>
          <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.75, 3.0, 2.8]} />
            <meshStandardMaterial color="#78350f" roughness={0.8} />
          </mesh>
          {[0.7, 1.4, 2.1].map((sy, j) => (
            <mesh key={j} position={[side === 0 ? 0.32 : -0.32, sy, 0]}>
              <boxGeometry args={[0.14, 0.34, 2.4]} />
              <meshStandardMaterial
                color={j === 0 ? '#b45309' : j === 1 ? '#0f766e' : '#334155'}
                roughness={0.7}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Center Research Monograph Kiosk */}
      <InteractiveObject
        position={[0, 0, -4.2]}
        isActive={nearestTargetId === mainWall.id}
        accentColor="#ea580c"
        ringRadius={1.55}
        onInteract={() => onInteractTarget(mainWall)}
        wasDragRef={wasDragRef}
      >
        <ExhibitionKiosk
          title="EduLife Publication"
          subtitle="Read Full Paper & Architecture"
          imagePath="/portfolio/publication.png"
          accentColor="#ea580c"
          isHighlighted={nearestTargetId === mainWall.id}
        />
      </InteractiveObject>

      {/* Study Reading Desks */}
      {[
        {
          pos: [-4.6, 0, -0.6] as [number, number, number],
          target: westTable,
          title: 'Speech & NLP Pipeline',
          subtitle: 'Audio Capture to Intent Execution',
          img: '/portfolio/edulife.png',
        },
        {
          pos: [4.6, 0, -0.6] as [number, number, number],
          target: eastTable,
          title: 'Publication & Source',
          subtitle: 'tmg.chitkara.edu.in & GitHub',
          img: '/portfolio/publication.png',
        },
      ].map(({ pos, target, title, subtitle, img }) => {
        const isActive = nearestTargetId === target.id;
        return (
          <InteractiveObject
            key={target.id}
            position={pos}
            isActive={isActive}
            accentColor={target.accentColor}
            ringRadius={1.5}
            onInteract={() => onInteractTarget(target)}
            wasDragRef={wasDragRef}
          >
            <ExhibitionDeskStation
              title={title}
              subtitle={subtitle}
              imagePath={img}
              accentColor={target.accentColor}
              isHighlighted={isActive}
            />
          </InteractiveObject>
        );
      })}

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
