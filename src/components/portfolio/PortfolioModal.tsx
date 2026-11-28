import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';

interface PortfolioModalProps {
  isOpen: boolean;
  title: string;
  subtitle: string;
  category: string;
  accentColor: string;
  onClose: () => void;
  children: ReactNode;
}

export function PortfolioModal({
  isOpen,
  title,
  subtitle,
  category,
  accentColor,
  onClose,
  children,
}: PortfolioModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/55 backdrop-blur-sm p-2.5 sm:p-5"
          onClick={onClose}
        >
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            aria-label={title}
            className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl sm:rounded-3xl bg-[#f8fafc] border border-white/85 shadow-2xl overflow-hidden"
          >
            {/* Accent Header Bar */}
            <div className="h-1.5 w-full shrink-0" style={{ backgroundColor: accentColor }} />

            {/* Sticky Modal Header */}
            <div className="shrink-0 flex items-center justify-between gap-3 px-4 py-3.5 sm:px-7 sm:py-5 bg-white/90 border-b border-slate-200/80">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: accentColor }}
                  />
                  <span className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#64748b] truncate">
                    {category}
                  </span>
                </div>
                <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#0f172a] truncate mt-0.5">
                  {title}
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] truncate">{subtitle}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onClose}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#172030] hover:bg-[#0f172a] text-white text-xs font-semibold transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Return to District
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close panel"
                  className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#172030] transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body (touch-pan-y enables smooth mobile scrolling) */}
            <div className="flex-1 overflow-y-auto overscroll-contain touch-pan-y px-4 py-5 sm:px-7 sm:py-6">
              {children}
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
