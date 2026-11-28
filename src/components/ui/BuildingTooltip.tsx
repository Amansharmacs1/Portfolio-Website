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
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.14 }}
          style={{
            left: Math.min(window.innerWidth - 230, Math.max(12, position.x + 14)),
            top: Math.max(12, position.y - 54),
          }}
          className="fixed z-30 pointer-events-none rounded-xl bg-[#172030]/92 backdrop-blur-md text-white px-3.5 py-2.5 shadow-xl border border-white/15 min-w-[180px]"
        >
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: building.accentColor }}
            />
            <span className="text-xs font-bold tracking-wider uppercase">{building.signText}</span>
          </div>
          <p className="text-[11px] text-slate-300 mt-0.5">{building.subtitle}</p>
          <p className="font-mono-label text-[10px] text-teal-300 mt-1">Click to inspect</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
