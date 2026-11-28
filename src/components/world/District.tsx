import { Canvas } from '@react-three/fiber';
import { useMemo } from 'react';
import * as THREE from 'three';
import type { BuildingId } from '../../data/buildings';
import { InteractionManager } from '../../features/interactions/InteractionManager';
import {
  EXTERIOR_INTERACTIVE_TARGETS,
  type InteractiveTarget,
} from '../../features/interactions/InteractionRegistry';
import { InteriorScene } from '../../features/interiors/InteriorScene';
import { getInteriorInteractiveTargets } from '../../features/interiors/interiorLayouts';
import type { CameraRuntimeState, PlayerRuntimeState } from '../../types/district';
import { Marketplace } from '../buildings/Marketplace';
import { AmbientNPCs } from './AmbientNPCs';
import { CameraController } from './CameraController';
import { CentralPlaza } from './CentralPlaza';
import { DistrictProps } from './DistrictProps';
import { Environment } from './Environment';
import { Lighting } from './Lighting';
import { Player } from './Player';
import { Roads } from './Roads';

interface DistrictProps {
  playerStateRef: React.MutableRefObject<PlayerRuntimeState>;
  playerGroupRef: React.MutableRefObject<THREE.Group | null>;
  cameraStateRef: React.MutableRefObject<CameraRuntimeState>;
  wasDragRef: React.MutableRefObject<boolean>;
  hoveredBuildingId: BuildingId | null;
  selectedBuildingId: BuildingId | null;
  activeInteriorId: BuildingId | null;
  nearestTargetId: string | null;
  focusedExhibitPos: [number, number, number] | null;
  hasEntered: boolean;
  interactionEnabled: boolean;
  isOverview: boolean;
  isMobile: boolean;
  stepMovement: (delta: number) => void;
  onGroundClick: (x: number, z: number) => void;
  onBuildingHover: (id: BuildingId | null, clientX?: number, clientY?: number) => void;
  onBuildingSelect: (id: BuildingId) => void;
  onNearestTargetChange: (target: InteractiveTarget | null) => void;
  onInteractTarget: (target: InteractiveTarget) => void;
  onExitInterior: () => void;
  onWorldReady: () => void;
}

export function District({
  playerStateRef,
  playerGroupRef,
  cameraStateRef,
  wasDragRef,
  hoveredBuildingId,
  selectedBuildingId,
  activeInteriorId,
  nearestTargetId,
  focusedExhibitPos,
  hasEntered,
  interactionEnabled,
  isOverview,
  isMobile,
  stepMovement,
  onGroundClick,
  onBuildingHover,
  onBuildingSelect,
  onNearestTargetChange,
  onInteractTarget,
  onExitInterior,
  onWorldReady,
}: DistrictProps) {
  const activeTargets = useMemo(() => {
    if (activeInteriorId) {
      return getInteriorInteractiveTargets(activeInteriorId);
    }
    return EXTERIOR_INTERACTIVE_TARGETS;
  }, [activeInteriorId]);

  return (
    <div id="district-canvas-wrapper" className="w-full h-full relative">
      <Canvas
        shadows
        dpr={isMobile ? [1, 1.35] : [1, 1.75]}
        camera={{ fov: 44, near: 0.5, far: 185, position: [6, 20, 38] }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.03,
        }}
        onCreated={() => {
          onWorldReady();
        }}
      >
        {activeInteriorId ? (
          <InteriorScene
            buildingId={activeInteriorId}
            nearestTargetId={nearestTargetId}
            wasDragRef={wasDragRef}
            isMobile={isMobile}
            onFloorClick={onGroundClick}
            onInteractTarget={onInteractTarget}
            onExit={onExitInterior}
          />
        ) : (
          <>
            <Lighting isMobile={isMobile} />
            <Roads onGroundClick={onGroundClick} wasDragRef={wasDragRef} />
            <CentralPlaza
              onGroundClick={onGroundClick}
              wasDragRef={wasDragRef}
              isMobile={isMobile}
            />
            <Environment isMobile={isMobile} />
            <DistrictProps isMobile={isMobile} />
            <AmbientNPCs isMobile={isMobile} />

            <Marketplace
              hoveredBuildingId={hoveredBuildingId}
              selectedBuildingId={selectedBuildingId}
              wasDragRef={wasDragRef}
              onHover={onBuildingHover}
              onSelect={onBuildingSelect}
            />
          </>
        )}

        <InteractionManager
          playerStateRef={playerStateRef}
          targets={activeTargets}
          enabled={interactionEnabled}
          onNearestChange={onNearestTargetChange}
        />

        <Player
          playerStateRef={playerStateRef}
          playerGroupRef={playerGroupRef}
          stepMovement={stepMovement}
        />

        <CameraController
          playerRef={playerStateRef}
          cameraStateRef={cameraStateRef}
          selectedBuildingId={selectedBuildingId}
          activeInteriorId={activeInteriorId}
          focusedExhibitPos={focusedExhibitPos}
          hasEntered={hasEntered}
          isOverview={isOverview}
        />
      </Canvas>
    </div>
  );
}
