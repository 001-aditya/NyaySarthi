import PageHeader from "../components/common/PageHeader";
import { useLanguage } from "../context/LanguageContext";

export default function Settings() {
  const { lang, setLang, t } = useLanguage();
  const notifItems = t("settings.notifItems");

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        eyebrow={t("settings.eyebrow")}
        title={t("settings.title")}
        description={t("settings.description")}
      />

      <div className="space-y-4">
        {/* Profile */}
        <section className="card p-5">
          <h2 className="font-extrabold text-slate-800">{t("settings.profile")}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-bold text-slate-600">{t("settings.name")}</span>
              <input className="input mt-2" defaultValue="Aditya" aria-label={t("settings.name")} />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-slate-600">{t("settings.state")}</span>
              <input className="input mt-2" defaultValue="Uttar Pradesh" aria-label={t("settings.state")} />
            </label>
          </div>
        </section>

        {/* Language */}
        <section className="card p-5">
          <h2 className="font-extrabold text-slate-800">{t("settings.language")}</h2>
          <p className="mt-1 text-xs text-slate-500">{t("settings.languageDesc")}</p>
          <div className="mt-4 space-y-2">
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-navy-100 hover:bg-navy-50/40">
              <input
                type="radio"
                name="language"
                value="en"
                checked={lang === "en"}
                onChange={() => setLang("en")}
                className="h-4 w-4 text-navy-700"
              />
              <div>
                <div className="text-sm font-bold text-slate-800">{t("settings.langEn")}</div>
                <div className="text-xs text-slate-400">English interface</div>
              </div>
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-navy-100 hover:bg-navy-50/40">
              <input
                type="radio"
                name="language"
                value="hi"
                checked={lang === "hi"}
                onChange={() => setLang("hi")}
                className="h-4 w-4 text-navy-700"
              />
              <div>
                <div className="text-sm font-bold text-slate-800">{t("settings.langHi")}</div>
                <div className="text-xs text-slate-400">हिंदी इंटरफ़ेस</div>
              </div>
            </label>
          </div>
        </section>

        {/* Response Style */}
        <section className="card p-5">
          <h2 className="font-extrabold text-slate-800">{t("settings.responseStyle")}</h2>
          <div className="mt-4 space-y-2">
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-navy-200 bg-navy-50/50 p-4">
              <input type="radio" name="style" defaultChecked className="h-4 w-4 text-navy-700" />
              <div>
                <div className="text-sm font-bold text-slate-800">{t("settings.styleSimple")}</div>
                <div className="text-xs text-slate-500">{t("settings.styleSimpleDesc")}</div>
              </div>
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-navy-100">
              <input type="radio" name="style" className="h-4 w-4 text-navy-700" />
              <div>
                <div className="text-sm font-bold text-slate-800">{t("settings.styleDetailed")}</div>
                <div className="text-xs text-slate-500">{t("settings.styleDetailedDesc")}</div>
              </div>
            </label>
          </div>
        </section>

        {/* Notifications */}
        <section className="card p-5">
          <h2 className="font-extrabold text-slate-800">{t("settings.notifications")}</h2>
          <div className="mt-4 space-y-3">
            {Array.isArray(notifItems) && notifItems.map(([title, desc]) => (
              <label key={title} className="flex items-start gap-3 rounded-xl border border-slate-200 p-3">
                <input type="checkbox" defaultChecked className="mt-1 h-4 w-4 rounded border-slate-300 text-navy-700" />
                <div>
                  <div className="text-sm font-bold text-slate-700">{title}</div>
                  <div className="text-xs text-slate-500">{desc}</div>
                </div>
              </label>
            ))}
          </div>
        </section>

        {/* Privacy */}
        <section className="card p-5">
          <h2 className="font-extrabold text-slate-800">{t("settings.privacy")}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">{t("settings.privacyDesc")}</p>
        </section>

        <div className="flex justify-end pb-4">
          <button className="btn-primary">{t("settings.save")}</button>
        </div>
      </div>
    </div>
  );
}
