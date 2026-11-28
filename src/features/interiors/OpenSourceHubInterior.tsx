import { NPM_PACKAGES, OPEN_SOURCE_REPOS } from '../../data/experience';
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

/**
 * Enclosed Open Source Hub developer studio showcasing OTPCraft, ValidatorCraft,
 * and verified GitHub repositories with wall-mounted displays and workstations.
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
    [-4.6, -3.6],
    [4.6, -3.6],
  ];
  const repoCoords: Array<[number, number]> = [
    [-5.8, 1.0],
    [0, 0.2],
    [5.8, 1.0],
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
        title="OTPCraft · npm Package"
        subtitle="Zero-Dependency Node.js OTP Toolkit"
        imagePath="/portfolio/otpcraft.png"
        accentColor="#10b981"
        position={[-4.2, 2.65, -8.38]}
        width={2.7}
        height={1.85}
        isHighlighted={nearestTargetId === 'pkg-otpcraft'}
      />
      <WallScreenPanel
        title="ValidatorCraft · npm Package"
        subtitle="Lightweight Data Validation Utility"
        imagePath="/portfolio/validatorcraft-logo.jpg"
        accentColor="#059669"
        position={[4.2, 2.65, -8.38]}
        width={2.7}
        height={1.85}
        isHighlighted={nearestTargetId === 'pkg-validatorcraft'}
      />
      {/* Central GitHub Profile Wall Board */}
      <WallScreenPanel
        title="github.com/amansharmacs1"
        subtitle="Open-Source Repositories & Utilities"
        imagePath="/portfolio/code_logo.jpeg"
        accentColor="#14b8a6"
        position={[0, 2.65, -8.38]}
        width={2.2}
        height={1.85}
      />

      {/* Side Wall Repository Screen (between windows) */}
      {!isMobile && (
        <WallScreenPanel
          title="AuditAI Open Source"
          subtitle="MERN + Gemini AI Spend Optimizer"
          imagePath="/portfolio/auditai.png"
          accentColor="#10b981"
          position={[-10.38, 2.7, 0]}
          rotationY={Math.PI / 2}
          width={2.6}
          height={1.55}
        />
      )}

      {/* Grounded npm Package Kiosks */}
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
            ringRadius={1.45}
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

      {/* 3 Grounded Developer Workstations for Open Source Repositories */}
      {OPEN_SOURCE_REPOS.map((repo, idx) => {
        const [rx, rz] = repoCoords[idx];
        const target = targets.find((t) => t.id === `repo-${repo.name}`)!;
        const isActive = nearestTargetId === target.id;

        return (
          <InteractiveObject
            key={repo.name}
            position={[rx, 0, rz]}
            isActive={isActive}
            accentColor="#059669"
            ringRadius={1.5}
            onInteract={() => onInteractTarget(target)}
            wasDragRef={wasDragRef}
          >
            <ExhibitionDeskStation
              title={repo.name}
              subtitle={`${repo.language} · Open Source`}
              imagePath={repo.image}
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
