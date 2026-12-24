import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, BookOpen, DoorOpen, HardHat } from 'lucide-react';
import type { BuildingConfig } from '../../data/buildings';

interface BuildingPreviewProps {
  building: BuildingConfig | null;
  onEnterInterior: (building: BuildingConfig) => void;
  onOpenSummary: (building: BuildingConfig) => void;
  onClose: () => void;
}

export function BuildingPreview({
  building,
  onEnterInterior,
  onOpenSummary,
  onClose,
}: BuildingPreviewProps) {
  return (
    <AnimatePresence mode="wait">
      {building && (
        <motion.div
          key={building.id}
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.98 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          className="fixed bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2 z-30 w-[92%] max-w-md rounded-2xl bg-[#f8fafc]/95 backdrop-blur-xl border border-white/85 shadow-2xl overflow-hidden"
        >
          <div
            className="h-1.5 w-full"
            style={{ backgroundColor: building.accentColor }}
          />
          <div className="px-5 py-4 sm:px-6 sm:py-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: building.accentColor }}
                  />
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#64748b]">
                    {building.category}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0f172a] mt-1">
                  {building.signText}
                </h3>
                <p className="text-sm font-semibold text-[#334155]">
                  &ldquo;{building.subtitle}&rdquo;
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-200/80 hover:bg-slate-200 active:scale-95 text-[#172030] text-xs font-semibold transition cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Return
              </button>
            </div>

            <p className="mt-2.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
              {building.description}
            </p>

            <div className="mt-4 pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {building.isUnderConstruction ? (
                  <button
                    type="button"
                    onClick={() => onOpenSummary(building)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#172030] hover:bg-[#0f172a] active:scale-[0.98] text-white text-xs font-semibold shadow-sm transition cursor-pointer"
                  >
                    <HardHat className="w-3.5 h-3.5 text-yellow-400" />
                    <span>Check Progress</span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => onEnterInterior(building)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#172030] hover:bg-[#0f172a] active:scale-[0.98] text-white text-xs font-semibold shadow-sm transition cursor-pointer"
                    >
                      <DoorOpen className="w-3.5 h-3.5 text-teal-300" />
                      <span>Enter {building.name}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenSummary(building)}
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-[#172030] text-xs font-semibold transition cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[#0d9488]" />
                      <span>Quick Summary</span>
                    </button>
                  </>
                )}
              </div>

              <span className="font-mono-label text-[10px] text-[#64748b] hidden sm:inline">
                {building.isUnderConstruction ? 'E to peek · ESC' : 'E to enter · ESC'}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
