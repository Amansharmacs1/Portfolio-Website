import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, MapPin, Navigation } from 'lucide-react';
import { BUILDINGS, type BuildingId } from '../../data/buildings';

interface DistrictNavigationProps {
  isOpen: boolean;
  selectedBuildingId: BuildingId | null;
  onToggle: () => void;
  onSelectDestination: (id: BuildingId) => void;
}

export function DistrictNavigation({
  isOpen,
  selectedBuildingId,
  onToggle,
  onSelectDestination,
}: DistrictNavigationProps) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#f8fafc]/90 hover:bg-white backdrop-blur-md border border-white/80 shadow-sm text-xs sm:text-sm font-semibold text-[#172030] transition cursor-pointer"
      >
        <Navigation className="w-3.5 h-3.5 text-[#0d9488]" />
        <span>Explore</span>
        {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 mt-2 w-64 rounded-2xl bg-[#f8fafc]/95 backdrop-blur-xl border border-white/85 shadow-xl p-2 z-30"
          >
            <div className="px-2.5 py-1.5 font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#64748b]">
              District Destinations
            </div>
            <div className="flex flex-col gap-0.5">
              {BUILDINGS.map((b) => {
                const active = selectedBuildingId === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => onSelectDestination(b.id)}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left text-xs transition cursor-pointer ${
                      active
                        ? 'bg-[#172030] text-white'
                        : 'hover:bg-slate-200/70 text-[#1e293b]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: b.accentColor }}
                      />
                      <div className="truncate">
                        <div className="font-semibold truncate">{b.name}</div>
                        <div
                          className={`text-[10px] truncate ${
                            active ? 'text-slate-300' : 'text-[#64748b]'
                          }`}
                        >
                          {b.subtitle}
                        </div>
                      </div>
                    </div>
                    <MapPin
                      className={`w-3.5 h-3.5 shrink-0 ${
                        active ? 'text-teal-300' : 'text-slate-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
