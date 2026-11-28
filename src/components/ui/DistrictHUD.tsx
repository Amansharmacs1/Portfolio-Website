import { useState } from 'react';
import { Compass, Eye, FileText, Layers, RotateCcw } from 'lucide-react';
import type { BuildingId } from '../../data/buildings';
import { PERSONAL_PROFILE } from '../../data/socialLinks';
import { DistrictNavigation } from './DistrictNavigation';

interface DistrictHUDProps {
  selectedBuildingId: BuildingId | null;
  isOverview: boolean;
  onToggleOverview: () => void;
  onOpenQuickView: () => void;
  onOpenSocialPlaza: () => void;
  onSelectDestination: (id: BuildingId) => void;
  onResetView: () => void;
}

export function DistrictHUD({
  selectedBuildingId,
  isOverview,
  onToggleOverview,
  onOpenQuickView,
  onOpenSocialPlaza,
  onSelectDestination,
  onResetView,
}: DistrictHUDProps) {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <header className="fixed top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2 pointer-events-none">
      {/* Brand Title Pill */}
      <button
        type="button"
        onClick={onResetView}
        className="pointer-events-auto inline-flex items-center gap-2.5 px-3 sm:px-3.5 py-2 rounded-xl bg-[#f8fafc]/92 hover:bg-white hover:shadow-md backdrop-blur-md border border-white/85 shadow-sm text-left transition cursor-pointer"
      >
        <span className="w-2.5 h-2.5 rounded-sm bg-gradient-to-tr from-[#0d9488] to-[#3b82f6] shrink-0" />
        <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.12em] uppercase text-[#0f172a] truncate max-w-[135px] sm:max-w-none">
          AMAN&apos;S DEVELOPER DISTRICT
        </span>
      </button>

      {/* Action Controls */}
      <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onOpenQuickView}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#172030] hover:bg-[#0f172a] text-white shadow-sm text-xs font-semibold transition cursor-pointer"
          title="Recruiter Portfolio Overview"
        >
          <Layers className="w-3.5 h-3.5 text-teal-300" />
          <span>Quick View</span>
        </button>

        <button
          type="button"
          onClick={onToggleOverview}
          className={`hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl backdrop-blur-md border shadow-sm text-xs font-semibold transition cursor-pointer ${
            isOverview
              ? 'bg-[#0f766e] border-[#0f766e] text-white'
              : 'bg-[#f8fafc]/90 hover:bg-white border-white/80 text-[#1e293b]'
          }`}
          title="Toggle Aerial District Camera"
        >
          {isOverview ? (
            <>
              <Compass className="w-3.5 h-3.5 text-teal-200" />
              <span>Follow Player</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5 text-[#6366f1]" />
              <span>Aerial View</span>
            </>
          )}
        </button>

        {PERSONAL_PROFILE.resumePdfUrl ? (
          <a
            href={PERSONAL_PROFILE.resumePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#f8fafc]/90 hover:bg-white backdrop-blur-md border border-white/80 shadow-sm text-xs font-semibold text-[#1e293b] transition"
          >
            <FileText className="w-3.5 h-3.5 text-[#0284c7]" />
            <span>Resume</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={onOpenSocialPlaza}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#f8fafc]/90 hover:bg-white backdrop-blur-md border border-white/80 shadow-sm text-xs font-semibold text-[#1e293b] transition cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#0284c7]" />
            <span>Resume</span>
          </button>
        )}

        {selectedBuildingId && (
          <button
            type="button"
            onClick={onResetView}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/95 hover:bg-white border border-slate-200 text-[#172030] shadow-sm text-xs font-semibold transition cursor-pointer"
            title="Reset camera to player"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Plaza View</span>
          </button>
        )}

        <DistrictNavigation
          isOpen={navOpen}
          selectedBuildingId={selectedBuildingId}
          onToggle={() => setNavOpen((v) => !v)}
          onSelectDestination={(id) => {
            setNavOpen(false);
            onSelectDestination(id);
          }}
        />
      </div>
    </header>
  );
}
