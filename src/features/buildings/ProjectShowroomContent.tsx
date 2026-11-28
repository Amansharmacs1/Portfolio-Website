import { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ProjectCard } from '../../components/portfolio/ProjectCard';
import { ProjectDetails } from '../../components/portfolio/ProjectDetails';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../../data/projects';

interface ProjectShowroomContentProps {
  initialProjectId?: string | null;
}

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'AI & Automation',
  'Full-Stack Web',
  'Real-Time & P2P',
  'Spatial & 3D',
];

export function ProjectShowroomContent({ initialProjectId = null }: ProjectShowroomContentProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(() =>
    initialProjectId ? PROJECTS.find((p) => p.id === initialProjectId) ?? null : null
  );

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const featuredProjects = useMemo(
    () => filteredProjects.filter((p) => p.featured),
    [filteredProjects]
  );
  const standardProjects = useMemo(
    () => filteredProjects.filter((p) => !p.featured),
    [filteredProjects]
  );

  if (activeProject) {
    const idx = PROJECTS.findIndex((p) => p.id === activeProject.id);
    const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
    const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

    return (
      <ProjectDetails
        project={activeProject}
        currentIndex={idx}
        totalCount={PROJECTS.length}
        onBack={() => setActiveProject(null)}
        onPrev={() => setActiveProject(prevProject)}
        onNext={() => setActiveProject(nextProject)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Exhibition Banner & Category Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6d28d9]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{PROJECTS.length} Verified Portfolio Builds</span>
          </div>
          <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
            Select any exhibition booth to inspect its problem statement, engineering solution, stack, and links.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-[#172030] text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-[#334155]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Landmark Booths */}
      {featuredProjects.length > 0 && (
        <section className="space-y-3">
          <h3 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#64748b]">
            Flagship Exhibition Hall
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={setActiveProject} />
            ))}
          </div>
        </section>
      )}

      {/* Additional Exhibition Stations */}
      {standardProjects.length > 0 && (
        <section className="space-y-3">
          <h3 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#64748b]">
            District Gallery Stations
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {standardProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={setActiveProject} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
