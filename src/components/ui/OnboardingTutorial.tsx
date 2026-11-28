import { AnimatePresence, motion } from 'framer-motion';
import { Compass, X } from 'lucide-react';

interface OnboardingTutorialProps {
  visible: boolean;
  isMobile: boolean;
  onDismiss: () => void;
  onOpenQuickView: () => void;
}

export function OnboardingTutorial({
  visible,
  isMobile,
  onDismiss,
  onOpenQuickView,
}: OnboardingTutorialProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.22 }}
          aria-label="District Exploration Tips"
          className="fixed top-16 left-3.5 z-20 w-[86%] max-w-xs rounded-2xl bg-[#f8fafc]/95 backdrop-blur-xl border border-white/85 shadow-xl p-4"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f766e]">
              <Compass className="w-3.5 h-3.5" />
              <span>District Guide</span>
            </div>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss guide"
              className="p-1 rounded-lg hover:bg-slate-200/70 text-[#64748b] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <ul className="mt-2.5 space-y-1.5 text-xs text-[#334155]">
            <li>
              • <strong>Move:</strong>{' '}
              {isMobile ? 'Use the bottom-left joystick or tap ground' : 'WASD / Arrow keys or click ground'}
            </li>
            <li>
              • <strong>Enter Buildings:</strong> Walk to any entrance and{' '}
              {isMobile ? 'tap the prompt button' : 'press E (or click building)'}
            </li>
            <li>
              • <strong>Inside:</strong> Walk up to booths & exhibits to inspect details; press{' '}
              <strong>ESC</strong> or use the exit mat to return.
            </li>
          </ul>

          <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                onDismiss();
                onOpenQuickView();
              }}
              className="text-xs font-semibold text-[#0f766e] hover:underline cursor-pointer"
            >
              Prefer Quick View?
            </button>
            <button
              type="button"
              onClick={onDismiss}
              className="px-3 py-1 rounded-lg bg-[#172030] text-white text-xs font-semibold cursor-pointer"
            >
              Got it
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
