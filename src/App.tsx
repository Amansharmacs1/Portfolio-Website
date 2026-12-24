import { MotionConfig } from 'framer-motion';
import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type * as THREE from 'three';
import { BuildingPreview } from './components/ui/BuildingPreview';
import { BuildingTooltip } from './components/ui/BuildingTooltip';
import { ControlsGuide } from './components/ui/ControlsGuide';
import { DistrictHUD } from './components/ui/DistrictHUD';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { LandingOverlay } from './components/ui/LandingOverlay';
import { LoadingScreen, type LoadingStage } from './components/ui/LoadingScreen';
import { MiniMap } from './components/ui/MiniMap';
import { BUILDINGS, type BuildingConfig, type BuildingId } from './data/buildings';
import type { InteractiveTarget } from './features/interactions/InteractionRegistry';
import { InteractionPrompt } from './features/interactions/InteractionPrompt';
import { useNearbyInteraction } from './features/interactions/useNearbyInteraction';
import { INTERIOR_LAYOUTS } from './features/interiors/interiorLayouts';
import { TOUR_STOPS } from './features/tour/tourStops';
import { useBuildingInteraction } from './hooks/useBuildingInteraction';
import { createInitialCameraState, useCameraControls } from './hooks/useCamera';
import { usePageVisibility } from './hooks/usePageVisibility';
import { createInitialPlayerState, usePlayerMovement } from './hooks/usePlayerMovement';
import {
  detectMobileViewport,
  detectQualityTier,
  getQualitySettings,
} from './utils/qualityProfile';

const District = lazy(() =>
  import('./components/world/District').then((m) => ({ default: m.District }))
);
const QuickViewModal = lazy(() =>
  import('./components/portfolio/QuickViewModal').then((m) => ({ default: m.QuickViewModal }))
);
const BuildingContentModal = lazy(() =>
  import('./features/buildings/BuildingContentModal').then((m) => ({
    default: m.BuildingContentModal,
  }))
);
const LandmarkModal = lazy(() =>
  import('./components/ui/LandmarkModal').then((m) => ({ default: m.LandmarkModal }))
);
const OnboardingTutorial = lazy(() =>
  import('./components/ui/OnboardingTutorial').then((m) => ({ default: m.OnboardingTutorial }))
);
const GuidedTour = lazy(() =>
  import('./features/tour/GuidedTour').then((m) => ({ default: m.GuidedTour }))
);

const TUTORIAL_STORAGE_KEY = 'district_tutorial_dismissed';

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function App() {
  const [isMobile, setIsMobile] = useState<boolean>(detectMobileViewport);
  const [qualityTier] = useState(detectQualityTier);
  const webglSupported = useMemo(checkWebGLSupport, []);
  const isPageVisible = usePageVisibility();

  const [isLoading, setIsLoading] = useState(true);
  const [loadingStage, setLoadingStage] = useState<LoadingStage>('initializing');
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
  const transitionTimerRef = useRef<number | null>(null);
  const loadTimerRef = useRef<number | null>(null);

  const quality = useMemo(
    () => getQualitySettings(qualityTier, isMobile),
    [qualityTier, isMobile]
  );

  useEffect(() => {
    const onResize = () => setIsMobile(detectMobileViewport());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    setLoadingStage('webgl');
    return () => {
      if (transitionTimerRef.current !== null) window.clearTimeout(transitionTimerRef.current);
      if (loadTimerRef.current !== null) window.clearTimeout(loadTimerRef.current);
    };
  }, []);

  const handleWorldReady = useCallback(() => {
    setLoadingStage('ready');
    if (loadTimerRef.current !== null) window.clearTimeout(loadTimerRef.current);
    loadTimerRef.current = window.setTimeout(() => setIsLoading(false), 220);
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
      if (sceneTransitioning) return;
      const building = BUILDINGS.find((b) => b.id === buildingId);
      if (!building) return;

      if (building.isUnderConstruction) {
        triggerCharacterAction('interacting', 500);
        setFocusedTarget(null);
        setModalBuilding(building);
        return;
      }

      const layout = INTERIOR_LAYOUTS[buildingId];
      if (!layout) return;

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

      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      transitionTimerRef.current = window.setTimeout(() => {
        setActiveInteriorId(buildingId);
        teleportPlayer(layout.spawn[0], layout.spawn[1], Math.PI);
        cameraStateRef.current.yaw = 0.16;
        cameraStateRef.current.pitch = 0.56;
        setSceneTransitioning(false);
        transitionTimerRef.current = null;
      }, 170);
    },
    [clearSelection, sceneTransitioning, teleportPlayer, triggerCharacterAction]
  );

  const exitBuildingInterior = useCallback(() => {
    if (!activeInteriorId || sceneTransitioning) return;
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

    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }
    transitionTimerRef.current = window.setTimeout(() => {
      setActiveInteriorId(null);
      teleportPlayer(restore.x, restore.z, restore.rotationY);
      cameraStateRef.current.yaw = 0.22;
      cameraStateRef.current.pitch = isMobile ? 0.68 : 0.62;
      setSceneTransitioning(false);
      transitionTimerRef.current = null;
    }, 170);
  }, [activeInteriorId, isMobile, sceneTransitioning, teleportPlayer]);

  const handleInteractTarget = useCallback(
    (target: InteractiveTarget) => {
      if (sceneTransitioning) return;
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
    [
      activeInteriorId,
      enterBuildingInterior,
      exitBuildingInterior,
      sceneTransitioning,
      triggerCharacterAction,
    ]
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

  const handleOpenQuickViewFromLoading = useCallback(() => {
    setIsLoading(false);
    setHasEntered(true);
    setShowTutorial(false);
    setIsQuickViewOpen(true);
  }, []);

  const activeInteriorBuilding = activeInteriorId
    ? BUILDINGS.find((b) => b.id === activeInteriorId) ?? null
    : null;

  const focusedExhibitPos =
    modalBuilding && focusedTarget ? focusedTarget.position : null;

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative w-full h-full overflow-hidden bg-[#dbe7f3]">
        <ErrorBoundary
          scope="Aman's Virtual World"
          fallbackActionLabel={activeInteriorId ? 'Exit to District' : 'Reload 3D World'}
          onFallbackAction={() => {
            if (activeInteriorId) {
              setActiveInteriorId(null);
              setSceneTransitioning(false);
            }
          }}
          onQuickView={() => {
            setIsLoading(false);
            setHasEntered(true);
            setIsQuickViewOpen(true);
          }}
        >
          {webglSupported && (
            <Suspense fallback={null}>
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
                quality={quality}
                isPageVisible={isPageVisible}
                stepMovement={stepMovement}
                onGroundClick={handleGroundClick}
                onBuildingHover={handleBuildingHover}
                onBuildingSelect={handleSelectBuilding}
                onNearestTargetChange={setNearestTarget}
                onInteractTarget={handleInteractTarget}
                onExitInterior={exitBuildingInterior}
                onOpenQuickView={() => setIsQuickViewOpen(true)}
                onWorldReady={handleWorldReady}
              />
            </Suspense>
          )}
        </ErrorBoundary>

        {/* Smooth Doorway Transition Curtain */}
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-35 pointer-events-none bg-[#e8edf3] transition-opacity duration-200 ${
            sceneTransitioning ? 'opacity-90' : 'opacity-0'
          }`}
        />

        <LoadingScreen
          visible={isLoading}
          stage={loadingStage}
          webglSupported={webglSupported}
          onOpenQuickView={handleOpenQuickViewFromLoading}
        />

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

            <Suspense fallback={null}>
              <OnboardingTutorial
                visible={showTutorial && !isTourActive && !isOverlayModalOpen && !activeInteriorId}
                isMobile={isMobile}
                onDismiss={handleDismissTutorial}
                onOpenQuickView={() => setIsQuickViewOpen(true)}
              />
            </Suspense>

            <Suspense fallback={null}>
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
            </Suspense>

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

            <Suspense fallback={null}>
              <BuildingContentModal
                building={modalBuilding}
                focusedTarget={focusedTarget}
                onClose={() => {
                  setModalBuilding(null);
                  setFocusedTarget(null);
                }}
              />
            </Suspense>

            <Suspense fallback={null}>
              <LandmarkModal
                landmarkId={activeLandmarkId}
                onClose={() => setActiveLandmarkId(null)}
                onStartTour={handleStartTour}
                onOpenQuickView={() => setIsQuickViewOpen(true)}
              />
            </Suspense>

            <ErrorBoundary
              scope="Quick View"
              fallbackActionLabel="Close Quick View"
              onFallbackAction={() => setIsQuickViewOpen(false)}
            >
              <Suspense fallback={null}>
                <QuickViewModal
                  isOpen={isQuickViewOpen}
                  onClose={() => setIsQuickViewOpen(false)}
                />
              </Suspense>
            </ErrorBoundary>
          </>
        )}
      </main>
    </MotionConfig>
  );
}

export default App;
