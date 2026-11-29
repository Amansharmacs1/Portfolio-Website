import { NPM_PACKAGES } from '../../data/experience';
import { InteractiveObject } from '../interactions/InteractiveObject';
import type { InteractiveTarget } from '../interactions/InteractionRegistry';
import {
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

/**
 * Enclosed Open Source Hub developer studio showcasing Aman's two published
 * open-source npm packages (otpcraft and validatorcraft) without duplication.
 */
export function OpenSourceHubInterior({
  nearestTargetId,
  wasDragRef,
  isMobile,
  onFloorClick,
  onInteractTarget,
  onExit,
}: InteriorProps) {
  const targets = getInteriorInteractiveTargets('open-source-hub');
  const pkgCoords: Array<[number, number]> = [
    [-4.6, -2.2],
    [4.6, -2.2],
  ];

  return (
    <InteriorRoomShell
      buildingId="open-source-hub"
      roomTitle="OPEN SOURCE HUB"
      roomSubtitle="GITHUB @AMANSHARMACS1 · OTPCRAFT & VALIDATORCRAFT"
      nearestTargetId={nearestTargetId}
      wasDragRef={wasDragRef}
      onFloorClick={onFloorClick}
      onExit={onExit}
    >
      {/* Collaborative Oak-and-Slate Studio Rug */}
      <mesh position={[0, 0.015, -1.2]} receiveShadow>
        <boxGeometry args={[14.8, 0.02, 9.6]} />
        <meshStandardMaterial color="#e2efe9" roughness={0.75} />
      </mesh>

      {/* North Wall Acoustic Wood Slats + Framed Package Exhibition Panels */}
      {[-8.4, -7.8, -7.2, 7.2, 7.8, 8.4].map((sx, idx) => (
        <mesh key={idx} position={[sx, 2.7, -8.38]} castShadow>
          <boxGeometry args={[0.14, 3.6, 0.1]} />
          <meshStandardMaterial color="#8c6244" roughness={0.72} />
        </mesh>
      ))}
      <WallScreenPanel
        title="otpcraft · npm Package"
        subtitle="Zero-Dependency Node.js OTP Toolkit"
        imagePath="/portfolio/otpcraft.png"
        accentColor="#10b981"
        position={[-4.6, 2.65, -8.38]}
        width={2.8}
        height={1.9}
        isHighlighted={nearestTargetId === 'pkg-otpcraft'}
      />
      <WallScreenPanel
        title="validatorcraft · npm Package"
        subtitle="Lightweight Data Validation Utility"
        imagePath="/portfolio/validatorcraft-logo.jpg"
        accentColor="#059669"
        position={[4.6, 2.65, -8.38]}
        width={2.8}
        height={1.9}
        isHighlighted={nearestTargetId === 'pkg-validatorcraft'}
      />
      {/* Central GitHub Profile Wall Board */}
      <WallScreenPanel
        title="github.com/amansharmacs1"
        subtitle="Open Source Packages & Community"
        imagePath="/portfolio/code_logo.jpeg"
        accentColor="#14b8a6"
        position={[0, 2.65, -8.38]}
        width={2.3}
        height={1.9}
      />

      {/* Side Acoustic Lounge Benches (Architectural Seating) */}
      {[-6.8, 6.8].map((bx, idx) => (
        <group key={idx} position={[bx, 0, 1.8]}>
          <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.6, 0.12, 0.72]} />
            <meshStandardMaterial color="#b47b4d" roughness={0.68} />
          </mesh>
          <mesh position={[-1.05, 0.21, 0]} castShadow>
            <boxGeometry args={[0.1, 0.42, 0.6]} />
            <meshStandardMaterial color="#334155" roughness={0.5} />
          </mesh>
          <mesh position={[1.05, 0.21, 0]} castShadow>
            <boxGeometry args={[0.1, 0.42, 0.6]} />
            <meshStandardMaterial color="#334155" roughness={0.5} />
          </mesh>
        </group>
      ))}

      {/* 2 Grounded npm Package Kiosks (otpcraft & validatorcraft — shown once each) */}
      {NPM_PACKAGES.map((pkg, idx) => {
        const [px, pz] = pkgCoords[idx];
        const target = targets.find((t) => t.id === `pkg-${pkg.name}`)!;
        const isActive = nearestTargetId === target.id;

        return (
          <InteractiveObject
            key={pkg.name}
            position={[px, 0, pz]}
            isActive={isActive}
            accentColor="#10b981"
            ringRadius={1.55}
            onInteract={() => onInteractTarget(target)}
            wasDragRef={wasDragRef}
          >
            <ExhibitionKiosk
              title={pkg.name}
              subtitle={pkg.installCommand}
              imagePath={pkg.image}
              accentColor="#10b981"
              isHighlighted={isActive}
            />
          </InteractiveObject>
        );
      })}

      {/* Indoor Corner Plants */}
      <IndoorPlant position={[-9.2, 0, -7.2]} scale={1.1} />
      <IndoorPlant position={[9.2, 0, -7.2]} scale={1.1} />
      {!isMobile && (
        <>
          <IndoorPlant position={[-9.2, 0, 7.2]} scale={0.95} />
          <IndoorPlant position={[9.2, 0, 7.2]} scale={0.95} />
        </>
      )}
    </InteriorRoomShell>
  );
}
