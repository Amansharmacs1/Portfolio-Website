import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { PlayerRuntimeState } from '../../types/district';
import type { InteractiveTarget } from './InteractionRegistry';

interface InteractionManagerProps {
  playerStateRef: React.MutableRefObject<PlayerRuntimeState>;
  targets: InteractiveTarget[];
  enabled: boolean;
  onNearestChange: (target: InteractiveTarget | null) => void;
}

/**
 * Frame-efficient proximity detector. Only invokes React state callbacks
 * when the nearest valid interactive target ID actually changes.
 */
export function InteractionManager({
  playerStateRef,
  targets,
  enabled,
  onNearestChange,
}: InteractionManagerProps) {
  const activeIdRef = useRef<string | null>(null);

  useFrame(() => {
    if (!enabled) {
      if (activeIdRef.current !== null) {
        activeIdRef.current = null;
        onNearestChange(null);
      }
      return;
    }

    const px = playerStateRef.current.x;
    const pz = playerStateRef.current.z;

    let closest: InteractiveTarget | null = null;
    let closestDistSq = Infinity;

    for (let i = 0; i < targets.length; i++) {
      const t = targets[i];
      const dx = px - t.position[0];
      const dz = pz - t.position[2];
      const distSq = dx * dx + dz * dz;
      if (distSq <= t.radius * t.radius && distSq < closestDistSq) {
        closestDistSq = distSq;
        closest = t;
      }
    }

    const nextId = closest?.id ?? null;
    if (nextId !== activeIdRef.current) {
      activeIdRef.current = nextId;
      onNearestChange(closest);
    }
  });

  return null;
}
