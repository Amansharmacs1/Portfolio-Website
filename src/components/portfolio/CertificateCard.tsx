import { BadgeCheck, ExternalLink } from 'lucide-react';
import type { CertificationItem } from '../../data/achievements';

interface CertificateCardProps {
  certificate: CertificationItem;
}

export function CertificateCard({ certificate }: CertificateCardProps) {
  return (
    <article className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 text-amber-600 mb-2">
          <BadgeCheck className="w-4 h-4 shrink-0" />
          <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#64748b]">
            {certificate.issuer}
          </span>
        </div>
        <h4 className="text-sm sm:text-base font-extrabold text-[#0f172a]">
          {certificate.title}
        </h4>
        <p className="text-xs font-semibold text-[#0f766e] mt-1">{certificate.focus}</p>
        <p className="text-xs text-[#475569] leading-relaxed mt-2">
          {certificate.description}
        </p>
      </div>

      {certificate.verificationUrl && (
        <div className="mt-3 pt-2.5 border-t border-slate-100">
          <a
            href={certificate.verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#172030] hover:text-[#0d9488] transition"
          >
            <span>Reference on Portfolio</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}
    </article>
  );
}
