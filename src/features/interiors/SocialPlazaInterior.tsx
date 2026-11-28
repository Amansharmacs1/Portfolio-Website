import { SOCIAL_LINKS } from '../../data/socialLinks';
import { InteractiveObject } from '../interactions/InteractiveObject';
import type { InteractiveTarget } from '../interactions/InteractionRegistry';
import { ExhibitionKiosk, IndoorPlant, WallScreenPanel } from './ExhibitionPanels';
import { InteriorRoomShell } from './InteriorRoomShell';
import { getInteriorInteractiveTargets, SOCIAL_KIOSK_COORDS } from './interiorLayouts';

interface InteriorProps {
  nearestTargetId: string | null;
  wasDragRef: React.MutableRefObject<boolean>;
  isMobile: boolean;
  onFloorClick: (x: number, z: number) => void;
  onInteractTarget: (target: InteractiveTarget) => void;
  onExit: () => void;
}

export function SocialPlazaInterior({
  nearestTargetId,
  wasDragRef,
  isMobile,
  onFloorClick,
  onInteractTarget,
  onExit,
}: InteriorProps) {
  const targets = getInteriorInteractiveTargets('social-plaza');
  const plazaShops = SOCIAL_LINKS.filter((s) =>
    ['github', 'linkedin', 'leetcode', 'email', 'resume'].includes(s.id)
  );

  return (
    <InteriorRoomShell
      buildingId="social-plaza"
      roomTitle="SOCIAL PLAZA"
      roomSubtitle="GITHUB · LINKEDIN · LEETCODE · CONTACT · RESUME"
      nearestTargetId={nearestTargetId}
      wasDragRef={wasDragRef}
      onFloorClick={onFloorClick}
      onExit={onExit}
    >
      {/* Arcade promenade floor band */}
      <mesh position={[0, 0.015, -1.5]} receiveShadow>
        <boxGeometry args={[18.8, 0.02, 6.8]} />
        <meshStandardMaterial color="#e0f2fe" roughness={0.72} />
      </mesh>

      {/* North Wall Profile Header Panels */}
      <WallScreenPanel
        title="Aman Sharma"
        subtitle="amansharma.space · Full Stack Developer"
        imagePath="/portfolio/aman-profile.jpg"
        accentColor="#0284c7"
        position={[-5.4, 2.6, -7.38]}
        width={1.75}
        height={2.25}
      />
      <WallScreenPanel
        title="Connect & Resume"
        subtitle="amansharmacs11@gmail.com"
        imagePath="/portfolio/code_logo.jpeg"
        accentColor="#0d9488"
        position={[5.4, 2.6, -7.38]}
        width={2.15}
        height={2.15}
      />

      {/* 5 Grounded Boutique Connection Kiosks */}
      {plazaShops.map((shop, idx) => {
        const [kx, kz] = SOCIAL_KIOSK_COORDS[idx] ?? [0, -3.4];
        const target = targets.find((t) => t.payloadId === shop.id)!;
        const isActive = nearestTargetId === target.id;

        return (
          <InteractiveObject
            key={shop.id}
            position={[kx, 0, kz]}
            isActive={isActive}
            accentColor={shop.accentColor}
            ringRadius={1.32}
            onInteract={() => onInteractTarget(target)}
            wasDragRef={wasDragRef}
          >
            <ExhibitionKiosk
              title={shop.label}
              subtitle={shop.handle}
              accentColor={shop.accentColor}
              isHighlighted={isActive}
            />
          </InteractiveObject>
        );
      })}

      <IndoorPlant position={[-9.6, 0, -6.0]} />
      <IndoorPlant position={[9.6, 0, -6.0]} />
      {!isMobile && (
        <>
          <IndoorPlant position={[-9.6, 0, 6.0]} />
          <IndoorPlant position={[9.6, 0, 6.0]} />
        </>
      )}
    </InteriorRoomShell>
  );
}
