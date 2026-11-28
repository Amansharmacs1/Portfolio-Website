import { Suspense, lazy } from 'react';
import { PortfolioModal } from '../../components/portfolio/PortfolioModal';
import type { BuildingConfig } from '../../data/buildings';
import type { InteractiveTarget } from '../interactions/InteractionRegistry';

const TechStoreContent = lazy(() =>
  import('./TechStoreContent').then((m) => ({ default: m.TechStoreContent }))
);
const ProjectShowroomContent = lazy(() =>
  import('./ProjectShowroomContent').then((m) => ({ default: m.ProjectShowroomContent }))
);
const HallOfFameContent = lazy(() =>
  import('./HallOfFameContent').then((m) => ({ default: m.HallOfFameContent }))
);
const OpenSourceHubContent = lazy(() =>
  import('./OpenSourceHubContent').then((m) => ({ default: m.OpenSourceHubContent }))
);
const ResearchLibraryContent = lazy(() =>
  import('./ResearchLibraryContent').then((m) => ({ default: m.ResearchLibraryContent }))
);
const CampusCornerContent = lazy(() =>
  import('./CampusCornerContent').then((m) => ({ default: m.CampusCornerContent }))
);
const SocialPlazaContent = lazy(() =>
  import('./SocialPlazaContent').then((m) => ({ default: m.SocialPlazaContent }))
);

interface BuildingContentModalProps {
  building: BuildingConfig | null;
  focusedTarget?: InteractiveTarget | null;
  onClose: () => void;
}

export function BuildingContentModal({
  building,
  focusedTarget = null,
  onClose,
}: BuildingContentModalProps) {
  const hallTab =
    focusedTarget?.kind === 'certificate-wall'
      ? 'certifications'
      : focusedTarget?.kind === 'leadership-board'
        ? 'leadership'
        : 'achievements';

  return (
    <PortfolioModal
      isOpen={Boolean(building)}
      title={building?.name ?? ''}
      subtitle={focusedTarget?.subtitle ?? building?.subtitle ?? ''}
      category={building?.category ?? ''}
      accentColor={building?.accentColor ?? '#0d9488'}
      onClose={onClose}
    >
      {building && (
        <Suspense
          fallback={
            <div className="py-12 text-center text-sm text-[#64748b]">
              Loading exhibition experience...
            </div>
          }
        >
          {building.id === 'tech-store' && (
            <TechStoreContent
              key={focusedTarget?.payloadId ?? 'all'}
              initialCategoryId={focusedTarget?.payloadId ?? null}
            />
          )}
          {building.id === 'project-showroom' && (
            <ProjectShowroomContent
              key={focusedTarget?.payloadId ?? 'floor'}
              initialProjectId={focusedTarget?.payloadId ?? null}
            />
          )}
          {building.id === 'hall-of-fame' && (
            <HallOfFameContent
              key={`${hallTab}-${focusedTarget?.payloadId ?? 'default'}`}
              initialTab={hallTab}
              initialAchievementId={
                focusedTarget?.kind === 'achievement-plaque'
                  ? focusedTarget.payloadId ?? null
                  : null
              }
            />
          )}
          {building.id === 'open-source-hub' && <OpenSourceHubContent />}
          {building.id === 'research-library' && <ResearchLibraryContent />}
          {building.id === 'campus-corner' && <CampusCornerContent />}
          {building.id === 'social-plaza' && <SocialPlazaContent />}
        </Suspense>
      )}
    </PortfolioModal>
  );
}
