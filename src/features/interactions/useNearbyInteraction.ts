import { useEffect } from 'react';
import type { InteractiveTarget } from './InteractionRegistry';

interface UseNearbyInteractionOptions {
  target: InteractiveTarget | null;
  enabled: boolean;
  onInteract: (target: InteractiveTarget) => void;
}

/**
 * Binds keyboard 'E' and 'Enter' (when focused on canvas) to trigger the active nearby target.
 */
export function useNearbyInteraction({
  target,
  enabled,
  onInteract,
}: UseNearbyInteractionOptions) {
  useEffect(() => {
    if (!enabled || !target) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLButtonElement ||
        e.target instanceof HTMLAnchorElement
      ) {
        return;
      }
      if (e.key.toLowerCase() === 'e') {
        e.preventDefault();
        onInteract(target);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enabled, onInteract, target]);
}
