import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  FileText,
  GitBranch,
  GraduationCap,
  Mail,
  Package,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  NPM_PACKAGES,
  OPEN_SOURCE_REPOS,
  PERSONAL_PROFILE,
  PROJECTS,
  RESEARCH_PROJECTS,
  SKILL_CATEGORIES,
  SOCIAL_LINKS,
  type ProjectItem,
} from '../../data/portfolio';
import { AchievementCard } from './AchievementCard';
import { CertificateCard } from './CertificateCard';
import { ProjectCard } from './ProjectCard';
import { ProjectDetails } from './ProjectDetails';
import { SkillCategoryCard } from './SkillCategory';

interface QuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SECTIONS = [
  { id: 'qv-about', label: 'About' },
  { id: 'qv-projects', label: 'Projects' },
  { id: 'qv-skills', label: 'Skills' },
  { id: 'qv-experience', label: 'Experience' },
  { id: 'qv-achievements', label: 'Achievements' },
  { id: 'qv-research', label: 'Research' },
  { id: 'qv-opensource', label: 'Open Source' },
  { id: 'qv-contact', label: 'Contact & Resume' },
] as const;

export function QuickViewModal({ isOpen, onClose }: QuickViewModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPkg, setCopiedPkg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setSelectedProject(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        if (selectedProject) {
          setSelectedProject(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen, onClose, selectedProject]);

  const scrollToSection = (sectionId: string) => {
    setSelectedProject(null);
    window.requestAnimationFrame(() => {
      const container = scrollContainerRef.current;
      const target = document.getElementById(sectionId);
      if (container && target) {
        const top = target.offsetTop - 16;
        container.scrollTo({ top, behavior: 'smooth' });
      }
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleCopyPkg = async (name: string, cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedPkg(name);
      window.setTimeout(() => setCopiedPkg((p) => (p === name ? null : p)), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const githubUrl = SOCIAL_LINKS.find((s) => s.id === 'github')?.url;
  const linkedinUrl = SOCIAL_LINKS.find((s) => s.id === 'linkedin')?.url;
  const research = RESEARCH_PROJECTS[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/60 backdrop-blur-sm p-2 sm:p-5"
          onClick={onClose}
        >
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.985 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Quick View Portfolio"
            className="relative w-full max-w-6xl max-h-[94vh] flex flex-col rounded-2xl sm:rounded-3xl bg-[#f8fafc] border border-white/85 shadow-2xl overflow-hidden"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-[#0d9488] via-[#3b82f6] to-[#7c3aed] shrink-0" />

            {/* Sticky Top Bar */}
            <div className="shrink-0 bg-white border-b border-slate-200 px-4 py-3.5 sm:px-7 sm:py-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#0f766e]">
                    Quick View · Recruiter Mode
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#0f172a] truncate">
                    {PERSONAL_PROFILE.name} — Portfolio Summary
                  </h2>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {githubUrl && (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0f172a] text-xs font-semibold transition"
                    >
                      GitHub
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {linkedinUrl && (
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0f172a] text-xs font-semibold transition"
                    >
                      LinkedIn
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {PERSONAL_PROFILE.resumePdfUrl ? (
                    <a
                      href={PERSONAL_PROFILE.resumePdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden md:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs font-semibold transition"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Resume PDF
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToSection('qv-contact')}
                      className="hidden md:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0f172a] text-xs font-semibold transition cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#6366f1]" />
                      Resume
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#172030] hover:bg-[#0f172a] text-white text-xs font-semibold transition cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 hidden sm:inline" />
                    <span className="hidden sm:inline">Back to 3D World</span>
                    <X className="w-4 h-4 sm:hidden" />
                  </button>
                </div>
              </div>

              {/* Section Jump Nav */}
              <nav className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
                {SECTIONS.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className="shrink-0 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#172030] hover:text-white text-[#334155] text-xs font-semibold transition cursor-pointer"
                  >
                    {sec.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Scrollable Content */}
            <div
              ref={scrollContainerRef}
              className="relative flex-1 overflow-y-auto overscroll-contain touch-pan-y px-4 py-5 sm:px-7 sm:py-6 space-y-8"
            >
              {selectedProject ? (
                <ProjectDetails
                  project={selectedProject}
                  currentIndex={PROJECTS.findIndex((p) => p.id === selectedProject.id)}
                  totalCount={PROJECTS.length}
                  onBack={() => setSelectedProject(null)}
                  onPrev={() => {
                    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
                    setSelectedProject(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]);
                  }}
                  onNext={() => {
                    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
                    setSelectedProject(PROJECTS[(idx + 1) % PROJECTS.length]);
                  }}
                />
              ) : (
                <>
                  {/* ABOUT */}
                  <section id="qv-about" className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="lg:col-span-2 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm">
                      <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#0f766e]">
                        About & Profile
                      </span>
                      <h3 className="text-xl font-extrabold text-[#0f172a] mt-1">
                        {PERSONAL_PROFILE.title}
                      </h3>
                      <p className="text-sm text-[#334155] leading-relaxed mt-2.5">
                        {PERSONAL_PROFILE.about}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <a
                          href={PERSONAL_PROFILE.portfolioUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#172030] text-white text-xs font-semibold"
                        >
                          amansharma.space
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        <a
                          href={`mailto:${PERSONAL_PROFILE.email}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 text-[#0f172a] text-xs font-semibold"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#0d9488]" />
                          {PERSONAL_PROFILE.email}
                        </a>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm">
                      <div className="flex items-center gap-2 text-[#0f766e] mb-2">
                        <GraduationCap className="w-4 h-4" />
                        <span className="font-mono-label text-[10px] uppercase tracking-wider">
                          Education
                        </span>
                      </div>
                      <h4 className="text-base font-extrabold text-[#0f172a]">
                        {EDUCATION.institution}
                      </h4>
                      <p className="text-xs text-[#64748b]">{EDUCATION.location}</p>
                      <p className="text-xs font-semibold text-[#334155] mt-2">
                        {EDUCATION.degree} — {EDUCATION.branch}
                      </p>
                      <p className="font-mono-label text-xs font-bold text-[#0f766e] mt-1">
                        CGPA: {EDUCATION.cgpa}
                      </p>
                    </div>
                  </section>

                  {/* PROJECTS */}
                  <section id="qv-projects" className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#64748b]">
                        Projects ({PROJECTS.length})
                      </h3>
                      <span className="text-xs text-[#64748b]">
                        Click any card for Problem, Solution & Stack
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {PROJECTS.map((project) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          onSelect={setSelectedProject}
                        />
                      ))}
                    </div>
                  </section>

                  {/* SKILLS */}
                  <section id="qv-skills" className="space-y-3">
                    <h3 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#64748b]">
                      Technical Skills & Core CS
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {SKILL_CATEGORIES.map((category) => (
                        <SkillCategoryCard key={category.id} category={category} />
                      ))}
                    </div>
                  </section>

                  {/* EXPERIENCE */}
                  <section id="qv-experience" className="space-y-3">
                    <h3 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#64748b]">
                      Leadership & Campus Experience
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {EXPERIENCES.map((exp) => (
                        <article
                          key={exp.id}
                          className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm"
                        >
                          <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#0f766e]">
                            {exp.type} · {exp.duration}
                          </span>
                          <h4 className="text-base font-extrabold text-[#0f172a] mt-1">
                            {exp.role}
                          </h4>
                          <p className="text-xs font-semibold text-[#475569]">
                            {exp.organization}
                          </p>
                          <p className="text-xs sm:text-sm text-[#475569] mt-2 leading-relaxed">
                            {exp.description}
                          </p>
                        </article>
                      ))}
                    </div>
                  </section>

                  {/* ACHIEVEMENTS & CERTIFICATIONS */}
                  <section id="qv-achievements" className="space-y-4">
                    <h3 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#64748b]">
                      Achievements & Certifications
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {ACHIEVEMENTS.map((item) => (
                        <AchievementCard key={item.id} item={item} />
                      ))}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {CERTIFICATIONS.map((cert) => (
                        <CertificateCard key={cert.id} certificate={cert} />
                      ))}
                    </div>
                  </section>

                  {/* RESEARCH */}
                  <section id="qv-research" className="space-y-3">
                    <h3 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#64748b]">
                      Research & Applied AI
                    </h3>
                    <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-700">
                          <BookOpen className="w-4 h-4" />
                          <span>{research.subtitle}</span>
                        </div>
                        <a
                          href={research.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#172030] hover:text-[#0d9488]"
                        >
                          GitHub Repository
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <h4 className="text-base sm:text-lg font-extrabold text-[#0f172a] mt-1">
                        {research.title}
                      </h4>
                      <p className="text-xs text-[#64748b] mt-0.5">{research.statusNote}</p>
                      <p className="text-sm text-[#334155] mt-2 leading-relaxed">
                        {research.overview}
                      </p>
                    </div>
                  </section>

                  {/* OPEN SOURCE */}
                  <section id="qv-opensource" className="space-y-3">
                    <h3 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#64748b]">
                      Open Source & npm Packages
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {NPM_PACKAGES.map((pkg) => (
                        <div
                          key={pkg.name}
                          className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="inline-flex items-center gap-2">
                              <Package className="w-4 h-4 text-emerald-600" />
                              <span className="font-extrabold text-[#0f172a]">{pkg.name}</span>
                            </div>
                            <a
                              href={pkg.npmUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f766e]"
                            >
                              npm
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                          <p className="text-xs text-[#475569] mt-1.5">{pkg.description}</p>
                          <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-[#0f172a] text-slate-100 px-3 py-2 font-mono-label text-xs">
                            <code>{pkg.installCommand}</code>
                            <button
                              type="button"
                              onClick={() => handleCopyPkg(pkg.name, pkg.installCommand)}
                              className="inline-flex items-center gap-1 text-[11px] text-slate-200 cursor-pointer"
                            >
                              {copiedPkg === pkg.name ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                  Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  Copy
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {OPEN_SOURCE_REPOS.map((repo) => (
                        <div
                          key={repo.name}
                          className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono-label text-xs font-bold text-[#0f172a] inline-flex items-center gap-1.5">
                              <GitBranch className="w-3.5 h-3.5 text-emerald-600" />
                              {repo.name}
                            </span>
                            <a
                              href={repo.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-semibold text-[#0f766e]"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                          <p className="text-xs text-[#475569] mt-1.5">{repo.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* CONTACT & RESUME */}
                  <section id="qv-contact" className="space-y-3">
                    <h3 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#64748b]">
                      Contact, Profiles & Resume
                    </h3>
                    <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="text-base font-extrabold text-[#0f172a]">
                          {PERSONAL_PROFILE.email}
                        </div>
                        <p className="text-xs text-[#475569] mt-0.5">
                          {PERSONAL_PROFILE.resumePdfUrl
                            ? 'Download verified PDF resume or connect across platforms.'
                            : 'No local resume PDF is bundled yet — view my full profile on amansharma.space or request via email.'}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={`mailto:${PERSONAL_PROFILE.email}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0d9488] text-white text-xs font-semibold"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          Email
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 text-[#0f172a] text-xs font-semibold cursor-pointer"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copy Email
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                      {SOCIAL_LINKS.filter((s) => Boolean(s.url)).map((s) => (
                        <a
                          key={s.id}
                          href={s.url}
                          target={s.url!.startsWith('mailto:') ? undefined : '_blank'}
                          rel={s.url!.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                          className="rounded-xl bg-white border border-slate-200 hover:border-slate-300 px-3 py-2.5 text-xs font-semibold text-[#0f172a] flex items-center justify-between transition"
                        >
                          <span>{s.label}</span>
                          <ExternalLink className="w-3 h-3 text-[#64748b]" />
                        </a>
                      ))}
                    </div>
                  </section>
                </>
              )}
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
