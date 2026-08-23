import { AlertTriangle } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function ErrorState({
  title,
  description,
  onRetry
}) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-red-100 bg-red-50/50 px-6 py-16 text-center">
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-red-100 text-red-600">
        <AlertTriangle size={24} />
      </div>
      <h3 className="text-base font-bold text-slate-700">{title || t("error.generic").split(".")[0]}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500">{description || t("error.generic")}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-primary mt-5">
          {t("common.retry")}
        </button>
      )}
    </div>
  );
}
