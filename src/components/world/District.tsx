import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import type { BuildingId } from '../../data/buildings';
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
  hasEntered: boolean;
  isOverview: boolean;
  isMobile: boolean;
  stepMovement: (delta: number) => void;
  onGroundClick: (x: number, z: number) => void;
  onBuildingHover: (id: BuildingId | null, clientX?: number, clientY?: number) => void;
  onBuildingSelect: (id: BuildingId) => void;
  onWorldReady: () => void;
}

export function District({
  playerStateRef,
  playerGroupRef,
  cameraStateRef,
  wasDragRef,
  hoveredBuildingId,
  selectedBuildingId,
  hasEntered,
  isOverview,
  isMobile,
  stepMovement,
  onGroundClick,
  onBuildingHover,
  onBuildingSelect,
  onWorldReady,
}: DistrictProps) {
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

        <Player
          playerStateRef={playerStateRef}
          playerGroupRef={playerGroupRef}
          stepMovement={stepMovement}
        />

        <CameraController
          playerRef={playerStateRef}
          cameraStateRef={cameraStateRef}
          selectedBuildingId={selectedBuildingId}
          hasEntered={hasEntered}
          isOverview={isOverview}
        />
      </Canvas>
    </div>
  );
}
