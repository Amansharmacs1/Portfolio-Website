import { AnimatePresence, motion } from 'framer-motion';
import { Compass, Layers, Navigation, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { PERSONAL_PROFILE } from '../../data/socialLinks';

interface LandmarkModalProps {
  landmarkId: string | null;
  onClose: () => void;
  onStartTour: () => void;
  onOpenQuickView: () => void;
}

export function LandmarkModal({
  landmarkId,
  onClose,
  onStartTour,
  onOpenQuickView,
}: LandmarkModalProps) {
  const isWelcome = landmarkId === 'welcome-monument';
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!landmarkId) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown, true);
      previousFocusRef.current?.focus?.();
    };
  }, [landmarkId, onClose]);

  return (
    <AnimatePresence>
      {landmarkId && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#0f172a]/40 backdrop-blur-[2px] px-4"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="landmark-modal-title"
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-[#f8fafc] border border-white/85 shadow-2xl overflow-hidden"
          >
            <div className="h-1.5 w-full bg-[#14b8a6]" />
            <div className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#0f766e]">
                    District Landmark
                  </span>
                  <h3
                    id="landmark-modal-title"
                    className="text-lg sm:text-xl font-extrabold text-[#0f172a] mt-0.5"
                  >
                    {isWelcome ? "Aman's Virtual World" : 'Central Plaza Fountain'}
                  </h3>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close landmark dialog"
                  className="p-1.5 rounded-lg hover:bg-slate-200/80 text-[#475569] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-[#334155] leading-relaxed mt-3">
                {isWelcome
                  ? `${PERSONAL_PROFILE.about}`
                  : 'The Central Plaza anchors the district: Project Showroom (NE), Tech Store (NW), Open Source Hub (N), Hall of Fame (W), Research Library (E), Campus Corner (SW), Social Plaza (SE), and a brand-new store under construction in the NW corner!'}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartTour();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#172030] hover:bg-[#0f172a] text-white text-xs font-semibold cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5 text-teal-300" />
                  Take Guided Tour
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenQuickView();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0f172a] text-xs font-semibold cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5 text-[#0d9488]" />
                  Quick View
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-[#475569] text-xs font-semibold cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5" />
                  Keep Walking
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
