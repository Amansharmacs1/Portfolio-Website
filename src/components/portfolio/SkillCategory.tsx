import type { SkillCategory } from '../../data/skills';

interface SkillCategoryCardProps {
  category: SkillCategory;
  isActive?: boolean;
  onSelect?: () => void;
}

export function SkillCategoryCard({
  category,
  isActive = false,
  onSelect,
}: SkillCategoryCardProps) {
  return (
    <div
      onClick={onSelect}
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={
        onSelect
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect();
              }
            }
          : undefined
      }
      className={`rounded-2xl bg-white border p-5 transition ${
        onSelect ? 'cursor-pointer' : ''
      } ${
        isActive
          ? 'border-[#172030] shadow-md ring-1 ring-[#172030]/10'
          : 'border-slate-200 hover:border-slate-300 shadow-sm'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: category.accentColor }}
          />
          <h3 className="text-base font-extrabold text-[#0f172a] tracking-tight">
            {category.title}
          </h3>
        </div>
        <span className="font-mono-label text-[10px] text-[#64748b]">
          {category.skills.length} items
        </span>
      </div>

      <p className="text-xs text-[#475569] leading-relaxed mb-3.5">{category.description}</p>

      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <div
            key={skill.name}
            title={skill.note}
            className="px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs"
          >
            <span className="font-semibold text-[#0f172a]">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
