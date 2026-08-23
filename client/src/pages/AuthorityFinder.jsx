import { useState } from "react";
import { ArrowRight, Building2, CheckCircle2, Globe, ExternalLink } from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import SourceCard from "../components/common/SourceCard";
import { useLanguage } from "../context/LanguageContext";
import api from "../services/api";

export default function AuthorityFinder() {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState(
    lang === "hi"
      ? "मेरी सड़क निर्माण की शिकायत हल नहीं हो रही है।"
      : "My complaint about road construction is not being resolved."
  );
  const [found, setFound] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [authority, setAuthority] = useState(null);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const response = await api.findAuthority({
        message: query,
        language: lang,
      });
      // Map API response fields to UI fields
      const mapped = {
        name: response.authority || response.authorityEn || "",
        nameEn: response.authorityEn || response.authority || "",
        department: response.department || "",
        jurisdiction: response.jurisdiction || "",
        responsibility: response.whatTheyHandle || response.reason || "",
        contact: response.helplineNumber || "",
        website: response.officialWebsite || "",
        matchReason: response.reason || response.whyAuthority || "",
      };
      setAuthority(mapped);
      setFound(true);
    } catch (e) {
      console.error(e);
      setError(e.message || "Failed to fetch authority");
    } finally {
      setLoading(false);
    }
  };

  const details = authority
    ? [
        [t("authority.department"), authority.department],
        [t("authority.jurisdiction"), authority.jurisdiction],
        [t("authority.responsibility"), authority.responsibility],
        [t("authority.contact"), authority.contact],
      ]
    : [];

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        eyebrow={t("authority.eyebrow")}
        title={t("authority.title")}
        description={t("authority.description")}
      />

      {/* Search */}
      <div className="card p-5 md:p-6">
        <p className="mb-3 text-sm font-bold text-slate-700">{t("authority.searchPlaceholder")}</p>
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="input min-h-28 w-full resize-none"
          placeholder={t("authority.searchPlaceholder")}
          aria-label={t("authority.description")}
        />
        <div className="mt-4 flex justify-end">
          <button
            onClick={handleSearch}
            disabled={!query.trim() || loading}
            className="btn-primary disabled:opacity-40"
          >
            {loading ? t("authority.searching") : t("authority.findBtn")} <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* Results */}
      {found && !loading && authority && (
        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_320px]">
          <div className="card p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-100 text-navy-700">
                <Building2 size={21} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-teal-600">{t("authority.likelyAuthority")}</p>
                <h2 className="mt-1 text-xl font-extrabold text-slate-900">{authority.name}</h2>
                {lang === "hi" && (
                  <p className="text-xs font-semibold text-slate-400">
                    {authority.nameEn || "Public Works Department (PWD)"}
                  </p>
                )}
                <p className="mt-2 text-sm leading-6 text-slate-500">{authority.responsibility}</p>
                {/* Save as Case button */}
                <button
                  className="btn-primary mt-4"
                  onClick={async () => {
                    try {
                      await api.createCase({
                        problem: query,
                        authority: authority.name,
                        whyAuthority: authority.matchReason,
                        department: authority.department,
                        jurisdiction: authority.jurisdiction,
                        contact: authority.contact,
                        website: authority.website,
                        status: "open",
                      });
                      alert(t("cases.caseSaved"));
                    } catch (e) {
                      console.error(e);
                      alert(t("error.generic"));
                    }
                  }}
                >
                  {t("cases.saveCase")}
                </button>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {details.map(([label, value]) => (
                <div key={label} className="rounded-xl border border-slate-200 p-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</div>
                  <div className="mt-1 text-sm font-semibold text-slate-700">{value}</div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-teal-100 bg-teal-50 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-teal-800">
                <CheckCircle2 size={14} /> {t("authority.whyMatches")}
              </div>
              <p className="mt-2 text-xs leading-5 text-teal-700">{authority.matchReason}</p>
            </div>

            <div className="mt-5">
              <SourceCard
                source={lang === "hi" ? "आधिकारिक नागरिक प्राधिकरण जानकारी" : "Official civic authority information"}
                section={t("authority.sourceSection")}
                badge={t("common.officialSource")}
              />
            </div>
          </div>

          <aside className="space-y-4">
            <div className="card p-5">
              <p className="eyebrow mb-4">{t("authority.quickInfo")}</p>
              <div className="space-y-4">
                <div>
                  <div className="text-[10px] font-bold uppercase text-slate-400">{t("authority.location")}</div>
                  <div className="mt-1 text-sm font-bold text-slate-800">{authority.jurisdiction || ""}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase text-slate-400">{t("authority.officialWebsite")}</div>
                  <div className="mt-1 flex items-center gap-1 text-sm font-semibold text-navy-700">
                    <Globe size={13} /> {authority.website}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase text-slate-400">{t("authority.nextStep")}</div>
                  <div className="mt-1 text-sm font-bold text-slate-800">{t("authority.nextStepValue")}</div>
                </div>
              </div>
              <button className="btn-primary mt-5 w-full justify-center">
                <ExternalLink size={14} /> {t("authority.officialRoute")}
              </button>
            </div>

            <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
              <div className="text-xs font-bold text-amber-800">{t("authority.note")}</div>
              <p className="mt-1 text-xs leading-5 text-amber-700">{t("authority.noteText")}</p>
            </div>
          </aside>
        </div>
      )}

      {error && (
        <div className="mt-6 text-center text-red-600">
          {error}
        </div>
      )}
    </div>
  );
}