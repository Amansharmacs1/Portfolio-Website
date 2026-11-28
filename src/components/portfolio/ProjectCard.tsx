import { ArrowUpRight, Layers } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const allTech = [
    ...(project.techStack.frontend ?? []),
    ...(project.techStack.backend ?? []),
    ...(project.techStack.database ?? []),
    ...(project.techStack.aiAndApis ?? []),
    ...(project.techStack.deployment ?? []),
  ];

  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 shadow-sm hover:shadow-md transition overflow-hidden ${
        project.featured ? 'p-5 sm:p-6' : 'p-4 sm:p-5'
      }`}
    >
      <div>
        {/* Booth Header Strip */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: `${project.accentColor}15`,
              color: project.accentColor,
            }}
          >
            <Layers className="w-3 h-3" />
            {project.category}
          </span>
          {project.featured && (
            <span className="font-mono-label text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#172030] text-white">
              Featured
            </span>
          )}
        </div>

        {/* Architectural Schematic Header */}
        <div
          className="rounded-xl p-3.5 mb-3.5 border border-slate-200/70"
          style={{
            background: `linear-gradient(135deg, ${project.accentColor}10 0%, #f8fafc 100%)`,
          }}
        >
          <div className="flex items-center justify-between text-[10px] font-mono-label text-[#64748b] mb-2">
            <span>EXHIBITION BOOTH</span>
            <span>{project.architectureHighlights.length} CORE MODULES</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {project.architectureHighlights.slice(0, 3).map((node) => (
              <div
                key={node}
                className="rounded-lg bg-white/90 border border-slate-200/80 px-2 py-1.5 text-[10px] font-medium text-[#334155] truncate text-center"
                title={node}
              >
                {node}
              </div>
            ))}
          </div>
        </div>

        <h3 className="text-base sm:text-lg font-extrabold text-[#0f172a] tracking-tight">
          {project.name}
        </h3>
        <p className="text-xs font-semibold text-[#475569] mt-0.5">{project.tagline}</p>
        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mt-2.5 line-clamp-3">
          {project.overview}
        </p>
      </div>

      <div className="mt-4 pt-3.5 border-t border-slate-100">
        <div className="flex flex-wrap gap-1.5 mb-3.5">
          {allTech.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md bg-slate-100 text-[#334155] text-[11px] font-medium"
            >
              {tech}
            </span>
          ))}
          {allTech.length > 5 && (
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[#64748b] text-[11px]">
              +{allTech.length - 5}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#172030] group-hover:bg-[#0f172a] text-white text-xs font-semibold transition cursor-pointer"
        >
          <span>View Project Details</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );
}
