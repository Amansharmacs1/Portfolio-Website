import { useState } from 'react';
import { Check, Copy, ExternalLink, GitBranch, Package } from 'lucide-react';
import { NPM_PACKAGES } from '../../data/experience';
import { PERSONAL_PROFILE } from '../../data/socialLinks';
import { SafeImage } from '../../components/ui/SafeImage';

export function OpenSourceHubContent() {
  const [copiedPkg, setCopiedPkg] = useState<string | null>(null);

  const handleCopyCommand = async (pkgName: string, command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedPkg(pkgName);
      window.setTimeout(() => {
        setCopiedPkg((prev) => (prev === pkgName ? null : prev));
      }, 2200);
    } catch {
      // Ignore clipboard restrictions gracefully
    }
  };

  return (
    <div className="space-y-6">
      {/* GitHub Profile Banner */}
      <div className="rounded-2xl bg-[#0f172a] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-emerald-400 font-mono-label text-[11px] uppercase tracking-wider">
            <GitBranch className="w-3.5 h-3.5" />
            GitHub Profile · @{PERSONAL_PROFILE.githubHandle}
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold mt-1">
            Open Source Contributions &amp; npm Packages
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Zero-dependency Node.js utilities published on npm and open-sourced on GitHub.
          </p>
        </div>

        <a
          href={`https://github.com/${PERSONAL_PROFILE.githubHandle}`}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#0f172a] text-xs font-bold transition"
        >
          <span>Open GitHub Profile</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Published Open Source npm Packages (Single Clean List) */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Package className="w-4 h-4 text-emerald-600" />
          <h3 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#475569]">
            Published npm Packages ({NPM_PACKAGES.length})
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {NPM_PACKAGES.map((pkg) => {
            const isCopied = copiedPkg === pkg.name;
            return (
              <article
                key={pkg.name}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <SafeImage
                      src={pkg.image}
                      alt={`${pkg.name} npm package logo`}
                      fallbackLabel={pkg.name}
                      className="w-14 h-14 rounded-xl object-contain bg-slate-50 border border-slate-200 p-1 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="text-base sm:text-lg font-extrabold text-[#0f172a]">
                          {pkg.name}
                        </h4>
                        <span className="font-mono-label text-[10px] px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                          npm
                        </span>
                      </div>
                      <p className="text-xs text-[#475569]">Published Node.js Package</p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#475569] mt-3 leading-relaxed">
                    {pkg.description}
                  </p>

                  {/* Copyable Install Command */}
                  <div className="mt-3.5 flex items-center justify-between gap-2 rounded-xl bg-[#0f172a] text-slate-100 px-3.5 py-2.5 font-mono-label text-xs">
                    <code className="truncate">{pkg.installCommand}</code>
                    <button
                      type="button"
                      onClick={() => handleCopyCommand(pkg.name, pkg.installCommand)}
                      className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold transition cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-300">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <ul className="mt-3.5 space-y-1.5 text-xs text-[#334155]">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                  <a
                    href={pkg.npmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#172030] hover:bg-[#0f172a] text-white text-xs font-semibold transition"
                  >
                    View on npm
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={pkg.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0f172a] text-xs font-semibold transition"
                  >
                    Source Code
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
