import { useEffect, useState } from 'react';

/**
 * Tracks browser tab visibility so heavy 3D animation work pauses
 * when the page is hidden in a background tab.
 */
export function usePageVisibility(): boolean {
  const [isVisible, setIsVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );

  useEffect(() => {
    const onVisibilityChange = () => {
      setIsVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  return isVisible;
}
