import { useState } from 'react';
import { Cpu } from 'lucide-react';
import { SkillCategoryCard } from '../../components/portfolio/SkillCategory';
import { SKILL_CATEGORIES } from '../../data/skills';

interface TechStoreContentProps {
  initialCategoryId?: string | null;
}

export function TechStoreContent({ initialCategoryId = null }: TechStoreContentProps) {
  const [selectedId, setSelectedId] = useState<string>(initialCategoryId ?? 'all');

  const activeCategory =
    selectedId === 'all'
      ? null
      : SKILL_CATEGORIES.find((cat) => cat.id === selectedId) ?? null;

  return (
    <div className="space-y-5">
      {/* Interactive Category Selector Stands */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5">
        <div className="flex items-center gap-2 text-xs font-bold text-[#2563eb] mb-2">
          <Cpu className="w-4 h-4" />
          <span>Interactive Technology Stands</span>
        </div>
        <p className="text-xs sm:text-sm text-[#475569] mb-3.5">
          Browse verified languages, frameworks, databases, tools, and core computer science foundations used across my builds.
        </p>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedId('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              selectedId === 'all'
                ? 'bg-[#172030] text-white'
                : 'bg-slate-100 hover:bg-slate-200 text-[#334155]'
            }`}
          >
            All Categories ({SKILL_CATEGORIES.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const active = selectedId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedId(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-[#172030] text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-[#334155]'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: cat.accentColor }}
                />
                {cat.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Focused Stand View OR Full Showroom Grid */}
      {activeCategory ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#64748b]">
                {activeCategory.subtitle}
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0f172a]">
                {activeCategory.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setSelectedId('all')}
              className="text-xs font-semibold text-[#2563eb] hover:underline cursor-pointer"
            >
              Show all stands
            </button>
          </div>
          <p className="text-sm text-[#475569]">{activeCategory.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {activeCategory.skills.map((skill) => (
              <div
                key={skill.name}
                className="rounded-xl bg-[#f8fafc] border border-slate-200/80 p-3.5"
              >
                <div className="text-sm font-bold text-[#0f172a]">{skill.name}</div>
                {skill.note && (
                  <p className="text-xs text-[#475569] mt-1">{skill.note}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SKILL_CATEGORIES.map((category) => (
            <SkillCategoryCard
              key={category.id}
              category={category}
              onSelect={() => setSelectedId(category.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
