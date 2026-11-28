import { useRef } from 'react';
import type { PlayerRuntimeState } from '../../types/district';

interface ControlsGuideProps {
  isMobile: boolean;
  isInterior: boolean;
  playerStateRef: React.MutableRefObject<PlayerRuntimeState>;
  onZoomDelta: (delta: number) => void;
  onExitInterior?: () => void;
}

export function ControlsGuide({
  isMobile,
  isInterior,
  playerStateRef,
  onZoomDelta,
  onExitInterior,
}: ControlsGuideProps) {
  const padRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);
  const activePointerRef = useRef<number | null>(null);

  const updateJoystick = (clientX: number, clientY: number) => {
    const pad = padRef.current;
    if (!pad) return;
    const rect = pad.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width / 2 - 14;

    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }

    if (knobRef.current) {
      knobRef.current.style.transform = `translate(${dx}px, ${dy}px)`;
    }

    playerStateRef.current.joystickX = dx / maxR;
    playerStateRef.current.joystickY = dy / maxR;
  };

  const resetJoystick = () => {
    activePointerRef.current = null;
    if (knobRef.current) {
      knobRef.current.style.transform = 'translate(0px, 0px)';
    }
    playerStateRef.current.joystickX = 0;
    playerStateRef.current.joystickY = 0;
  };

  if (isMobile) {
    return (
      <>
        {/* Virtual Thumbstick on bottom-left */}
        <div
          ref={padRef}
          onPointerDown={(e) => {
            e.stopPropagation();
            activePointerRef.current = e.pointerId;
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            updateJoystick(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (activePointerRef.current !== e.pointerId) return;
            updateJoystick(e.clientX, e.clientY);
          }}
          onPointerUp={(e) => {
            if (activePointerRef.current === e.pointerId) resetJoystick();
          }}
          onPointerCancel={resetJoystick}
          className="fixed bottom-5 left-4 z-20 w-24 h-24 rounded-full bg-white/75 backdrop-blur-md border border-slate-300/80 shadow-lg flex items-center justify-center touch-none"
          aria-label="Movement Joystick"
        >
          <div
            ref={knobRef}
            className="w-10 h-10 rounded-full bg-[#172030]/90 shadow-md border border-white/40 pointer-events-none"
          />
        </div>

        {/* Mobile Zoom & Interior Exit Controls */}
        <div className="fixed bottom-5 left-32 z-20 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => onZoomDelta(-4)}
            className="w-9 h-9 rounded-xl bg-white/85 backdrop-blur-md border border-slate-200 shadow text-[#172030] font-bold text-base active:scale-95"
            aria-label="Zoom In"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => onZoomDelta(4)}
            className="w-9 h-9 rounded-xl bg-white/85 backdrop-blur-md border border-slate-200 shadow text-[#172030] font-bold text-base active:scale-95"
            aria-label="Zoom Out"
          >
            -
          </button>
        </div>

        {isInterior && onExitInterior && (
          <button
            type="button"
            onClick={onExitInterior}
            className="fixed bottom-5 right-4 z-20 px-4 py-2.5 rounded-xl bg-[#172030] text-white text-xs font-semibold shadow-lg active:scale-95"
          >
            Exit Building
          </button>
        )}
      </>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 z-20 pointer-events-none hidden sm:flex items-center gap-3 px-4 py-2 rounded-xl bg-[#f8fafc]/85 backdrop-blur-md border border-white/75 shadow-sm text-[11px] text-[#334155]">
      <span className="font-mono-label">
        <strong className="text-[#0f172a]">MOVE</strong> — WASD / ARROWS
      </span>
      <span className="text-slate-300">·</span>
      <span className="font-mono-label">
        <strong className="text-[#0f172a]">INTERACT</strong> — E
      </span>
      <span className="text-slate-300">·</span>
      <span className="font-mono-label">
        <strong className="text-[#0f172a]">LOOK</strong> — MOUSE
      </span>
      <span className="text-slate-300">·</span>
      <span className="font-mono-label">
        <strong className="text-[#0f172a]">ZOOM</strong> — SCROLL
      </span>
      {isInterior && (
        <>
          <span className="text-slate-300">·</span>
          <span className="font-mono-label">
            <strong className="text-[#0f172a]">EXIT</strong> — ESC
          </span>
        </>
      )}
    </div>
  );
}
