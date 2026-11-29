import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Globe,
  Layers,
} from 'lucide-react';
import type { ProjectItem } from '../../data/projects';
import { SafeImage } from '../ui/SafeImage';

interface ProjectDetailsProps {
  project: ProjectItem;
  onBack: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

export function ProjectDetails({
  project,
  onBack,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: ProjectDetailsProps) {
  const stackSections: Array<{ label: string; items?: string[] }> = [
    { label: 'Frontend', items: project.techStack.frontend },
    { label: 'Backend', items: project.techStack.backend },
    { label: 'Database', items: project.techStack.database },
    { label: 'AI & APIs', items: project.techStack.aiAndApis },
    { label: 'Deployment & Infra', items: project.techStack.deployment },
  ].filter((s) => s.items && s.items.length > 0);

  return (
    <div className="space-y-6">
      {/* Top Action & Pager Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#172030] text-xs font-semibold transition cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Exhibition Floor
        </button>

        <div className="flex items-center gap-2">
          <span className="font-mono-label text-[11px] text-[#64748b] mr-1">
            {currentIndex + 1} / {totalCount}
          </span>
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-[#172030] text-xs font-semibold transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Prev
          </button>
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-[#172030] text-xs font-semibold transition cursor-pointer"
          >
            Next
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Overview Header + Real Screenshot */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm grid grid-cols-1 lg:grid-cols-5 gap-6 items-center">
        <div className="lg:col-span-3">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: `${project.accentColor}15`,
                color: project.accentColor,
              }}
            >
              <Layers className="w-3 h-3" />
              {project.category} · {project.year}
            </span>
            {project.featured && (
              <span className="font-mono-label text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#172030] text-white">
                Featured Exhibit
              </span>
            )}
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] tracking-tight">
            {project.name}
          </h3>
          <p className="text-sm font-semibold text-[#334155] mt-1">{project.tagline}</p>

          <p className="text-sm text-[#475569] leading-relaxed mt-3">{project.overview}</p>
          <p className="text-xs text-[#64748b] mt-2">
            <strong className="text-[#334155]">Purpose:</strong> {project.purpose}
          </p>

          {/* Verified External Actions */}
          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs font-semibold transition"
              >
                <Globe className="w-3.5 h-3.5" />
                Live Demo
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#172030] hover:bg-[#0f172a] text-white text-xs font-semibold transition"
            >
              <GitBranch className="w-3.5 h-3.5" />
              {project.githubLabel}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Verified Project Screenshot (original proportions) */}
        <div className="lg:col-span-2">
          <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 p-2 shadow-sm flex items-center justify-center">
            <SafeImage
              src={project.image}
              alt={`${project.name} application screenshot`}
              fallbackLabel={project.name}
              className="w-full h-auto max-h-72 object-contain"
            />
          </div>
        </div>
      </div>

      {/* Problem & Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-5">
          <h4 className="font-mono-label text-[11px] uppercase tracking-wider text-[#b45309] mb-2">
            Problem Addressed
          </h4>
          <p className="text-sm text-[#334155] leading-relaxed">{project.problem}</p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-5">
          <h4 className="font-mono-label text-[11px] uppercase tracking-wider text-[#0f766e] mb-2">
            Engineering Solution
          </h4>
          <p className="text-sm text-[#334155] leading-relaxed">{project.solution}</p>
        </div>
      </div>

      {/* Key Features & Categorized Stack */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-5">
          <h4 className="font-mono-label text-[11px] uppercase tracking-wider text-[#64748b] mb-3">
            Key Implemented Capabilities
          </h4>
          <ul className="space-y-2.5">
            {project.keyFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 text-sm text-[#334155]">
                <CheckCircle2 className="w-4 h-4 text-[#0d9488] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3.5">
          <h4 className="font-mono-label text-[11px] uppercase tracking-wider text-[#64748b]">
            Technology Stack
          </h4>
          {stackSections.map((sec) => (
            <div key={sec.label}>
              <div className="text-xs font-semibold text-[#475569] mb-1.5">{sec.label}</div>
              <div className="flex flex-wrap gap-1.5">
                {sec.items!.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-[#0f172a] text-xs font-medium border border-slate-200/70"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
