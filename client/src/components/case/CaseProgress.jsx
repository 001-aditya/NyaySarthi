import { Check, MessageCircle, Search, ShieldCheck, FileText, ClipboardList, Zap, RefreshCw } from "lucide-react";

const steps = [
  { label: "Understand", icon: MessageCircle },
  { label: "Find", icon: Search },
  { label: "Verify", icon: ShieldCheck },
  { label: "Explain", icon: FileText },
  { label: "Prepare", icon: ClipboardList },
  { label: "Act", icon: Zap },
  { label: "Follow-up", icon: RefreshCw }
];

function getStepStatus(index, current) {
  if (index < current) return "completed";
  if (index === current) return "current";
  return "pending";
}

export default function CaseProgress({ current = 0 }) {
  return (
    <>
      {/* Desktop: horizontal */}
      <div className="hidden items-center justify-between sm:flex">
        {steps.map(({ label, icon: Icon }, index) => {
          const status = getStepStatus(index, current);
          return (
            <div key={label} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`grid h-9 w-9 place-items-center rounded-full border-2 transition-colors ${
                    status === "completed"
                      ? "border-teal-500 bg-teal-500 text-white"
                      : status === "current"
                      ? "border-navy-700 bg-navy-700 text-white"
                      : "border-slate-200 bg-white text-slate-400"
                  }`}
                >
                  {status === "completed" ? <Check size={15} /> : <Icon size={15} />}
                </div>
                <span
                  className={`text-[10px] font-bold ${
                    status === "completed"
                      ? "text-teal-700"
                      : status === "current"
                      ? "text-navy-700"
                      : "text-slate-400"
                  }`}
                >
                  {label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`mx-1.5 h-px flex-1 transition-colors ${
                    index < current ? "bg-teal-300" : "bg-slate-200"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile: vertical timeline */}
      <div className="space-y-0 sm:hidden">
        {steps.map(({ label, icon: Icon }, index) => {
          const status = getStepStatus(index, current);
          return (
            <div key={label} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <div
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 ${
                    status === "completed"
                      ? "border-teal-500 bg-teal-500 text-white"
                      : status === "current"
                      ? "border-navy-700 bg-navy-700 text-white"
                      : "border-slate-200 bg-white text-slate-400"
                  }`}
                >
                  {status === "completed" ? <Check size={13} /> : <Icon size={13} />}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-6 w-px ${
                      index < current ? "bg-teal-300" : "bg-slate-200"
                    }`}
                  />
                )}
              </div>
              <div className="pb-5 pt-1">
                <span
                  className={`text-xs font-bold ${
                    status === "completed"
                      ? "text-teal-700"
                      : status === "current"
                      ? "text-navy-700"
                      : "text-slate-400"
                  }`}
                >
                  {label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}