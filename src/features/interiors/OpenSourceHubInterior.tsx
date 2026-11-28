import { ArchitecturalSign } from '../../components/buildings/ArchitecturalSign';
import { NPM_PACKAGES, OPEN_SOURCE_REPOS } from '../../data/experience';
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

export function OpenSourceHubInterior({
  nearestTargetId,
  wasDragRef,
  onFloorClick,
  onInteractTarget,
  onExit,
}: InteriorProps) {
  const targets = getInteriorInteractiveTargets('open-source-hub');
  const repoCoords: Array<[number, number]> = [
    [-5.4, -3.8],
    [0, -4.2],
    [5.4, -3.8],
  ];
  const pkgCoords: Array<[number, number]> = [
    [-4.2, 0.8],
    [4.2, 0.8],
  ];
  const hubTerminal = targets.find((t) => t.id === 'github-hub-terminal')!;

  return (
    <InteriorRoomShell
      buildingId="open-source-hub"
      roomTitle="OPEN SOURCE HUB"
      roomSubtitle="REPOSITORIES & PUBLISHED NPM PACKAGES"
      nearestTargetId={nearestTargetId}
      wasDragRef={wasDragRef}
      onFloorClick={onFloorClick}
      onExit={onExit}
    >
      {/* Collaborative workspace central mat */}
      <mesh position={[0, 0.015, -1.2]} receiveShadow>
        <boxGeometry args={[14.0, 0.02, 8.2]} />
        <meshStandardMaterial color="#d1fae5" roughness={0.72} />
      </mesh>

      {/* 3 Public Repository Display Terminals */}
      {OPEN_SOURCE_REPOS.map((repo, idx) => {
        const [rx, rz] = repoCoords[idx];
        const target = targets.find((t) => t.id === `repo-${repo.name}`)!;
        const isActive = nearestTargetId === target.id;

        return (
          <InteractiveObject
            key={repo.name}
            position={[rx, 0, rz]}
            isActive={isActive}
            accentColor="#10b981"
            ringRadius={1.4}
            onInteract={() => onInteractTarget(target)}
            wasDragRef={wasDragRef}
          >
            <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.65, 0.9, 0.95]} />
              <meshStandardMaterial color="#1e293b" roughness={0.5} />
            </mesh>
            <ArchitecturalSign
              text={repo.name.toUpperCase()}
              subtitle={repo.language}
              width={2.1}
              height={0.56}
              bgColor="#0f172a"
              accentColor="#10b981"
              position={[0, 1.42, 0.06]}
              emissiveIntensity={isActive ? 0.65 : 0.32}
            />
          </InteractiveObject>
        );
      })}

      {/* 2 npm Package Showcase Stands */}
      {NPM_PACKAGES.map((pkg, idx) => {
        const [px, pz] = pkgCoords[idx];
        const target = targets.find((t) => t.id === `pkg-${pkg.name}`)!;
        const isActive = nearestTargetId === target.id;

        return (
          <InteractiveObject
            key={pkg.name}
            position={[px, 0, pz]}
            isActive={isActive}
            accentColor="#059669"
            ringRadius={1.35}
            onInteract={() => onInteractTarget(target)}
            wasDragRef={wasDragRef}
          >
            <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.62, 0.72, 1.04, 14]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.45} />
            </mesh>
            <mesh position={[0, 1.15, 0]} castShadow>
              <boxGeometry args={[0.48, 0.34, 0.48]} />
              <meshStandardMaterial
                color="#10b981"
                emissive="#059669"
                emissiveIntensity={isActive ? 0.85 : 0.4}
              />
            </mesh>
            <ArchitecturalSign
              text={`NPM · ${pkg.name.toUpperCase()}`}
              subtitle={pkg.installCommand}
              width={2.1}
              height={0.52}
              bgColor="#064e3b"
              accentColor="#34d399"
              position={[0, 1.78, 0.06]}
              emissiveIntensity={isActive ? 0.65 : 0.32}
            />
          </InteractiveObject>
        );
      })}

      {/* Central GitHub Profile Hub Table */}
      <InteractiveObject
        position={[0, 0, 0.2]}
        isActive={nearestTargetId === hubTerminal.id}
        accentColor="#14b8a6"
        ringRadius={1.35}
        onInteract={() => onInteractTarget(hubTerminal)}
        wasDragRef={wasDragRef}
      >
        <mesh position={[0, 0.45, 0]} castShadow>
          <cylinderGeometry args={[0.72, 0.8, 0.9, 16]} />
          <meshStandardMaterial color="#0f172a" roughness={0.45} />
        </mesh>
        <ArchitecturalSign
          text="@AMANSHARMACS1"
          subtitle="GITHUB ECOSYSTEM"
          width={1.95}
          height={0.54}
          bgColor="#0f172a"
          accentColor="#14b8a6"
          position={[0, 1.38, 0.06]}
          emissiveIntensity={nearestTargetId === hubTerminal.id ? 0.65 : 0.32}
        />
      </InteractiveObject>
    </InteriorRoomShell>
  );
}
