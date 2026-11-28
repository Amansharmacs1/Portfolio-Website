import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import type { InteractiveTarget } from './InteractionRegistry';

interface InteractionPromptProps {
  target: InteractiveTarget | null;
  isMobile: boolean;
  hidden: boolean;
  onTrigger: () => void;
}

export function InteractionPrompt({
  target,
  isMobile,
  hidden,
  onTrigger,
}: InteractionPromptProps) {
  return (
    <AnimatePresence>
      {target && !hidden && (
        <motion.div
          key={target.id}
          initial={{ opacity: 0, y: 12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.96 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="fixed bottom-28 sm:bottom-20 left-1/2 -translate-x-1/2 z-30 pointer-events-auto"
        >
          <button
            type="button"
            onClick={onTrigger}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#172030]/95 hover:bg-[#0f172a] active:scale-95 text-white shadow-2xl border border-white/20 transition cursor-pointer"
          >
            {!isMobile ? (
              <kbd className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-white text-[#0f172a] font-mono-label text-xs font-extrabold shadow-xs">
                E
              </kbd>
            ) : (
              <Sparkles
                className="w-4 h-4 shrink-0"
                style={{ color: target.accentColor }}
              />
            )}

            <div className="text-left">
              <div className="text-xs sm:text-sm font-bold tracking-tight leading-tight">
                {isMobile ? `Tap to ${target.promptLabel}` : `Press E · ${target.promptLabel}`}
              </div>
              {target.subtitle && (
                <div className="text-[10px] text-slate-300 truncate max-w-[220px] sm:max-w-[280px]">
                  {target.subtitle}
                </div>
              )}
            </div>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
