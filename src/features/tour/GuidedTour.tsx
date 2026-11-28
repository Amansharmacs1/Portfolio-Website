import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, DoorOpen, Pause, Play, X } from 'lucide-react';
import { useEffect } from 'react';
import type { BuildingId } from '../../data/buildings';
import { TOUR_STOPS, type TourStop } from './tourStops';

interface GuidedTourProps {
  isActive: boolean;
  stepIndex: number;
  isPaused: boolean;
  onStepChange: (nextIndex: number) => void;
  onTogglePause: () => void;
  onEnterBuilding: (id: BuildingId) => void;
  onExitTour: () => void;
}

export function GuidedTour({
  isActive,
  stepIndex,
  isPaused,
  onStepChange,
  onTogglePause,
  onEnterBuilding,
  onExitTour,
}: GuidedTourProps) {
  const stop: TourStop = TOUR_STOPS[stepIndex] ?? TOUR_STOPS[0];

  useEffect(() => {
    if (!isActive || isPaused) return;
    const timer = window.setTimeout(() => {
      if (stepIndex < TOUR_STOPS.length - 1) {
        onStepChange(stepIndex + 1);
      } else {
        onTogglePause();
      }
    }, 8500);
    return () => window.clearTimeout(timer);
  }, [isActive, isPaused, onStepChange, onTogglePause, stepIndex]);

  return (
    <AnimatePresence>
      {isActive && (
        <motion.aside
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.22 }}
          aria-label="Guided District Tour"
          className="fixed top-16 left-1/2 -translate-x-1/2 z-30 w-[94%] max-w-lg rounded-2xl bg-[#f8fafc]/95 backdrop-blur-xl border border-white/85 shadow-2xl overflow-hidden"
        >
          {/* Progress Bar */}
          <div className="h-1 w-full bg-slate-200">
            <div
              className="h-full bg-[#0d9488] transition-all duration-300"
              style={{ width: `${((stepIndex + 1) / TOUR_STOPS.length) * 100}%` }}
            />
          </div>

          <div className="px-4 py-3.5 sm:px-5 sm:py-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#0f766e]">
                  Guided Tour · Stop {stepIndex + 1} of {TOUR_STOPS.length}
                </span>
                <h3 className="text-base font-extrabold text-[#0f172a] truncate mt-0.5">
                  {stop.title}
                </h3>
                <p className="text-xs font-semibold text-[#475569] truncate">{stop.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onExitTour}
                aria-label="Exit Guided Tour"
                className="p-1.5 rounded-lg hover:bg-slate-200/80 text-[#475569] transition cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-[#334155] mt-2 leading-relaxed">
              {stop.narration}
            </p>

            <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={stepIndex === 0}
                  onClick={() => onStepChange(Math.max(0, stepIndex - 1))}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-[#0f172a] text-xs font-semibold transition cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={onTogglePause}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0f172a] text-xs font-semibold transition cursor-pointer"
                >
                  {isPaused ? (
                    <>
                      <Play className="w-3.5 h-3.5 text-[#0d9488]" />
                      Resume
                    </>
                  ) : (
                    <>
                      <Pause className="w-3.5 h-3.5 text-[#0d9488]" />
                      Pause
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (stepIndex < TOUR_STOPS.length - 1) {
                      onStepChange(stepIndex + 1);
                    } else {
                      onExitTour();
                    }
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#172030] hover:bg-[#0f172a] text-white text-xs font-semibold transition cursor-pointer"
                >
                  {stepIndex < TOUR_STOPS.length - 1 ? (
                    <>
                      Next
                      <ChevronRight className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    'Finish'
                  )}
                </button>
              </div>

              {stop.buildingId && (
                <button
                  type="button"
                  onClick={() => onEnterBuilding(stop.buildingId!)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs font-semibold transition cursor-pointer"
                >
                  <DoorOpen className="w-3.5 h-3.5" />
                  Enter
                </button>
              )}
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
