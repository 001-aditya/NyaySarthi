import { NavLink } from "react-router-dom";
import {
  Home, FolderOpen, MessageCircle, FileText, Landmark, MapPin,
  Languages, Files, Settings, ChevronLeft, ChevronRight
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import logoSrc from "../../assets/logo.jpeg";

export default function Sidebar({ collapsed, onToggle }) {
  const { t } = useLanguage();

  const navItems = [
    { to: "/dashboard", labelKey: "nav.home", icon: Home },
    { to: "/saved",     labelKey: "nav.cases", icon: FolderOpen },
    { to: "/chat",      labelKey: "nav.chat", icon: MessageCircle },
    { to: "/rti",       labelKey: "nav.rti", icon: FileText },
    { to: "/schemes",   labelKey: "nav.schemes", icon: Landmark },
    { to: "/authority", labelKey: "nav.authority", icon: MapPin },
    { to: "/translate", labelKey: "nav.translate", icon: Languages },
  ];

  const libraryItems = [
    { to: "/documents", labelKey: "nav.documents", icon: Files },
    { to: "/settings",  labelKey: "nav.settings", icon: Settings },
  ];

  return (
    <aside
      className={`${collapsed ? "w-[78px]" : "w-[248px]"} fixed left-0 top-0 z-30 hidden h-screen flex-col border-r border-slate-200 bg-white transition-all duration-300 lg:flex`}
    >
      {/* Brand */}
      <div className="flex h-[64px] items-center gap-3 border-b border-slate-100 px-4">
        <div className="grid h-12 w-12 shrink-0 overflow-hidden place-items-center rounded-xl bg-navy-700 text-white shadow-sm">
          <img src={logoSrc} alt="NyaySarthi Logo" className="h-full w-full object-cover" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <div className="text-[17px] font-extrabold tracking-tight text-navy-700">NyaySarthi</div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">न्यायसारथी</div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {!collapsed && (
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">
            {t("nav.workspace")}
          </p>
        )}
        <div className="space-y-0.5">
          {navItems.map(({ to, labelKey, icon: Icon }) => {
            const label = t(labelKey);
            return (
              <NavLink
                key={to}
                to={to}
                title={collapsed ? label : undefined}
                aria-label={label}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-navy-700 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-50 hover:text-navy-700"
                  }`
                }
              >
                <Icon size={18} className="shrink-0" />
                {!collapsed && <span className="truncate">{label}</span>}
              </NavLink>
            );
          })}
        </div>

        {!collapsed && (
          <p className="px-3 pb-2 pt-6 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">
            {t("nav.library")}
          </p>
        )}
        <div className="space-y-0.5">
          {libraryItems.map(({ to, labelKey, icon: Icon }) => {
            const label = t(labelKey);
            return (
              <NavLink
                key={to}
                to={to}
                title={collapsed ? label : undefined}
                aria-label={label}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                    isActive ? "bg-navy-100 text-navy-700" : "text-slate-600 hover:bg-slate-50"
                  }`
                }
              >
                <Icon size={18} className="shrink-0" />
                {!collapsed && <span className="truncate">{label}</span>}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Help card */}
      {!collapsed && (
        <div className="m-3 rounded-2xl bg-gradient-to-br from-navy-700 to-navy-800 p-4 text-white">
          <div className="mb-2 text-sm font-bold">{t("nav.help")}</div>
          <p className="mb-3 text-xs leading-5 text-white/70">{t("nav.helpDesc")}</p>
          <NavLink to="/case/new" className="inline-flex rounded-lg bg-white/10 px-3 py-2 text-xs font-bold transition hover:bg-white/20">
            {t("nav.helpCta")}
          </NavLink>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="absolute -right-3 top-[58px] grid h-6 w-6 place-items-center rounded-full border border-slate-200 bg-white text-slate-400 shadow-sm transition hover:text-navy-700"
      >
        {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
      </button>
    </aside>
  );
}