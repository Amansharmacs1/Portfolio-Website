import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, FileText, RefreshCw, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PERSONAL_PROFILE } from '../../data/socialLinks';
import { SafeImage } from '../ui/SafeImage';

interface QuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Renders the authentic live portfolio website (https://amansharma.space)
 * inside an isolated full-viewport frame with a clean Return to 3D District bar.
 * Verified via HTTP headers: GitHub Pages serves amansharma.space without
 * X-Frame-Options or frame-ancestors restrictions.
 */
export function QuickViewModal({ isOpen, onClose }: QuickViewModalProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [slowNotice, setSlowNotice] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setIframeLoaded(false);
      setSlowNotice(false);
      return;
    }
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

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
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || iframeLoaded) {
      setSlowNotice(false);
      return;
    }
    const timer = window.setTimeout(() => setSlowNotice(true), 5500);
    return () => window.clearTimeout(timer);
  }, [isOpen, iframeLoaded, reloadNonce]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#0f172a]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          {/* Minimal Return & Action Header */}
          <header className="shrink-0 h-13 px-3 sm:px-5 bg-[#0f172a] border-b border-white/10 text-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <SafeImage
                src={PERSONAL_PROFILE.logoUrl}
                alt="Aman Sharma Logo"
                loading="eager"
                className="w-7 h-7 rounded-md object-cover border border-white/15 shrink-0"
              />
              <div className="min-w-0">
                <h2
                  id="quick-view-title"
                  className="text-xs sm:text-sm font-bold tracking-tight truncate"
                >
                  Aman Sharma — Original Portfolio
                </h2>
                <div className="font-mono-label text-[10px] text-teal-300 truncate">
                  {PERSONAL_PROFILE.portfolioUrl.startsWith('http')
                    ? PERSONAL_PROFILE.portfolioUrl
                    : 'amansharma.space/classic'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIframeLoaded(false);
                  setSlowNotice(false);
                  setReloadNonce((n) => n + 1);
                }}
                aria-label="Reload portfolio"
                title="Reload portfolio"
                className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/10 hover:bg-white/15 text-slate-200 transition cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>

              <a
                href={PERSONAL_PROFILE.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition"
              >
                <FileText className="w-3.5 h-3.5 text-teal-300" />
                <span>Resume PDF</span>
              </a>

              <a
                href={PERSONAL_PROFILE.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open amansharma.space in a new tab"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition"
              >
                <span className="hidden md:inline">Open Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Return to 3D District"
                className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-lg bg-[#14b8a6] hover:bg-[#0d9488] text-[#0f172a] text-xs font-bold transition cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 hidden sm:inline" />
                <span className="hidden sm:inline">Return to 3D District</span>
                <X className="w-4 h-4 sm:hidden" />
              </button>
            </div>
          </header>

          {/* Live Portfolio Iframe */}
          <div className="relative flex-1 bg-white overflow-hidden touch-pan-y">
            {!iframeLoaded && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-50 text-[#0f172a] px-6 text-center">
                <div className="w-8 h-8 rounded-full border-2 border-[#0d9488] border-t-transparent animate-spin mb-3" />
                <p className="text-sm font-semibold">
                  {slowNotice
                    ? 'Still waiting for classic portfolio view...'
                    : 'Loading original portfolio...'}
                </p>
                <p className="text-xs text-slate-600 mt-1 max-w-md">
                  You can also open the original portfolio page or Resume PDF in a dedicated browser tab.
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <a
                    href={PERSONAL_PROFILE.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#172030] text-white text-xs font-semibold"
                  >
                    Open Original Portfolio
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={PERSONAL_PROFILE.resumePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-[#0f172a] text-xs font-semibold"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#0d9488]" />
                    Resume PDF
                  </a>
                </div>
              </div>
            )}

            <iframe
              key={reloadNonce}
              src={PERSONAL_PROFILE.portfolioUrl}
              title="Aman Sharma — Full Stack Developer Portfolio (amansharma.space)"
              onLoad={() => setIframeLoaded(true)}
              className="w-full h-full border-0 block"
              allow="clipboard-write; fullscreen"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
