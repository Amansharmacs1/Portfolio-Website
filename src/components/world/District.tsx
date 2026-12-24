import { Canvas } from '@react-three/fiber';
import { Layers, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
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
import { setTextureAnisotropy } from '../../utils/portfolioTextures';
import type { QualitySettings } from '../../utils/qualityProfile';
import { Marketplace } from '../buildings/Marketplace';
import { AmbientNPCs } from './AmbientNPCs';
import { CameraController } from './CameraController';
import { CentralPlaza } from './CentralPlaza';
import { DistrictProps } from './DistrictProps';
import { Environment } from './Environment';
import { Lighting } from './Lighting';
import { Player } from './Player';
import { Roads } from './Roads';
import { WinterSnow } from './WinterSnow';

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
  quality: QualitySettings;
  isPageVisible: boolean;
  stepMovement: (delta: number) => void;
  onGroundClick: (x: number, z: number) => void;
  onBuildingHover: (id: BuildingId | null, clientX?: number, clientY?: number) => void;
  onBuildingSelect: (id: BuildingId) => void;
  onNearestTargetChange: (target: InteractiveTarget | null) => void;
  onInteractTarget: (target: InteractiveTarget) => void;
  onExitInterior: () => void;
  onOpenQuickView: () => void;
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
  quality,
  isPageVisible,
  stepMovement,
  onGroundClick,
  onBuildingHover,
  onBuildingSelect,
  onNearestTargetChange,
  onInteractTarget,
  onExitInterior,
  onOpenQuickView,
  onWorldReady,
}: DistrictProps) {
  const [contextLost, setContextLost] = useState(false);
  const [canvasKey, setCanvasKey] = useState(0);
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setTextureAnisotropy(quality.anisotropy);
  }, [quality.anisotropy]);

  useEffect(() => {
    const el = canvasElRef.current;
    if (!el) return;
    const onLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => {
      setContextLost(false);
    };
    el.addEventListener('webglcontextlost', onLost);
    el.addEventListener('webglcontextrestored', onRestored);
    return () => {
      el.removeEventListener('webglcontextlost', onLost);
      el.removeEventListener('webglcontextrestored', onRestored);
    };
  }, [canvasKey]);

  const activeTargets = useMemo(() => {
    if (activeInteriorId) {
      return getInteriorInteractiveTargets(activeInteriorId);
    }
    return EXTERIOR_INTERACTIVE_TARGETS;
  }, [activeInteriorId]);

  if (contextLost) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#e8edf3] p-6">
        <div className="max-w-md w-full rounded-2xl bg-white border border-slate-200 shadow-lg p-6 text-center">
          <h2 className="text-lg font-extrabold text-[#0f172a]">3D Graphics Context Paused</h2>
          <p className="text-xs sm:text-sm text-[#475569] mt-1.5">
            Your device temporarily paused WebGL rendering. Reload the 3D scene or open Quick View to browse Aman&apos;s portfolio immediately.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setContextLost(false);
                setCanvasKey((k) => k + 1);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#172030] text-white text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reload 3D District
            </button>
            <button
              type="button"
              onClick={onOpenQuickView}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-50 border border-teal-200 text-[#0f766e] text-xs font-semibold cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              Open Quick View
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="district-canvas-wrapper" className="w-full h-full relative touch-none">
      <Canvas
        key={canvasKey}
        shadows
        dpr={quality.dpr}
        frameloop={isPageVisible ? 'always' : 'demand'}
        camera={{ fov: 44, near: 0.5, far: 185, position: [6, 20, 38] }}
        gl={{
          antialias: quality.antialias,
          powerPreference: quality.tier === 'performance' ? 'low-power' : 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.03,
        }}
        onCreated={({ gl }) => {
          canvasElRef.current = gl.domElement;
          onWorldReady();
        }}
      >
        {activeInteriorId ? (
          <InteriorScene
            buildingId={activeInteriorId}
            nearestTargetId={nearestTargetId}
            wasDragRef={wasDragRef}
            isMobile={!quality.fullInteriorProps}
            onFloorClick={onGroundClick}
            onInteractTarget={onInteractTarget}
            onExit={onExitInterior}
          />
        ) : (
          <>
            <Lighting shadowMapSize={quality.shadowMapSize} />
            <Roads onGroundClick={onGroundClick} wasDragRef={wasDragRef} />
            <CentralPlaza
              onGroundClick={onGroundClick}
              wasDragRef={wasDragRef}
              isMobile={quality.isMobile}
              sprayCount={quality.fountainSprayCount}
            />
            <Environment
              cloudsEnabled={quality.cloudsEnabled}
              motesCount={quality.motesCount}
            />
            <WinterSnow count={quality.snowCount} />
            <DistrictProps isMobile={quality.isMobile} />
            <AmbientNPCs enabled={quality.npcsEnabled} />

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
export default District;
