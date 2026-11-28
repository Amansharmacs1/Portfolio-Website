import { BookOpen, CheckCircle2, ExternalLink, GitBranch } from 'lucide-react';
import { RESEARCH_PROJECTS } from '../../data/experience';

export function ResearchLibraryContent() {
  const project = RESEARCH_PROJECTS[0];

  return (
    <div className="space-y-5">
      {/* Research Monograph Header */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 text-orange-700 text-[11px] font-semibold">
            <BookOpen className="w-3.5 h-3.5" />
            {project.subtitle}
          </span>
          <span className="font-mono-label text-[10px] px-2.5 py-1 rounded-full bg-slate-100 text-[#475569]">
            Author: {project.author}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] tracking-tight">
          {project.title}
        </h3>
        <p className="text-xs font-medium text-[#64748b] mt-1">{project.statusNote}</p>

        <p className="text-sm text-[#334155] leading-relaxed mt-4">{project.overview}</p>

        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-2.5">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#172030] hover:bg-[#0f172a] text-white text-xs font-semibold transition"
          >
            <GitBranch className="w-3.5 h-3.5" />
            View Research Repository
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={project.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-[#172030] text-xs font-semibold transition"
          >
            View on Portfolio
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Problem & Approach */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-5">
          <h4 className="font-mono-label text-[11px] uppercase tracking-wider text-orange-700 mb-2">
            Problem Statement
          </h4>
          <p className="text-sm text-[#334155] leading-relaxed">{project.problemStatement}</p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5">
          <h4 className="font-mono-label text-[11px] uppercase tracking-wider text-[#0f766e] mb-2">
            Proposed Technical Approach
          </h4>
          <p className="text-sm text-[#334155] leading-relaxed">{project.proposedApproach}</p>
        </div>
      </div>

      {/* System Capabilities & Technologies */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-5">
          <h4 className="font-mono-label text-[11px] uppercase tracking-wider text-[#64748b] mb-3">
            Implemented Capabilities
          </h4>
          <ul className="space-y-2.5">
            {project.capabilities.map((cap) => (
              <li key={cap} className="flex items-start gap-2 text-sm text-[#334155]">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5">
          <h4 className="font-mono-label text-[11px] uppercase tracking-wider text-[#64748b] mb-3">
            Technologies & Pipeline
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-xl bg-orange-50/70 border border-orange-200/70 text-xs font-semibold text-[#0f172a]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
