import { AnimatePresence, motion } from 'framer-motion';
import type { BuildingConfig } from '../../data/buildings';

interface BuildingTooltipProps {
  building: BuildingConfig | null;
  position: { x: number; y: number };
  hidden: boolean;
}

export function BuildingTooltip({ building, position, hidden }: BuildingTooltipProps) {
  return (
    <AnimatePresence>
      {building && !hidden && (
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 4 }}
          transition={{ duration: 0.14 }}
          style={{
            left: Math.min(window.innerWidth - 240, Math.max(12, position.x + 14)),
            top: Math.max(12, position.y - 62),
            borderLeftColor: building.accentColor,
          }}
          className="fixed z-30 pointer-events-none rounded-xl bg-[#172030]/94 backdrop-blur-md text-white px-3.5 py-2.5 shadow-2xl border border-white/15 border-l-4 min-w-[192px]"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold tracking-wider uppercase">{building.signText}</span>
            <span className="font-mono-label text-[9px] uppercase tracking-wider text-slate-400">
              {building.mapLabel}
            </span>
          </div>
          <p className="text-[11px] text-slate-300 mt-0.5">{building.subtitle}</p>
          <p className="font-mono-label text-[10px] text-teal-300 mt-1">Click to inspect →</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
