import { useLanguage } from "../../context/LanguageContext";

const badgeConfigs = {
  open: { labelEn: "Open", labelHi: "खुला", style: "bg-amber-50 text-amber-700 border-amber-200" },
  active: { labelEn: "Open", labelHi: "खुला", style: "bg-amber-50 text-amber-700 border-amber-200" },
  in_progress: { labelEn: "In Progress", labelHi: "प्रक्रियाधीन", style: "bg-blue-50 text-blue-700 border-blue-200" },
  "in-progress": { labelEn: "In Progress", labelHi: "प्रक्रियाधीन", style: "bg-blue-50 text-blue-700 border-blue-200" },
  "In Progress": { labelEn: "In Progress", labelHi: "प्रक्रियाधीन", style: "bg-blue-50 text-blue-700 border-blue-200" },
  resolved: { labelEn: "Resolved", labelHi: "हल हुआ", style: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  completed: { labelEn: "Resolved", labelHi: "हल हुआ", style: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  Resolved: { labelEn: "Resolved", labelHi: "हल हुआ", style: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  pending: { labelEn: "Pending", labelHi: "लंबित", style: "bg-violet-50 text-violet-700 border-violet-200" },
  Pending: { labelEn: "Pending", labelHi: "लंबित", style: "bg-violet-50 text-violet-700 border-violet-200" },
};

export default function StatusBadge({ status }) {
  const { lang } = useLanguage();
  const normalizedKey = status ? String(status).toLowerCase().replace(/-/g, "_") : "open";
  const config = badgeConfigs[normalizedKey] || badgeConfigs[status] || {
    labelEn: status || "Open",
    labelHi: status || "खुला",
    style: "bg-slate-50 text-slate-700 border-slate-200"
  };
  const label = lang === "hi" ? config.labelHi : config.labelEn;

  return (
    <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${config.style}`}>
      {label}
    </span>
  );
}