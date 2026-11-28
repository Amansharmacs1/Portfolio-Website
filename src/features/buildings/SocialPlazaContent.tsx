import { useState } from 'react';
import { Check, Copy, ExternalLink, FileText, Mail } from 'lucide-react';
import { PERSONAL_PROFILE, SOCIAL_LINKS } from '../../data/socialLinks';

export function SocialPlazaContent() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored gracefully if clipboard permissions are restricted
    }
  };

  return (
    <div className="space-y-6">
      {/* Direct Contact Card */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#0284c7]">
            Direct Contact Storefront
          </span>
          <h3 className="text-lg sm:text-xl font-extrabold text-[#0f172a] mt-0.5">
            Let&apos;s Connect & Collaborate
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] mt-1">
            Reach out directly via email at{' '}
            <span className="font-mono-label font-semibold text-[#0f172a]">
              {PERSONAL_PROFILE.email}
            </span>{' '}
            or visit any verified storefront below.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <a
            href={`mailto:${PERSONAL_PROFILE.email}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs font-semibold transition"
          >
            <Mail className="w-3.5 h-3.5" />
            Send Email
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0f172a] text-xs font-semibold transition cursor-pointer"
          >
            {copiedEmail ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Storefront Directory Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SOCIAL_LINKS.map((item) => {
          const isResume = item.id === 'resume';
          return (
            <article
              key={item.id}
              className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-sm font-extrabold text-[#0f172a]">{item.label}</span>
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: item.accentColor }}
                  />
                </div>
                <p className="font-mono-label text-xs font-semibold text-[#0f766e] break-all">
                  {item.handle}
                </p>
                <p className="text-xs text-[#475569] mt-2 leading-relaxed">{item.description}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100">
                {item.url ? (
                  <a
                    href={item.url}
                    target={item.url.startsWith('mailto:') ? undefined : '_blank'}
                    rel={item.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#172030] hover:bg-[#0f172a] text-white text-xs font-semibold transition"
                  >
                    <span>Open {item.label}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : isResume ? (
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={PERSONAL_PROFILE.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#172030] hover:bg-[#0f172a] text-white text-xs font-semibold transition"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Visit amansharma.space
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
