import { GraduationCap, UserCheck } from 'lucide-react';
import { Timeline } from '../../components/portfolio/Timeline';
import { EDUCATION, EXPERIENCES, JOURNEY_TIMELINE } from '../../data/experience';
import { PERSONAL_PROFILE } from '../../data/socialLinks';

export function CampusCornerContent() {
  return (
    <div className="space-y-6">
      {/* About & Education Split */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm">
          <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#0f766e]">
            About Me
          </span>
          <h3 className="text-xl font-extrabold text-[#0f172a] mt-1">
            {PERSONAL_PROFILE.name}
          </h3>
          <p className="text-xs font-semibold text-[#475569] mt-0.5">{PERSONAL_PROFILE.title}</p>
          <p className="text-sm text-[#334155] leading-relaxed mt-3">{PERSONAL_PROFILE.about}</p>
        </div>

        <div className="lg:col-span-2 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-[#0f766e] mb-2">
            <GraduationCap className="w-4 h-4" />
            <span className="font-mono-label text-[10px] uppercase tracking-wider">
              Education
            </span>
          </div>
          <h4 className="text-base font-extrabold text-[#0f172a]">{EDUCATION.institution}</h4>
          <p className="text-xs font-medium text-[#64748b]">{EDUCATION.location}</p>
          <div className="mt-3 p-3 rounded-xl bg-teal-50/70 border border-teal-200/70">
            <div className="text-xs font-bold text-[#0f172a]">
              {EDUCATION.degree} — {EDUCATION.branch}
            </div>
            <div className="font-mono-label text-xs font-bold text-[#0f766e] mt-1">
              CGPA: {EDUCATION.cgpa}
            </div>
          </div>
          <ul className="mt-3 space-y-1.5 text-xs text-[#475569]">
            {EDUCATION.highlights.map((h) => (
              <li key={h}>• {h}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Leadership & Campus Experience */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <UserCheck className="w-4 h-4 text-[#0f766e]" />
          <h3 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#64748b]">
            Experience & Campus Leadership
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#0f766e]">
                  {exp.type} · {exp.duration}
                </span>
              </div>
              <h4 className="text-base font-extrabold text-[#0f172a] mt-1">{exp.role}</h4>
              <p className="text-xs font-semibold text-[#475569]">{exp.organization}</p>
              <p className="text-xs sm:text-sm text-[#475569] mt-2 leading-relaxed">
                {exp.description}
              </p>
              <ul className="mt-2.5 space-y-1 text-xs text-[#334155]">
                {exp.responsibilities.map((r) => (
                  <li key={r}>• {r}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Personal Timeline */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5">
        <h3 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#64748b] mb-3.5">
          District & Campus Timeline
        </h3>
        <Timeline items={JOURNEY_TIMELINE} accentColor="#0d9488" />
      </section>
    </div>
  );
}
