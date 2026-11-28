import { MotionConfig } from 'framer-motion';
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import type * as THREE from 'three';
import { BuildingPreview } from './components/ui/BuildingPreview';
import { BuildingTooltip } from './components/ui/BuildingTooltip';
import { ControlsGuide } from './components/ui/ControlsGuide';
import { DistrictHUD } from './components/ui/DistrictHUD';
import { LandingOverlay } from './components/ui/LandingOverlay';
import { LandmarkModal } from './components/ui/LandmarkModal';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { MiniMap } from './components/ui/MiniMap';
import { OnboardingTutorial } from './components/ui/OnboardingTutorial';
import { District } from './components/world/District';
import { BUILDINGS, type BuildingConfig, type BuildingId } from './data/buildings';
import { BuildingContentModal } from './features/buildings/BuildingContentModal';
import type { InteractiveTarget } from './features/interactions/InteractionRegistry';
import { InteractionPrompt } from './features/interactions/InteractionPrompt';
import { useNearbyInteraction } from './features/interactions/useNearbyInteraction';
import { INTERIOR_LAYOUTS } from './features/interiors/interiorLayouts';
import { GuidedTour } from './features/tour/GuidedTour';
import { TOUR_STOPS } from './features/tour/tourStops';
import { useBuildingInteraction } from './hooks/useBuildingInteraction';
import { createInitialCameraState, useCameraControls } from './hooks/useCamera';
import { createInitialPlayerState, usePlayerMovement } from './hooks/usePlayerMovement';

const QuickViewModal = lazy(() =>
  import('./components/portfolio/QuickViewModal').then((m) => ({ default: m.QuickViewModal }))
);

const TUTORIAL_STORAGE_KEY = 'district_tutorial_dismissed';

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

  // Interior & Modal State
  const [activeInteriorId, setActiveInteriorId] = useState<BuildingId | null>(null);
  const [sceneTransitioning, setSceneTransitioning] = useState(false);
  const [nearestTarget, setNearestTarget] = useState<InteractiveTarget | null>(null);
  const [focusedTarget, setFocusedTarget] = useState<InteractiveTarget | null>(null);
  const [modalBuilding, setModalBuilding] = useState<BuildingConfig | null>(null);
  const [activeLandmarkId, setActiveLandmarkId] = useState<string | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  // Onboarding & Guided Tour State
  const [showTutorial, setShowTutorial] = useState(false);
  const [isTourActive, setIsTourActive] = useState(false);
  const [tourStepIndex, setTourStepIndex] = useState(0);
  const [isTourPaused, setIsTourPaused] = useState(false);

  const playerStateRef = useRef(createInitialPlayerState());
  const cameraStateRef = useRef(createInitialCameraState(detectMobileViewport()));
  const playerGroupRef = useRef<THREE.Group | null>(null);
  const savedExteriorPoseRef = useRef<{ x: number; z: number; rotationY: number } | null>(null);

  useEffect(() => {
    const onResize = () => setIsMobile(detectMobileViewport());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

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

  const isOverlayModalOpen =
    Boolean(modalBuilding) || Boolean(activeLandmarkId) || isQuickViewOpen;

  const clearSelectionRef = useRef<() => void>(() => {});

  const {
    moveToPoint,
    navigateToBuilding,
    teleportPlayer,
    triggerCharacterAction,
    stepMovement,
  } = usePlayerMovement(
    playerStateRef,
    cameraStateRef,
    hasEntered && !isOverlayModalOpen && !sceneTransitioning,
    activeInteriorId,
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

  const enterBuildingInterior = useCallback(
    (buildingId: BuildingId) => {
      const building = BUILDINGS.find((b) => b.id === buildingId);
      const layout = INTERIOR_LAYOUTS[buildingId];
      if (!building || !layout) return;

      // Save exterior entry spot so exiting always restores cleanly
      savedExteriorPoseRef.current = {
        x: building.entryPoint[0],
        z: building.entryPoint[1],
        rotationY: building.rotationY,
      };

      triggerCharacterAction('entering', 600);
      clearSelection();
      setIsOverview(false);
      setIsTourActive(false);
      setNearestTarget(null);
      setSceneTransitioning(true);

      window.setTimeout(() => {
        setActiveInteriorId(buildingId);
        teleportPlayer(layout.spawn[0], layout.spawn[1], Math.PI);
        cameraStateRef.current.yaw = 0.16;
        cameraStateRef.current.pitch = 0.56;
        setSceneTransitioning(false);
      }, 170);
    },
    [clearSelection, teleportPlayer, triggerCharacterAction]
  );

  const exitBuildingInterior = useCallback(() => {
    if (!activeInteriorId) return;
    const fallbackBuilding = BUILDINGS.find((b) => b.id === activeInteriorId);
    const restore = savedExteriorPoseRef.current ?? {
      x: fallbackBuilding?.entryPoint[0] ?? 0,
      z: fallbackBuilding?.entryPoint[1] ?? 15.5,
      rotationY: fallbackBuilding?.rotationY ?? Math.PI,
    };

    setModalBuilding(null);
    setFocusedTarget(null);
    setNearestTarget(null);
    setSceneTransitioning(true);

    window.setTimeout(() => {
      setActiveInteriorId(null);
      teleportPlayer(restore.x, restore.z, restore.rotationY);
      cameraStateRef.current.yaw = 0.22;
      cameraStateRef.current.pitch = isMobile ? 0.68 : 0.62;
      setSceneTransitioning(false);
    }, 170);
  }, [activeInteriorId, isMobile, teleportPlayer]);

  const handleInteractTarget = useCallback(
    (target: InteractiveTarget) => {
      if (target.kind === 'building-entry' && target.buildingId) {
        enterBuildingInterior(target.buildingId);
        return;
      }
      if (target.kind === 'interior-exit') {
        exitBuildingInterior();
        return;
      }
      if (target.kind === 'landmark') {
        triggerCharacterAction('interacting', 550);
        setActiveLandmarkId(target.payloadId ?? 'welcome-monument');
        return;
      }

      // Interior interactive exhibit
      const bId = target.buildingId ?? activeInteriorId;
      const b = BUILDINGS.find((item) => item.id === bId) ?? null;
      if (b) {
        triggerCharacterAction('interacting', 600);
        setFocusedTarget(target);
        setModalBuilding(b);
      }
    },
    [activeInteriorId, enterBuildingInterior, exitBuildingInterior, triggerCharacterAction]
  );

  useNearbyInteraction({
    target: nearestTarget,
    enabled: hasEntered && !isOverlayModalOpen && !sceneTransitioning,
    onInteract: handleInteractTarget,
  });

  // Escape key returns from building inspection, overview, or active interior;
  // E key enters a framed building immediately even if still walking toward its doorway
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isOverlayModalOpen || sceneTransitioning) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === 'Escape') {
        if (activeInteriorId) {
          exitBuildingInterior();
        } else {
          clearSelection();
          setIsOverview(false);
        }
      } else if (
        e.key.toLowerCase() === 'e' &&
        !nearestTarget &&
        selectedBuilding &&
        !activeInteriorId
      ) {
        e.preventDefault();
        enterBuildingInterior(selectedBuilding.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeInteriorId,
    clearSelection,
    enterBuildingInterior,
    exitBuildingInterior,
    isOverlayModalOpen,
    nearestTarget,
    sceneTransitioning,
    selectedBuilding,
  ]);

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
    (id: BuildingId) => {
      setIsOverview(false);
      handleBuildingSelect(id);
    },
    [handleBuildingSelect]
  );

  const handleOpenSocialPlazaSummary = useCallback(() => {
    setIsOverview(false);
    const sp = BUILDINGS.find((b) => b.id === 'social-plaza') ?? null;
    if (sp) {
      setFocusedTarget(null);
      setModalBuilding(sp);
    }
  }, []);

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

  // Guided Tour orchestration
  const applyTourStop = useCallback(
    (idx: number) => {
      const stop = TOUR_STOPS[idx];
      if (!stop) return;
      setTourStepIndex(idx);
      setIsOverview(false);
      if (stop.buildingId) {
        handleBuildingSelect(stop.buildingId);
      } else {
        clearSelection();
        moveToPoint(stop.walkTo[0], stop.walkTo[1]);
      }
    },
    [clearSelection, handleBuildingSelect, moveToPoint]
  );

  const handleStartTour = useCallback(() => {
    if (activeInteriorId) exitBuildingInterior();
    setShowTutorial(false);
    setIsTourPaused(false);
    setIsTourActive(true);
    applyTourStop(0);
  }, [activeInteriorId, applyTourStop, exitBuildingInterior]);

  const handleEnterDistrict = useCallback(() => {
    setHasEntered(true);
    try {
      if (!window.sessionStorage.getItem(TUTORIAL_STORAGE_KEY)) {
        setShowTutorial(true);
      }
    } catch {
      setShowTutorial(true);
    }
  }, []);

  const handleDismissTutorial = useCallback(() => {
    setShowTutorial(false);
    try {
      window.sessionStorage.setItem(TUTORIAL_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const activeInteriorBuilding = activeInteriorId
    ? BUILDINGS.find((b) => b.id === activeInteriorId) ?? null
    : null;

  const focusedExhibitPos =
    modalBuilding && focusedTarget ? focusedTarget.position : null;

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative w-full h-full overflow-hidden bg-[#dbe7f3]">
        <District
          playerStateRef={playerStateRef}
          playerGroupRef={playerGroupRef}
          cameraStateRef={cameraStateRef}
          wasDragRef={wasDragGestureRef}
          hoveredBuildingId={hoveredId}
          selectedBuildingId={selectedId}
          activeInteriorId={activeInteriorId}
          nearestTargetId={nearestTarget?.id ?? null}
          focusedExhibitPos={focusedExhibitPos}
          hasEntered={hasEntered}
          interactionEnabled={hasEntered && !isOverlayModalOpen && !sceneTransitioning}
          isOverview={isOverview}
          isMobile={isMobile}
          stepMovement={stepMovement}
          onGroundClick={handleGroundClick}
          onBuildingHover={handleBuildingHover}
          onBuildingSelect={handleSelectBuilding}
          onNearestTargetChange={setNearestTarget}
          onInteractTarget={handleInteractTarget}
          onExitInterior={exitBuildingInterior}
          onWorldReady={handleWorldReady}
        />

        {/* Smooth Doorway Transition Curtain */}
        <div
          className={`fixed inset-0 z-35 pointer-events-none bg-[#e8edf3] transition-opacity duration-200 ${
            sceneTransitioning ? 'opacity-90' : 'opacity-0'
          }`}
        />

        <LoadingScreen visible={isLoading} progress={loadProgress} />

        <LandingOverlay
          visible={!isLoading && !hasEntered}
          onEnter={handleEnterDistrict}
          onOpenQuickView={() => {
            setShowTutorial(false);
            setIsQuickViewOpen(true);
          }}
          onStartTour={handleStartTour}
        />

        {hasEntered && (
          <>
            <DistrictHUD
              selectedBuildingId={selectedId}
              activeInteriorBuilding={activeInteriorBuilding}
              isOverview={isOverview}
              isTourActive={isTourActive}
              onToggleOverview={handleToggleOverview}
              onToggleTour={() => {
                if (isTourActive) {
                  setIsTourActive(false);
                } else {
                  handleStartTour();
                }
              }}
              onOpenQuickView={() => setIsQuickViewOpen(true)}
              onOpenSocialPlaza={handleOpenSocialPlazaSummary}
              onSelectDestination={handleSelectBuilding}
              onExitInterior={exitBuildingInterior}
              onResetView={handleResetView}
            />

            <OnboardingTutorial
              visible={showTutorial && !isTourActive && !isOverlayModalOpen && !activeInteriorId}
              isMobile={isMobile}
              onDismiss={handleDismissTutorial}
              onOpenQuickView={() => setIsQuickViewOpen(true)}
            />

            <GuidedTour
              isActive={isTourActive && !isOverlayModalOpen && !activeInteriorId}
              stepIndex={tourStepIndex}
              isPaused={isTourPaused}
              onStepChange={applyTourStop}
              onTogglePause={() => setIsTourPaused((p) => !p)}
              onEnterBuilding={(id) => enterBuildingInterior(id)}
              onExitTour={() => {
                setIsTourActive(false);
                clearSelection();
              }}
            />

            <BuildingTooltip
              building={hoveredBuilding}
              position={pointerPos}
              hidden={
                isMobile ||
                Boolean(selectedBuilding) ||
                Boolean(activeInteriorId) ||
                isOverlayModalOpen
              }
            />

            <BuildingPreview
              building={
                activeInteriorId || isOverlayModalOpen || isTourActive ? null : selectedBuilding
              }
              onEnterInterior={(b) => enterBuildingInterior(b.id)}
              onOpenSummary={(b) => {
                setFocusedTarget(null);
                setModalBuilding(b);
              }}
              onClose={clearSelection}
            />

            <InteractionPrompt
              target={nearestTarget}
              isMobile={isMobile}
              hidden={
                isOverlayModalOpen ||
                sceneTransitioning ||
                Boolean(selectedBuilding && nearestTarget?.kind === 'building-entry')
              }
              onTrigger={() => {
                if (nearestTarget) handleInteractTarget(nearestTarget);
              }}
            />

            {!activeInteriorId && (
              <MiniMap
                playerStateRef={playerStateRef}
                selectedBuildingId={selectedId}
                isMobile={isMobile}
                onSelectBuilding={handleSelectBuilding}
              />
            )}

            <ControlsGuide
              isMobile={isMobile}
              isInterior={Boolean(activeInteriorId)}
              playerStateRef={playerStateRef}
              onZoomDelta={handleZoomDelta}
              onExitInterior={exitBuildingInterior}
            />

            <BuildingContentModal
              building={modalBuilding}
              focusedTarget={focusedTarget}
              onClose={() => {
                setModalBuilding(null);
                setFocusedTarget(null);
              }}
            />

            <LandmarkModal
              landmarkId={activeLandmarkId}
              onClose={() => setActiveLandmarkId(null)}
              onStartTour={handleStartTour}
              onOpenQuickView={() => setIsQuickViewOpen(true)}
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
    </MotionConfig>
  );
}

export default App;
