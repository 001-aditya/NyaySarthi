import { Link } from "react-router-dom";
import { FolderOpen } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function EmptyState({
  icon: Icon = FolderOpen,
  title,
  description,
  actionLabel,
  actionTo
}) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 px-6 py-16 text-center">
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-slate-100 text-slate-400">
        <Icon size={24} />
      </div>
      <h3 className="text-base font-bold text-slate-700">{title || t("common.empty")}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500">{description || t("landing.heroSubtitle")}</p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn-primary mt-5">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
