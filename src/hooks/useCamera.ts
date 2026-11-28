import { useEffect, useRef } from 'react';
import type { CameraRuntimeState } from '../types/district';

export const DEFAULT_CAMERA_STATE: CameraRuntimeState = {
  yaw: 0.22,
  pitch: 0.64,
  distance: 27,
  isDragging: false,
};

export function createInitialCameraState(isMobile: boolean): CameraRuntimeState {
  return {
    yaw: 0.22,
    pitch: isMobile ? 0.68 : 0.62,
    distance: isMobile ? 31 : 27,
    isDragging: false,
  };
}

export function useCameraControls(
  cameraStateRef: React.MutableRefObject<CameraRuntimeState>,
  enabled: boolean
) {
  const dragOriginRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const wasDragGestureRef = useRef(false);

  useEffect(() => {
    const dom = document.getElementById('district-canvas-wrapper');
    if (!dom || !enabled) return;

    const handlePointerDown = (e: PointerEvent) => {
      // Ignore secondary touches if already dragging; allow left, right, or middle drag
      if (e.pointerType === 'touch' && !e.isPrimary) return;
      dragOriginRef.current = { x: e.clientX, y: e.clientY, moved: false };
      cameraStateRef.current.isDragging = false;
      wasDragGestureRef.current = false;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!dragOriginRef.current) return;
      const dx = e.clientX - dragOriginRef.current.x;
      const dy = e.clientY - dragOriginRef.current.y;

      if (!dragOriginRef.current.moved && Math.hypot(dx, dy) > 6) {
        dragOriginRef.current.moved = true;
        cameraStateRef.current.isDragging = true;
        wasDragGestureRef.current = true;
      }

      if (dragOriginRef.current.moved) {
        cameraStateRef.current.yaw -= dx * 0.0055;
        cameraStateRef.current.pitch = Math.max(
          0.36,
          Math.min(1.02, cameraStateRef.current.pitch + dy * 0.004)
        );
        dragOriginRef.current.x = e.clientX;
        dragOriginRef.current.y = e.clientY;
      }
    };

    const handlePointerUp = () => {
      dragOriginRef.current = null;
      cameraStateRef.current.isDragging = false;
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const next = cameraStateRef.current.distance + e.deltaY * 0.018;
      cameraStateRef.current.distance = Math.max(14, Math.min(44, next));
    };

    const handleContextMenu = (e: MouseEvent) => {
      if (wasDragGestureRef.current) {
        e.preventDefault();
      }
    };

    dom.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    dom.addEventListener('wheel', handleWheel, { passive: false });
    dom.addEventListener('contextmenu', handleContextMenu);

    return () => {
      dom.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      dom.removeEventListener('wheel', handleWheel);
      dom.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [cameraStateRef, enabled]);

  return {
    wasDragGestureRef,
  };
}
