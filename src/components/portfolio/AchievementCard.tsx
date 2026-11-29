import { Award, ExternalLink, Trophy } from 'lucide-react';
import type { AchievementItem } from '../../data/achievements';
import { SafeImage } from '../ui/SafeImage';

interface AchievementCardProps {
  item: AchievementItem;
  isSelected?: boolean;
  onSelect?: (item: AchievementItem) => void;
}

export function AchievementCard({
  item,
  isSelected = false,
  onSelect,
}: AchievementCardProps) {
  return (
    <article
      onClick={() => onSelect?.(item)}
      className={`rounded-2xl bg-white border p-5 transition ${
        onSelect ? 'cursor-pointer' : ''
      } ${
        isSelected
          ? 'border-amber-500 shadow-md ring-1 ring-amber-500/20'
          : 'border-slate-200 hover:border-amber-300 shadow-sm'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-600 flex items-center justify-center shrink-0">
            {item.category === 'Hackathon' ? (
              <Trophy className="w-4 h-4" />
            ) : (
              <Award className="w-4 h-4" />
            )}
          </div>
          <div>
            <span className="font-mono-label text-[10px] uppercase tracking-wider text-amber-700">
              {item.category} · {item.date}
            </span>
            <h3 className="text-sm sm:text-base font-extrabold text-[#0f172a]">
              {item.title}
            </h3>
          </div>
        </div>
      </div>

      <p className="text-xs font-semibold text-[#334155] mt-2.5">{item.issuerOrEvent}</p>
      <p className="text-xs text-amber-700 font-semibold mt-1">{item.highlight}</p>
      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mt-2">
        {item.description}
      </p>

      {item.image && (
        <div className="mt-3 rounded-xl overflow-hidden border border-slate-200 h-40 bg-slate-50 p-1.5 flex items-center justify-center">
          <SafeImage
            src={item.image}
            alt={`${item.title} — ${item.issuerOrEvent}`}
            fallbackLabel={item.title}
            className="w-full h-full object-contain"
          />
        </div>
      )}

      {item.evidenceUrl && (
        <div className="mt-3 pt-2.5 border-t border-slate-100">
          <a
            href={item.evidenceUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0d9488] hover:text-[#0f766e]"
          >
            <span>{item.evidenceLabel ?? 'View Record'}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}
    </article>
  );
}
