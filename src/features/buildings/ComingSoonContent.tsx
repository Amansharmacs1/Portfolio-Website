import { Flame, Hammer, HardHat, Sparkles } from 'lucide-react';

const CONSTRUCTION_MILESTONES = [
  { label: 'Site Survey & Foundation', status: 'Complete', progress: 100 },
  { label: 'Brickwork & Steel Framing', status: 'In Progress', progress: 65 },
  { label: 'Interior Lab & Displays', status: 'Queued', progress: 15 },
  { label: 'Grand Opening', status: 'Coming Soon', progress: 0 },
];

export function ComingSoonContent() {
  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-[#0f172a] text-white p-6 sm:p-7 border border-yellow-400/30">
        <div
          aria-hidden="true"
          className="h-2 w-full absolute top-0 left-0 right-0"
          style={{
            backgroundImage:
              'repeating-linear-gradient(-45deg, #facc15 0, #facc15 14px, #0f172a 14px, #0f172a 28px)',
          }}
        />
        <div className="flex flex-wrap items-center gap-2 mt-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-yellow-400/15 border border-yellow-400/40 text-yellow-300 font-mono-label text-[10px] uppercase tracking-[0.14em]">
            <HardHat className="w-3.5 h-3.5" />
            Under Construction
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 text-slate-200 font-mono-label text-[10px] uppercase tracking-[0.14em]">
            <Flame className="w-3 h-3 text-amber-400" />
            Active Crew
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-yellow-300 mt-4">
          Something is Cooking
        </h3>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed mt-2 max-w-xl">
          A brand-new flagship store is being built right here in Aman&apos;s Developer District.
          Our builders are hammering beams, welding steel frames, and putting the finishing
          plans together for what&apos;s launching next.
        </p>

        <div className="mt-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-1.5">
            <span>Overall Build Progress</span>
            <span className="font-mono-label text-yellow-300">45%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-300"
              style={{ width: '45%' }}
            />
          </div>
        </div>
      </div>

      {/* Build Phases */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {CONSTRUCTION_MILESTONES.map((step) => (
          <div
            key={step.label}
            className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-[#0f172a]">{step.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  step.progress === 100
                    ? 'bg-emerald-100 text-emerald-700'
                    : step.progress > 20
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-slate-100 text-slate-600'
                }`}
              >
                {step.status}
              </span>
            </div>
            <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#eab308]"
                style={{ width: `${step.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <div className="flex items-start gap-3 rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-950">
        <Hammer className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <span className="font-bold">Hard hats optional while browsing.</span> Watch the tower
          crane, welders, and crew at work outside — check back soon to step inside once the
          doors open!
        </p>
        <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5 hidden sm:block" />
      </div>
    </div>
  );
}
