import { AnimatePresence, motion } from 'framer-motion';
import { Layers } from 'lucide-react';

export type LoadingStage = 'initializing' | 'webgl' | 'ready';

interface LoadingScreenProps {
  visible: boolean;
  stage: LoadingStage;
  webglSupported: boolean;
  onOpenQuickView: () => void;
}

const STAGE_LABEL: Record<LoadingStage, string> = {
  initializing: 'Preparing portfolio data & district layout...',
  webgl: 'Initializing WebGL 3D renderer...',
  ready: 'District ready',
};

export function LoadingScreen({
  visible,
  stage,
  webglSupported,
  onOpenQuickView,
}: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#e8edf3] text-[#172030] px-6 text-center"
        >
          {/* Minimal animated architectural emblem */}
          <motion.div
            animate={{ rotate: [0, 90, 180, 270, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="w-12 h-12 mb-6 rounded-xl border-2 border-[#172030]/20 bg-white/80 shadow-sm flex items-center justify-center"
          >
            <div className="w-5 h-5 rounded-md bg-gradient-to-tr from-[#0d9488] to-[#3b82f6]" />
          </motion.div>

          <p className="font-mono-label text-[11px] tracking-[0.28em] uppercase text-[#475569] mb-2">
            AMAN&apos;S VIRTUAL WORLD
          </p>
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#172030] mb-5">
            {webglSupported
              ? STAGE_LABEL[stage]
              : '3D graphics are unavailable on this device'}
          </h2>

          {webglSupported ? (
            <div className="w-56 h-1.5 rounded-full bg-[#cbd5e1] overflow-hidden relative">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#0d9488] via-[#3b82f6] to-[#6366f1]"
                initial={{ x: '-60%', width: '55%' }}
                animate={
                  stage === 'ready'
                    ? { x: '0%', width: '100%' }
                    : { x: ['-60%', '120%'], width: '55%' }
                }
                transition={
                  stage === 'ready'
                    ? { duration: 0.25, ease: 'easeOut' }
                    : { duration: 1.25, repeat: Infinity, ease: 'easeInOut' }
                }
              />
            </div>
          ) : (
            <p className="text-xs sm:text-sm text-[#475569] max-w-md mb-4">
              You can still explore all projects, skills, publications, and credentials in Recruiter Quick View.
            </p>
          )}

          <button
            type="button"
            onClick={onOpenQuickView}
            className="mt-6 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/90 hover:bg-white border border-slate-200 shadow-sm text-xs font-semibold text-[#172030] transition cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#0d9488]" />
            <span>Open Quick View Instead</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
