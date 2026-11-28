import { useState } from 'react';
import { Award, BadgeCheck, Trophy } from 'lucide-react';
import { AchievementCard } from '../../components/portfolio/AchievementCard';
import { CertificateCard } from '../../components/portfolio/CertificateCard';
import { Timeline } from '../../components/portfolio/Timeline';
import { ACHIEVEMENTS, CERTIFICATIONS, type AchievementItem } from '../../data/achievements';
import { JOURNEY_TIMELINE } from '../../data/experience';

type HallTab = 'achievements' | 'certifications' | 'leadership';

interface HallOfFameContentProps {
  initialTab?: HallTab;
  initialAchievementId?: string | null;
}

export function HallOfFameContent({
  initialTab = 'achievements',
  initialAchievementId = null,
}: HallOfFameContentProps) {
  const [tab, setTab] = useState<HallTab>(initialTab);
  const [selectedItem, setSelectedItem] = useState<AchievementItem>(
    () => ACHIEVEMENTS.find((a) => a.id === initialAchievementId) ?? ACHIEVEMENTS[0]
  );

  return (
    <div className="space-y-5">
      {/* Gallery Tabs */}
      <div className="flex flex-wrap gap-2 rounded-2xl bg-white border border-slate-200 p-3">
        <button
          type="button"
          onClick={() => setTab('achievements')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
            tab === 'achievements'
              ? 'bg-[#172030] text-white'
              : 'bg-slate-100 hover:bg-slate-200 text-[#334155]'
          }`}
        >
          <Trophy className="w-3.5 h-3.5 text-amber-400" />
          Achievements & Competitions
        </button>
        <button
          type="button"
          onClick={() => setTab('certifications')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
            tab === 'certifications'
              ? 'bg-[#172030] text-white'
              : 'bg-slate-100 hover:bg-slate-200 text-[#334155]'
          }`}
        >
          <BadgeCheck className="w-3.5 h-3.5 text-amber-500" />
          Certifications ({CERTIFICATIONS.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('leadership')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
            tab === 'leadership'
              ? 'bg-[#172030] text-white'
              : 'bg-slate-100 hover:bg-slate-200 text-[#334155]'
          }`}
        >
          <Award className="w-3.5 h-3.5 text-teal-500" />
          ISTE & Campus Timeline
        </button>
      </div>

      {tab === 'achievements' && (
        <div className="space-y-4">
          {/* Spotlight Plaque */}
          <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-white border border-amber-200/80 p-5">
            <span className="font-mono-label text-[10px] uppercase tracking-wider text-amber-700">
              Selected Trophy Plaque · {selectedItem.category}
            </span>
            <h3 className="text-lg font-extrabold text-[#0f172a] mt-1">{selectedItem.title}</h3>
            <p className="text-xs font-semibold text-amber-800 mt-0.5">
              {selectedItem.issuerOrEvent} · {selectedItem.date}
            </p>
            <p className="text-sm text-[#334155] mt-2 leading-relaxed">
              {selectedItem.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ACHIEVEMENTS.map((item) => (
              <AchievementCard
                key={item.id}
                item={item}
                isSelected={selectedItem.id === item.id}
                onSelect={setSelectedItem}
              />
            ))}
          </div>
        </div>
      )}

      {tab === 'certifications' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CERTIFICATIONS.map((cert) => (
            <CertificateCard key={cert.id} certificate={cert} />
          ))}
        </div>
      )}

      {tab === 'leadership' && (
        <div className="rounded-2xl bg-white border border-slate-200 p-5">
          <h3 className="text-base font-extrabold text-[#0f172a] mb-1">
            Chitkara University HP · ISTE & Unstop Progression
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] mb-4">
            Verified leadership progression from Core Member to Joint Secretary and President of the ISTE Student Chapter, alongside serving as Unstop Campus Ambassador.
          </p>
          <Timeline items={JOURNEY_TIMELINE} accentColor="#f59e0b" />
        </div>
      )}
    </div>
  );
}
