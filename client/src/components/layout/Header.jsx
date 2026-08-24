import { Bell, Search, Menu } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import logoSrc from "../../assets/logo.jpeg";

export default function Header({ onMenu }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="sticky top-0 z-20 flex h-[64px] items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenu}
          aria-label="Open navigation menu"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50 lg:hidden"
        >
          <Menu size={20} />
        </button>

        {/* Mobile brand */}
        <div className="flex items-center gap-2 lg:hidden">
          <div className="grid h-8 w-8 shrink-0 overflow-hidden place-items-center rounded-lg bg-navy-700 text-white">
            <img src={logoSrc} alt="NyaySarthi Logo" className="h-full w-full object-cover" />
          </div>
          <span className="hidden text-[15px] font-extrabold text-navy-700 xs:block sm:block">NyaySarthi</span>
        </div>

        {/* Desktop search */}
        <div className="relative hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            className="h-10 w-64 rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition focus:border-navy-600 focus:bg-white focus:ring-4 focus:ring-navy-100"
            placeholder={lang === "hi" ? "मामले, दस्तावेज़ खोजें..." : "Search cases, documents..."}
            aria-label="Search cases and documents"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Language switcher */}
        <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-white text-xs font-bold">
          <button
            onClick={() => setLang("en")}
            aria-label="Switch to English"
            className={`px-3 py-2 transition ${
              lang === "en"
                ? "bg-navy-700 text-white"
                : "text-slate-500 hover:bg-slate-50 hover:text-navy-700"
            }`}
          >
            EN
          </button>
          <span className="text-slate-200">|</span>
          <button
            onClick={() => setLang("hi")}
            aria-label="हिंदी में बदलें"
            className={`px-3 py-2 transition ${
              lang === "hi"
                ? "bg-navy-700 text-white"
                : "text-slate-500 hover:bg-slate-50 hover:text-navy-700"
            }`}
          >
            हिंदी
          </button>
        </div>

        <button
          aria-label="Notifications"
          className="relative hidden h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50 sm:grid"
        >
          <Bell size={18} />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-teal-500" aria-hidden="true" />
        </button>

        <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-2 py-1.5 sm:flex">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-teal-100 text-xs font-extrabold text-teal-700">AS</div>
          <div className="hidden text-left md:block">
            <div className="text-xs font-bold text-slate-800">Aditya</div>
            <div className="text-[10px] text-slate-400">{lang === "hi" ? "नागरिक" : "Citizen"}</div>
          </div>
        </div>
      </div>
    </header>
  );
}