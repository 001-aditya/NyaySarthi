import { NavLink } from "react-router-dom";
import { useEffect, useRef } from "react";
import { X, Home, FolderOpen, MessageCircle, FileText, Landmark, MapPin, Languages, Files, Settings } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import logoSrc from "../../assets/logo.jpeg";

const itemDefs = [
  ["/dashboard", "nav.home",      Home],
  ["/saved",     "nav.cases",     FolderOpen],
  ["/chat",      "nav.chat",      MessageCircle],
  ["/rti",       "nav.rti",       FileText],
  ["/schemes",   "nav.schemes",   Landmark],
  ["/authority", "nav.authority", MapPin],
  ["/translate", "nav.translate", Languages],
  ["/documents", "nav.documents", Files],
  ["/settings",  "nav.settings",  Settings],
];

export default function MobileMenu({ open, onClose }) {
  const { t } = useLanguage();
  const drawerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleEscape = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <div onClick={onClose} className="absolute inset-0 bg-slate-950/30 backdrop-blur-sm" aria-hidden="true" />
      <div ref={drawerRef} className="absolute left-0 top-0 flex h-full w-[85vw] max-w-[320px] animate-slide-in-left flex-col bg-white shadow-2xl">
        <div className="flex h-[64px] items-center justify-between border-b border-slate-100 px-5">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 overflow-hidden place-items-center rounded-lg bg-navy-700 text-white">
              <img src={logoSrc} alt="NyaySarthi Logo" className="h-full w-full object-cover" />
            </div>
            <span className="text-[16px] font-extrabold text-navy-700">NyaySarthi</span>
          </div>
          <button onClick={onClose} aria-label="Close navigation" className="grid h-11 w-11 place-items-center rounded-lg text-slate-400 hover:bg-slate-50">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4">
          <div className="mb-4">
            <input
              type="text"
              placeholder={t("common.search") || "Search..."}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-navy-600 focus:bg-white focus:ring-4 focus:ring-navy-100"
            />
          </div>
          <div className="space-y-1">
            {itemDefs.map(([to, labelKey, Icon]) => {
              const label = t(labelKey);
              return (
                <NavLink
                  key={to}
                  onClick={onClose}
                  to={to}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                      isActive ? "bg-navy-700 text-white" : "text-slate-600 hover:bg-slate-50"
                    }`
                  }
                >
                  <Icon size={18} />
                  {label}
                </NavLink>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-slate-100 p-4">
          <div className="mb-4 flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-teal-100 text-sm font-extrabold text-teal-700">AS</div>
            <div className="text-left">
              <div className="text-sm font-bold text-slate-800">Aditya</div>
              <div className="text-xs text-slate-500">Citizen Profile</div>
            </div>
          </div>
          <NavLink to="/case/new" onClick={onClose} className="btn-primary min-h-[44px] w-full justify-center">
            {t("nav.startNewCase")}
          </NavLink>
        </div>
      </div>
    </div>
  );
}