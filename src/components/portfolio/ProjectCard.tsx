import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';
import { SafeImage } from '../ui/SafeImage';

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
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: `${project.accentColor}15`,
              color: project.accentColor,
            }}
          >
            <Layers className="w-3 h-3" />
            {project.category} · {project.year}
          </span>
          {project.featured && (
            <span className="font-mono-label text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#172030] text-white">
              Featured
            </span>
          )}
        </div>

        {/* Real Project Screenshot (natural uncropped aspect ratio) */}
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Inspect ${project.name} project details`}
          className="block w-full aspect-video rounded-xl overflow-hidden bg-slate-50 border border-slate-200/80 p-1.5 mb-3.5 cursor-pointer text-left"
        >
          <SafeImage
            src={project.image}
            alt={`${project.name} application preview`}
            fallbackLabel={project.name}
            className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
          />
        </button>

        <h3 className="text-base sm:text-lg font-extrabold text-[#0f172a] tracking-tight">
          {project.name}
        </h3>
        <p className="text-xs font-semibold text-[#475569] mt-0.5">{project.tagline}</p>
        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mt-2 line-clamp-3">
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
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#172030] group-hover:bg-[#0f172a] text-white text-xs font-semibold transition cursor-pointer"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-[#0f766e] text-xs font-semibold transition"
              title="Open Live Demo"
            >
              <span>Live</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
