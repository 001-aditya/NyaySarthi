import { ExternalLink, ShieldCheck } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function SourceCard({
  source = "Official Government Source",
  section = "Relevant procedure",
  page,
  lastVerified,
  verified = true,
  badge
}) {
  const { t } = useLanguage();

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
      <div className="flex items-start gap-3">
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-teal-100 text-teal-700">
          <ShieldCheck size={16} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="text-xs font-bold text-slate-800">{source}</p>
            {verified && (
              <span className="shrink-0 rounded bg-teal-50 px-1.5 py-0.5 text-[9px] font-bold text-teal-700">
                {t("common.verified")}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-[11px] text-slate-500">{section}</p>
          {(page || lastVerified) && (
            <div className="mt-1.5 flex flex-wrap gap-3 text-[10px] text-slate-400">
              {page && <span>{page}</span>}
              {lastVerified && <span>Verified: {lastVerified}</span>}
            </div>
          )}
          {badge && (
            <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-[9px] font-bold text-teal-700">
              <ShieldCheck size={10} /> {badge}
            </div>
          )}
        </div>
        <button className="shrink-0 text-slate-400 transition hover:text-navy-700" aria-label={`${t("common.viewSource")}: ${source}`}>
          <ExternalLink size={14} />
        </button>
      </div>
    </div>
  );
}