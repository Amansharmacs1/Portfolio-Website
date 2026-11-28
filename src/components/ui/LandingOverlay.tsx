import { AnimatePresence, motion } from 'framer-motion';
import { Compass } from 'lucide-react';

interface LandingOverlayProps {
  visible: boolean;
  onEnter: () => void;
}

export function LandingOverlay({ visible, onEnter }: LandingOverlayProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#0f172a]/25 backdrop-blur-[3px] px-5"
        >
          <motion.div
            initial={{ y: 18, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -14, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="max-w-lg w-full rounded-3xl bg-[#f8fafc]/92 backdrop-blur-xl border border-white/70 shadow-2xl px-8 py-9 sm:px-10 sm:py-11 text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0d9488]/10 text-[#0f766e] font-mono-label text-[11px] tracking-[0.18em] uppercase mb-5">
              <Compass className="w-3.5 h-3.5" />
              Interactive 3D Portfolio
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f172a]">
              AMAN SHARMA
            </h1>
            <p className="text-sm sm:text-base font-semibold tracking-[0.16em] uppercase text-[#475569] mt-1.5">
              Developer District
            </p>

            <p className="mt-5 text-sm sm:text-base text-[#334155] leading-relaxed">
              &ldquo;Explore my world of projects, technologies, and ideas.&rdquo;
            </p>

            <button
              type="button"
              onClick={onEnter}
              className="mt-7 inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#172030] hover:bg-[#0f172a] active:scale-[0.98] text-white font-semibold text-sm tracking-[0.1em] uppercase shadow-lg shadow-[#172030]/20 transition cursor-pointer"
            >
              ENTER DISTRICT
            </button>

            <p className="mt-5 font-mono-label text-[11px] text-[#64748b]">
              Click ground or use WASD to walk · Click any building to inspect
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
