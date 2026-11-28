import { ArchitecturalSign } from '../../components/buildings/ArchitecturalSign';
import { SOCIAL_LINKS } from '../../data/socialLinks';
import { InteractiveObject } from '../interactions/InteractiveObject';
import type { InteractiveTarget } from '../interactions/InteractionRegistry';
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
      roomTitle="SOCIAL PLAZA ARCADE"
      roomSubtitle="CONNECT ACROSS PROFILES, EMAIL & RESUME"
      nearestTargetId={nearestTargetId}
      wasDragRef={wasDragRef}
      onFloorClick={onFloorClick}
      onExit={onExit}
    >
      {/* Arcade promenade floor band */}
      <mesh position={[0, 0.015, -2.0]} receiveShadow>
        <boxGeometry args={[18.5, 0.02, 4.2]} />
        <meshStandardMaterial color="#e0f2fe" roughness={0.72} />
      </mesh>

      {/* 5 Interactive Storefront Kiosks */}
      {plazaShops.map((shop, idx) => {
        const [kx, kz] = SOCIAL_KIOSK_COORDS[idx] ?? [0, -3.2];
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
            {/* Boutique Kiosk Counter */}
            <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
              <boxGeometry args={[2.1, 1.04, 1.05]} />
              <meshStandardMaterial color="#f5f2eb" roughness={0.7} />
            </mesh>
            {/* Accent Awning */}
            <mesh position={[0, 2.05, 0.2]} rotation={[0.25, 0, 0]} castShadow>
              <boxGeometry args={[2.2, 0.12, 0.85]} />
              <meshStandardMaterial color={shop.accentColor} roughness={0.65} />
            </mesh>
            <ArchitecturalSign
              text={shop.label.toUpperCase()}
              subtitle={shop.handle}
              width={2.05}
              height={0.56}
              bgColor="#172030"
              accentColor={shop.accentColor}
              position={[0, 1.48, 0.1]}
              emissiveIntensity={isActive ? 0.65 : 0.34}
            />
          </InteractiveObject>
        );
      })}
    </InteriorRoomShell>
  );
}
