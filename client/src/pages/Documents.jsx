import { FileText, Download, Eye } from "lucide-react";
import PageHeader from "../components/common/PageHeader";

const docs = [
  { name: "RTI Application — Road Construction", type: "RTI", date: "Today" },
  { name: "Consumer Complaint Draft", type: "Complaint", date: "Yesterday" },
  { name: "Scheme Eligibility Notes", type: "Scheme", date: "2 days ago" },
  { name: "Government Notice — Explained", type: "Translation", date: "3 days ago" }
];

const typeColors = {
  RTI: "bg-blue-50 text-blue-700",
  Complaint: "bg-rose-50 text-rose-700",
  Scheme: "bg-emerald-50 text-emerald-700",
  Translation: "bg-violet-50 text-violet-700"
};

export default function Documents() {
  return (
    <div>
      <PageHeader
        eyebrow="Library"
        title="Documents"
        description="Your generated drafts and analyzed government documents."
      />

      <div className="card overflow-hidden">
        {/* Desktop table header */}
        <div className="hidden border-b border-slate-100 px-5 py-3 md:grid md:grid-cols-[1fr_120px_100px_80px] md:gap-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Document</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Type</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Updated</span>
          <span />
        </div>

        {docs.map(({ name, type, date }) => (
          <div
            key={name}
            className="grid items-center gap-3 border-b border-slate-100 px-5 py-4 last:border-0 md:grid-cols-[1fr_120px_100px_80px] md:gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-navy-100 text-navy-700">
                <FileText size={15} />
              </div>
              <div>
                <span className="text-sm font-bold text-slate-800">{name}</span>
                {/* Show type and date on mobile */}
                <div className="mt-0.5 flex gap-3 md:hidden">
                  <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${typeColors[type] || "bg-slate-100 text-slate-600"}`}>{type}</span>
                  <span className="text-xs text-slate-400">{date}</span>
                </div>
              </div>
            </div>
            <span className={`hidden rounded px-2 py-0.5 text-xs font-bold md:inline-block ${typeColors[type] || "bg-slate-100 text-slate-600"}`}>
              {type}
            </span>
            <span className="hidden text-xs text-slate-400 md:block">{date}</span>
            <div className="flex gap-1">
              <button className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-50 hover:text-navy-700" aria-label={`View ${name}`}>
                <Eye size={15} />
              </button>
              <button className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-50 hover:text-navy-700" aria-label={`Download ${name}`}>
                <Download size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
