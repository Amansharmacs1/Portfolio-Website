import { useCallback, useEffect, useState } from 'react';
import { BUILDINGS, type BuildingConfig, type BuildingId } from '../data/buildings';

export function useBuildingInteraction(
  onNavigateToBuilding?: (id: BuildingId) => void
) {
  const [hoveredId, setHoveredId] = useState<BuildingId | null>(null);
  const [selectedId, setSelectedId] = useState<BuildingId | null>(null);
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    document.body.style.cursor = hoveredId ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hoveredId]);

  const handleBuildingHover = useCallback(
    (id: BuildingId | null, clientX?: number, clientY?: number) => {
      setHoveredId(id);
      if (id && clientX !== undefined && clientY !== undefined) {
        setPointerPos({ x: clientX, y: clientY });
      }
    },
    []
  );

  const handleBuildingSelect = useCallback(
    (id: BuildingId) => {
      setSelectedId(id);
      onNavigateToBuilding?.(id);
    },
    [onNavigateToBuilding]
  );

  const clearSelection = useCallback(() => {
    setSelectedId(null);
  }, []);

  const hoveredBuilding: BuildingConfig | null = hoveredId
    ? BUILDINGS.find((b) => b.id === hoveredId) ?? null
    : null;

  const selectedBuilding: BuildingConfig | null = selectedId
    ? BUILDINGS.find((b) => b.id === selectedId) ?? null
    : null;

  return {
    hoveredId,
    selectedId,
    hoveredBuilding,
    selectedBuilding,
    pointerPos,
    handleBuildingHover,
    handleBuildingSelect,
    clearSelection,
  };
}
