import { Suspense, lazy } from 'react';
import type { BuildingId } from '../../data/buildings';
import type { InteractiveTarget } from '../interactions/InteractionRegistry';
import { InteriorLighting } from './InteriorLighting';
import { INTERIOR_LAYOUTS } from './interiorLayouts';

const ProjectShowroomInterior = lazy(() =>
  import('./ProjectShowroomInterior').then((m) => ({ default: m.ProjectShowroomInterior }))
);
const TechStoreInterior = lazy(() =>
  import('./TechStoreInterior').then((m) => ({ default: m.TechStoreInterior }))
);
const HallOfFameInterior = lazy(() =>
  import('./HallOfFameInterior').then((m) => ({ default: m.HallOfFameInterior }))
);
const OpenSourceHubInterior = lazy(() =>
  import('./OpenSourceHubInterior').then((m) => ({ default: m.OpenSourceHubInterior }))
);
const ResearchLibraryInterior = lazy(() =>
  import('./ResearchLibraryInterior').then((m) => ({ default: m.ResearchLibraryInterior }))
);
const CampusCornerInterior = lazy(() =>
  import('./CampusCornerInterior').then((m) => ({ default: m.CampusCornerInterior }))
);
const SocialPlazaInterior = lazy(() =>
  import('./SocialPlazaInterior').then((m) => ({ default: m.SocialPlazaInterior }))
);

interface InteriorSceneProps {
  buildingId: BuildingId;
  nearestTargetId: string | null;
  wasDragRef: React.MutableRefObject<boolean>;
  isMobile: boolean;
  onFloorClick: (x: number, z: number) => void;
  onInteractTarget: (target: InteractiveTarget) => void;
  onExit: () => void;
}

/**
 * Mounts and renders ONLY the currently entered building interior.
 */
export function InteriorScene({
  buildingId,
  nearestTargetId,
  wasDragRef,
  isMobile,
  onFloorClick,
  onInteractTarget,
  onExit,
}: InteriorSceneProps) {
  const layout = INTERIOR_LAYOUTS[buildingId];

  const sharedProps = {
    nearestTargetId,
    wasDragRef,
    isMobile,
    onFloorClick,
    onInteractTarget,
    onExit,
  };

  return (
    <>
      <InteriorLighting accentColor={layout.accentColor} isMobile={isMobile} />
      <Suspense fallback={null}>
        {buildingId === 'project-showroom' && <ProjectShowroomInterior {...sharedProps} />}
        {buildingId === 'tech-store' && <TechStoreInterior {...sharedProps} />}
        {buildingId === 'hall-of-fame' && <HallOfFameInterior {...sharedProps} />}
        {buildingId === 'open-source-hub' && <OpenSourceHubInterior {...sharedProps} />}
        {buildingId === 'research-library' && <ResearchLibraryInterior {...sharedProps} />}
        {buildingId === 'campus-corner' && <CampusCornerInterior {...sharedProps} />}
        {buildingId === 'social-plaza' && <SocialPlazaInterior {...sharedProps} />}
      </Suspense>
    </>
  );
}
