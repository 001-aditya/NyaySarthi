import { useLanguage } from "../../context/LanguageContext";
import { Loader2 } from "lucide-react";

export function LoadingSpinner({ size = 24, className = "text-navy-700" }) {
  return <Loader2 size={size} className={`animate-spin ${className}`} />;
}

export function DashboardSkeleton() {
  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <div className="skeleton mb-2 h-3 w-20" />
          <div className="skeleton h-8 w-48" />
          <div className="skeleton mt-2 h-4 w-80" />
        </div>
        <div className="skeleton h-10 w-28 rounded-xl" />
      </div>
      <div className="skeleton h-40 rounded-2xl" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="card p-5">
            <div className="skeleton mb-4 h-10 w-10 rounded-xl" />
            <div className="skeleton mb-2 h-4 w-28" />
            <div className="skeleton h-3 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CaseSkeleton() {
  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center gap-3">
        <div className="skeleton h-9 w-9 rounded-lg" />
        <div>
          <div className="skeleton mb-1 h-3 w-16" />
          <div className="skeleton h-6 w-48" />
        </div>
      </div>
      <div className="card p-6">
        <div className="flex items-center justify-between">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className="skeleton h-9 w-9 rounded-full" />
              <div className="skeleton h-3 w-12" />
            </div>
          ))}
        </div>
      </div>
      <div className="card space-y-4 p-6">
        <div className="skeleton h-4 w-32" />
        <div className="skeleton h-3 w-full" />
        <div className="skeleton h-3 w-3/4" />
      </div>
    </div>
  );
}

export function SchemeSkeleton() {
  return (
    <div className="animate-fade-in grid gap-4 lg:grid-cols-2">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="card p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="skeleton mb-2 h-5 w-40" />
              <div className="skeleton h-3 w-full" />
            </div>
            <div className="skeleton h-6 w-24 rounded-full" />
          </div>
          <div className="mt-4 space-y-2">
            <div className="skeleton h-3 w-32" />
            <div className="skeleton h-3 w-28" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ChatTypingIndicator() {
  const { t } = useLanguage();
  return (
    <div className="flex gap-3">
      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy-700 text-white">
        <div className="flex gap-1">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white [animation-delay:0ms]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white [animation-delay:150ms]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white [animation-delay:300ms]" />
        </div>
      </div>
      <div className="rounded-2xl rounded-tl-md bg-slate-50 px-4 py-3 text-sm text-slate-500">
        {t("chat.analyzing")}
      </div>
    </div>
  );
}
