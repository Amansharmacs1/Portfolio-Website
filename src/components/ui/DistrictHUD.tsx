import { useState } from 'react';
import { Eye, FileText, RotateCcw } from 'lucide-react';
import type { BuildingId } from '../../data/buildings';
import { DistrictNavigation } from './DistrictNavigation';

interface DistrictHUDProps {
  selectedBuildingId: BuildingId | null;
  isOverview: boolean;
  onToggleOverview: () => void;
  onSelectDestination: (id: BuildingId) => void;
  onResetView: () => void;
  onResumeClick?: () => void;
}

export function DistrictHUD({
  selectedBuildingId,
  isOverview,
  onToggleOverview,
  onSelectDestination,
  onResetView,
  onResumeClick,
}: DistrictHUDProps) {
  const [navOpen, setNavOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => {
      setNotice((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const handleResume = () => {
    if (onResumeClick) {
      onResumeClick();
      return;
    }
    onSelectDestination('social-plaza');
    showNotice('Resume storefront highlighted — document link connects in Phase 2.');
  };

  const handleQuickView = () => {
    onToggleOverview();
  };

  return (
    <>
      <header className="fixed top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2 pointer-events-none">
        {/* Brand Title Pill */}
        <button
          type="button"
          onClick={onResetView}
          className="pointer-events-auto inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#f8fafc]/92 hover:bg-white hover:shadow-md backdrop-blur-md border border-white/85 shadow-sm text-left transition cursor-pointer"
        >
          <span className="w-2.5 h-2.5 rounded-sm bg-gradient-to-tr from-[#0d9488] to-[#3b82f6] shrink-0" />
          <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.12em] uppercase text-[#0f172a] truncate max-w-[165px] sm:max-w-none">
            AMAN&apos;S DEVELOPER DISTRICT
          </span>
        </button>

        {/* Action Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={handleQuickView}
            className={`hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl backdrop-blur-md border shadow-sm text-xs font-semibold transition cursor-pointer ${
              isOverview
                ? 'bg-[#172030] border-[#172030] text-white'
                : 'bg-[#f8fafc]/90 hover:bg-white border-white/80 text-[#1e293b]'
            }`}
          >
            <Eye className={`w-3.5 h-3.5 ${isOverview ? 'text-teal-300' : 'text-[#6366f1]'}`} />
            <span>{isOverview ? 'Follow Player' : 'Quick View'}</span>
          </button>

          <button
            type="button"
            onClick={handleResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#f8fafc]/90 hover:bg-white backdrop-blur-md border border-white/80 shadow-sm text-xs font-semibold text-[#1e293b] transition cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#0284c7]" />
            <span>Resume</span>
          </button>

          {selectedBuildingId && (
            <button
              type="button"
              onClick={onResetView}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#172030] hover:bg-[#0f172a] text-white shadow-sm text-xs font-semibold transition cursor-pointer"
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

      {notice && (
        <div className="fixed top-16 right-4 z-30 rounded-xl bg-[#172030]/92 text-white text-xs px-3.5 py-2 shadow-lg border border-white/15">
          {notice}
        </div>
      )}
    </>
  );
}
