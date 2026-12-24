import { BUILDINGS, type BuildingId } from '../../data/buildings';
import { Building } from './Building';
import { CampusCorner } from './CampusCorner';
import { HallOfFame } from './HallOfFame';
import { OpenSourceHub } from './OpenSourceHub';
import { ProjectShowroom } from './ProjectShowroom';
import { ResearchLibrary } from './ResearchLibrary';
import { SocialPlaza } from './SocialPlaza';
import { TechStore } from './TechStore';
import { UnderConstructionStore } from './UnderConstructionStore';

interface MarketplaceProps {
  hoveredBuildingId: BuildingId | null;
  selectedBuildingId: BuildingId | null;
  wasDragRef: React.MutableRefObject<boolean>;
  onHover: (id: BuildingId | null, clientX?: number, clientY?: number) => void;
  onSelect: (id: BuildingId) => void;
}

export function Marketplace({
  hoveredBuildingId,
  selectedBuildingId,
  wasDragRef,
  onHover,
  onSelect,
}: MarketplaceProps) {
  return (
    <group>
      {BUILDINGS.map((config) => {
        const isHovered = hoveredBuildingId === config.id;
        const isSelected = selectedBuildingId === config.id;
        const isHighlighted = isHovered || isSelected;

        return (
          <Building
            key={config.id}
            config={config}
            isHovered={isHovered}
            isSelected={isSelected}
            wasDragRef={wasDragRef}
            onHover={onHover}
            onSelect={onSelect}
          >
            {config.id === 'tech-store' && (
              <TechStore config={config} isHighlighted={isHighlighted} />
            )}
            {config.id === 'project-showroom' && (
              <ProjectShowroom config={config} isHighlighted={isHighlighted} />
            )}
            {config.id === 'hall-of-fame' && (
              <HallOfFame config={config} isHighlighted={isHighlighted} />
            )}
            {config.id === 'open-source-hub' && (
              <OpenSourceHub config={config} isHighlighted={isHighlighted} />
            )}
            {config.id === 'research-library' && (
              <ResearchLibrary config={config} isHighlighted={isHighlighted} />
            )}
            {config.id === 'campus-corner' && (
              <CampusCorner config={config} isHighlighted={isHighlighted} />
            )}
            {config.id === 'social-plaza' && (
              <SocialPlaza config={config} isHighlighted={isHighlighted} />
            )}
            {config.id === 'coming-soon' && (
              <UnderConstructionStore config={config} isHighlighted={isHighlighted} />
            )}
          </Building>
        );
      })}
    </group>
  );
}
