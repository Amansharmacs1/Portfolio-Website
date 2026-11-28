import type { TimelineMilestone } from '../../data/experience';

interface TimelineProps {
  items: TimelineMilestone[];
  accentColor?: string;
}

export function Timeline({ items, accentColor = '#0d9488' }: TimelineProps) {
  return (
    <div className="relative pl-5 space-y-4 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
      {items.map((item) => (
        <div key={`${item.period}-${item.title}`} className="relative">
          <span
            className="absolute -left-5 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm"
            style={{ backgroundColor: accentColor }}
          />
          <div className="rounded-xl bg-white border border-slate-200/90 p-3.5 sm:p-4 shadow-xs">
            <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#0f766e]">
              {item.period}
            </span>
            <h4 className="text-sm font-bold text-[#0f172a] mt-0.5">{item.title}</h4>
            <p className="text-xs font-medium text-[#64748b]">{item.subtitle}</p>
            <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">{item.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
