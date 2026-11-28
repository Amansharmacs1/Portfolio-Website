import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import type * as THREE from 'three';
import { BuildingPreview } from './components/ui/BuildingPreview';
import { BuildingTooltip } from './components/ui/BuildingTooltip';
import { ControlsGuide } from './components/ui/ControlsGuide';
import { DistrictHUD } from './components/ui/DistrictHUD';
import { LandingOverlay } from './components/ui/LandingOverlay';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { MiniMap } from './components/ui/MiniMap';
import { District } from './components/world/District';
import { BUILDINGS, type BuildingConfig } from './data/buildings';
import { BuildingContentModal } from './features/buildings/BuildingContentModal';
import { useBuildingInteraction } from './hooks/useBuildingInteraction';
import { createInitialCameraState, useCameraControls } from './hooks/useCamera';
import { createInitialPlayerState, usePlayerMovement } from './hooks/usePlayerMovement';

const QuickViewModal = lazy(() =>
  import('./components/portfolio/QuickViewModal').then((m) => ({ default: m.QuickViewModal }))
);

function detectMobileViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
}

export function App() {
  const [isMobile, setIsMobile] = useState<boolean>(detectMobileViewport);
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(18);
  const [hasEntered, setHasEntered] = useState(false);
  const [isOverview, setIsOverview] = useState(false);
  const [activeInteriorBuilding, setActiveInteriorBuilding] = useState<BuildingConfig | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const playerStateRef = useRef(createInitialPlayerState());
  const cameraStateRef = useRef(createInitialCameraState(detectMobileViewport()));
  const playerGroupRef = useRef<THREE.Group | null>(null);

  // Sync responsive breakpoint
  useEffect(() => {
    const onResize = () => setIsMobile(detectMobileViewport());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Smooth loading progress + deterministic safety cap so it never stalls
  useEffect(() => {
    if (!isLoading) return;
    const interval = window.setInterval(() => {
      setLoadProgress((prev) => (prev < 88 ? prev + 11 : prev));
    }, 110);
    const fallback = window.setTimeout(() => {
      setLoadProgress(100);
      setIsLoading(false);
    }, 1600);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(fallback);
    };
  }, [isLoading]);

  const handleWorldReady = useCallback(() => {
    setLoadProgress(100);
    window.setTimeout(() => setIsLoading(false), 260);
  }, []);

  const isOverlayModalOpen = Boolean(activeInteriorBuilding) || isQuickViewOpen;

  // Interaction & Navigation orchestration
  const clearSelectionRef = useRef<() => void>(() => {});

  const { moveToPoint, navigateToBuilding, stepMovement } = usePlayerMovement(
    playerStateRef,
    cameraStateRef,
    hasEntered && !isOverlayModalOpen,
    () => {
      clearSelectionRef.current();
      setIsOverview(false);
    }
  );

  const {
    hoveredId,
    selectedId,
    hoveredBuilding,
    selectedBuilding,
    pointerPos,
    handleBuildingHover,
    handleBuildingSelect,
    clearSelection,
  } = useBuildingInteraction(navigateToBuilding);

  clearSelectionRef.current = clearSelection;

  const { wasDragGestureRef } = useCameraControls(
    cameraStateRef,
    hasEntered && !isOverlayModalOpen
  );

  // Escape key returns from building inspection or overview to plaza follow view
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isOverlayModalOpen) {
        clearSelection();
        setIsOverview(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [clearSelection, isOverlayModalOpen]);

  const handleGroundClick = useCallback(
    (x: number, z: number) => {
      if (!hasEntered || isOverlayModalOpen) return;
      clearSelection();
      setIsOverview(false);
      moveToPoint(x, z);
    },
    [clearSelection, hasEntered, isOverlayModalOpen, moveToPoint]
  );

  const handleSelectBuilding = useCallback(
    (id: Parameters<typeof handleBuildingSelect>[0]) => {
      setIsOverview(false);
      handleBuildingSelect(id);
    },
    [handleBuildingSelect]
  );

  const handleOpenSocialPlaza = useCallback(() => {
    setIsOverview(false);
    handleBuildingSelect('social-plaza');
    const sp = BUILDINGS.find((b) => b.id === 'social-plaza');
    if (sp) setActiveInteriorBuilding(sp);
  }, [handleBuildingSelect]);

  const handleZoomDelta = useCallback((delta: number) => {
    const next = cameraStateRef.current.distance + delta;
    cameraStateRef.current.distance = Math.max(14, Math.min(44, next));
  }, []);

  const handleResetView = useCallback(() => {
    clearSelection();
    setIsOverview(false);
    cameraStateRef.current.yaw = 0.22;
    cameraStateRef.current.pitch = isMobile ? 0.68 : 0.62;
    cameraStateRef.current.distance = isMobile ? 31 : 27;
  }, [clearSelection, isMobile]);

  const handleToggleOverview = useCallback(() => {
    clearSelection();
    setIsOverview((prev) => !prev);
  }, [clearSelection]);

  return (
    <main className="relative w-full h-full overflow-hidden bg-[#dbe7f3]">
      <District
        playerStateRef={playerStateRef}
        playerGroupRef={playerGroupRef}
        cameraStateRef={cameraStateRef}
        wasDragRef={wasDragGestureRef}
        hoveredBuildingId={hoveredId}
        selectedBuildingId={selectedId}
        hasEntered={hasEntered}
        isOverview={isOverview}
        isMobile={isMobile}
        stepMovement={stepMovement}
        onGroundClick={handleGroundClick}
        onBuildingHover={handleBuildingHover}
        onBuildingSelect={handleSelectBuilding}
        onWorldReady={handleWorldReady}
      />

      <LoadingScreen visible={isLoading} progress={loadProgress} />

      <LandingOverlay
        visible={!isLoading && !hasEntered}
        onEnter={() => setHasEntered(true)}
        onOpenQuickView={() => setIsQuickViewOpen(true)}
      />

      {hasEntered && (
        <>
          <DistrictHUD
            selectedBuildingId={selectedId}
            isOverview={isOverview}
            onToggleOverview={handleToggleOverview}
            onOpenQuickView={() => setIsQuickViewOpen(true)}
            onOpenSocialPlaza={handleOpenSocialPlaza}
            onSelectDestination={handleSelectBuilding}
            onResetView={handleResetView}
          />

          <BuildingTooltip
            building={hoveredBuilding}
            position={pointerPos}
            hidden={isMobile || Boolean(selectedBuilding) || isOverlayModalOpen}
          />

          <BuildingPreview
            building={activeInteriorBuilding ? null : selectedBuilding}
            onEnterBuilding={(b) => setActiveInteriorBuilding(b)}
            onClose={clearSelection}
          />

          <MiniMap
            playerStateRef={playerStateRef}
            selectedBuildingId={selectedId}
            isMobile={isMobile}
            onSelectBuilding={handleSelectBuilding}
          />

          <ControlsGuide
            isMobile={isMobile}
            playerStateRef={playerStateRef}
            onZoomDelta={handleZoomDelta}
          />

          <BuildingContentModal
            building={activeInteriorBuilding}
            onClose={() => setActiveInteriorBuilding(null)}
          />

          <Suspense fallback={null}>
            <QuickViewModal
              isOpen={isQuickViewOpen}
              onClose={() => setIsQuickViewOpen(false)}
            />
          </Suspense>
        </>
      )}
    </main>
  );
}

export default App;
