import { Link } from "react-router-dom";
import { ArrowUpRight, Building2, Calendar, FileText, Landmark, ReceiptText } from "lucide-react";
import StatusBadge from "../common/StatusBadge";
import { useLanguage } from "../../context/LanguageContext";

const icons = {
  rti: FileText,
  scheme: Landmark,
  consumer: ReceiptText,
  electricity: ReceiptText,
  water: ReceiptText,
  general_civic: FileText,
};

export default function CaseCard({
  _id,
  id,
  title,
  category,
  status = "active",
  urgency = "normal",
  authority,
  createdAt,
  updatedAt,
  updated,
  nextStep
}) {
  const { lang } = useLanguage();
  const caseId = _id || id;
  const isHindi = lang === "hi";
  const Icon = icons[category] || FileText;

  const authorityName = authority?.name || authority?.department || (isHindi ? "संबंधित विभाग" : "Relevant Authority");

  const formattedDate = createdAt
    ? new Date(createdAt).toLocaleDateString(isHindi ? "hi-IN" : "en-US", {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    : updated || (isHindi ? "हाल ही में" : "Recently");

  const urgencyBadgeColor = {
    low: "bg-slate-100 text-slate-600 border-slate-200",
    normal: "bg-blue-50 text-blue-700 border-blue-200",
    high: "bg-amber-50 text-amber-700 border-amber-200",
    urgent: "bg-rose-50 text-rose-700 border-rose-200",
  };

  const urgencyLabels = {
    low: isHindi ? "कम" : "Low",
    normal: isHindi ? "सामान्य" : "Normal",
    high: isHindi ? "उच्च" : "High",
    urgent: isHindi ? "गंभीर" : "Urgent",
  };

  return (
    <Link
      to={`/case/${caseId}`}
      className="group card block p-5 transition hover:-translate-y-0.5 hover:border-navy-200 hover:shadow-md flex flex-col justify-between"
    >
      <div>
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy-700">
              <Icon size={18} />
            </div>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 border border-slate-200">
              {category || "civic"}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <StatusBadge status={status} />
            <ArrowUpRight size={16} className="text-slate-300 transition group-hover:text-navy-700" />
          </div>
        </div>

        <h3 className="text-sm font-extrabold text-slate-900 line-clamp-2 leading-snug">
          {title}
        </h3>

        <div className="mt-3 space-y-2 text-xs text-slate-600">
          <div className="flex items-center gap-1.5 text-slate-600 font-semibold">
            <Building2 size={14} className="shrink-0 text-slate-400" />
            <span className="truncate">{authorityName}</span>
          </div>

          {urgency && (
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase">{isHindi ? "प्राथमिकता:" : "Urgency:"}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${urgencyBadgeColor[urgency] || urgencyBadgeColor.normal}`}>
                {urgencyLabels[urgency] || urgency}
              </span>
            </div>
          )}

          {nextStep && (
            <div className="mt-2 text-[11px] font-medium text-teal-800 bg-teal-50/70 p-2.5 rounded-xl border border-teal-100 line-clamp-2">
              <span className="font-bold">{isHindi ? "अगला कदम: " : "Next step: "}</span>
              {nextStep}
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400 font-semibold">
        <span className="flex items-center gap-1">
          <Calendar size={12} /> {formattedDate}
        </span>
        <span className="font-mono text-[10px]">ID: {String(caseId).slice(-6)}</span>
      </div>
    </Link>
  );
}