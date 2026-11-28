import { AnimatePresence, motion } from 'framer-motion';

interface LoadingScreenProps {
  visible: boolean;
  progress: number;
}

export function LoadingScreen({ visible, progress }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#e8edf3] text-[#172030] px-6"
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
            AMAN&apos;S DEVELOPER DISTRICT
          </p>
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#172030] mb-5">
            Loading the world...
          </h2>

          <div className="w-56 h-1.5 rounded-full bg-[#cbd5e1] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#0d9488] via-[#3b82f6] to-[#6366f1]"
              initial={{ width: '0%' }}
              animate={{ width: `${Math.min(100, Math.max(8, progress))}%` }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            />
          </div>
          <span className="font-mono-label text-[11px] text-[#64748b] mt-2.5">
            {Math.round(progress)}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
