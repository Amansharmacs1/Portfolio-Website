import { BookOpen, CheckCircle2, ExternalLink, GitBranch } from 'lucide-react';
import { RESEARCH_PROJECTS } from '../../data/experience';
import { SafeImage } from '../../components/ui/SafeImage';

export function ResearchLibraryContent() {
  const project = RESEARCH_PROJECTS[0];

  return (
    <div className="space-y-5">
      {/* Research Publication Header + Paper Visual */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-5 items-start">
        <div className="md:col-span-3">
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

          <p className="text-sm text-[#334155] leading-relaxed mt-3">{project.overview}</p>

          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-2.5">
            <a
              href={project.publicationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold transition"
            >
              <BookOpen className="w-3.5 h-3.5" />
              View Full Publication
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#172030] hover:bg-[#0f172a] text-white text-xs font-semibold transition"
            >
              <GitBranch className="w-3.5 h-3.5" />
              GitHub Repository
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="md:col-span-1">
          <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm aspect-[3/4] bg-slate-50">
            <SafeImage
              src={project.image}
              alt="EduLife Chitkara TMG Research Publication document"
              fallbackLabel="EduLife Publication"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Problem & Approach */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-5">
          <h4 className="font-mono-label text-[11px] uppercase tracking-wider text-orange-700 mb-2">
            Research Summary & Problem
          </h4>
          <p className="text-sm text-[#334155] leading-relaxed">{project.problemStatement}</p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5">
          <h4 className="font-mono-label text-[11px] uppercase tracking-wider text-[#0f766e] mb-2">
            Architecture & AI Workflow
          </h4>
          <p className="text-sm text-[#334155] leading-relaxed">{project.proposedApproach}</p>
        </div>
      </div>

      {/* Capabilities & Visual */}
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
          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg bg-orange-50 border border-orange-200/70 text-xs font-semibold text-[#0f172a]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-col justify-between">
          <h4 className="font-mono-label text-[11px] uppercase tracking-wider text-[#64748b] mb-2">
            EduLife Interface Preview
          </h4>
          <div className="rounded-xl overflow-hidden border border-slate-200 aspect-video bg-slate-100">
            <SafeImage
              src={project.projectImage}
              alt="EduLife AI Voice Assistant interface preview"
              fallbackLabel="EduLife Interface"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
