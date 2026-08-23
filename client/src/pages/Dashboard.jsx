import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, FileText, Landmark, MapPin, MessageCircle, Plus, Languages, Sparkles, ShieldCheck, Mic } from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import CaseCard from "../components/case/CaseCard";
import { useLanguage } from "../context/LanguageContext";
import api from "../services/api";

const featureRoutes = ["/chat", "/rti", "/schemes", "/authority", "/translate"];
const featureColors = [
  "bg-violet-50 text-violet-700",
  "bg-blue-50 text-blue-700",
  "bg-emerald-50 text-emerald-700",
  "bg-amber-50 text-amber-700",
  "bg-rose-50 text-rose-700",
];
const featureIcons = [MessageCircle, FileText, Landmark, MapPin, Languages];

export default function Dashboard() {
  const [problem, setProblem] = useState("");
  const [cases, setCases] = useState([]);
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const isHindi = lang === "hi";

  const features = t("dashboard.features");
  const quickPrompts = t("dashboard.quickPrompts");
  const trustPoints = t("dashboard.trustPoints");

  useEffect(() => {
    async function loadCases() {
      try {
        const data = await api.getCases();
        if (Array.isArray(data)) {
          setCases(data.slice(0, 4));
        }
      } catch {
        // silent fallback for dashboard preview
      }
    }
    loadCases();
  }, []);

  const handleStart = () => {
    if (problem.trim()) {
      navigate("/chat", { state: { initialMessage: problem } });
    } else {
      navigate("/chat");
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow={t("dashboard.eyebrow")}
        title={t("dashboard.greeting")}
        description={t("dashboard.subtitle")}
        action={
          <Link to="/chat" className="btn-primary">
            <Plus size={16} /> {t("nav.newCase")}
          </Link>
        }
      />

      {/* Problem input card */}
      <div className="card mb-7 overflow-hidden p-5 md:p-7">
        <div className="mb-2 flex items-center gap-2 text-xs font-bold text-teal-700">
          <Sparkles size={14} /> {t("dashboard.problemTag")}
        </div>
        <h2 className="text-lg font-extrabold text-slate-900 md:text-xl">
          {t("dashboard.problemTitle")}
        </h2>
        <p className="mt-1 max-w-xl text-sm text-slate-500">
          {t("dashboard.problemSubtitle")}
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <input
              type="text"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleStart(); }}
              className="input w-full pr-12"
              placeholder={t("dashboard.placeholder")}
              aria-label={t("dashboard.problemTitle")}
            />
            <button
              aria-label={t("chat.micLabel")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-navy-700"
            >
              <Mic size={18} />
            </button>
          </div>
          <button
            onClick={handleStart}
            className="btn-primary shrink-0 px-6"
          >
            {t("dashboard.cta")} <ArrowRight size={16} />
          </button>
        </div>

        <p className="mt-4 text-xs font-semibold text-slate-400">{t("dashboard.quickPromptsTitle")}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {Array.isArray(quickPrompts) && quickPrompts.map((x) => (
            <button
              key={x}
              onClick={() => { setProblem(x); }}
              className="rounded-full border border-slate-200 px-4 py-2 text-left text-xs font-semibold text-slate-600 transition hover:border-navy-100 hover:bg-navy-50 min-h-[40px] flex items-center"
            >
              {x}
            </button>
          ))}
        </div>
      </div>

      {/* Feature cards */}
      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {Array.isArray(features) && features.map(({ title, desc }, i) => {
          const Icon = featureIcons[i];
          return (
            <Link key={featureRoutes[i]} to={featureRoutes[i]} className="card group p-4 transition hover:-translate-y-0.5 hover:border-navy-100">
              <div className={`mb-3 grid h-10 w-10 place-items-center rounded-xl ${featureColors[i]}`}>
                <Icon size={18} />
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-800">{title}</h3>
                  <p className="mt-0.5 text-[11px] leading-5 text-slate-500">{desc}</p>
                </div>
                <ArrowRight size={14} className="mt-1 shrink-0 text-slate-300 transition group-hover:text-navy-700" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent cases + Trust */}
      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="eyebrow">{t("dashboard.recentEyebrow")}</p>
              <h2 className="mt-1 text-lg font-extrabold text-slate-900">{t("dashboard.recentTitle")}</h2>
            </div>
            <Link to="/saved" className="text-xs font-bold text-navy-700 hover:underline">{t("common.viewAll")}</Link>
          </div>
          {cases.length === 0 ? (
            <div className="card p-6 text-center text-xs text-slate-500 font-medium">
              {isHindi ? "अभी कोई सहेजा गया मामला नहीं है।" : "No saved cases yet."}
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-2">
              {cases.map((c) => <CaseCard key={c._id || c.id} {...c} />)}
            </div>
          )}
        </section>

        <aside className="card p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-100 text-teal-700">
              <ShieldCheck size={17} />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-800">{t("dashboard.trustTitle")}</h3>
              <p className="text-[11px] text-slate-400">{t("dashboard.trustSubtitle")}</p>
            </div>
          </div>
          <div className="space-y-2.5">
            {Array.isArray(trustPoints) && trustPoints.map(([title, desc]) => (
              <div key={title} className="rounded-xl bg-slate-50 p-3">
                <div className="text-xs font-bold text-slate-700">{title}</div>
                <div className="mt-0.5 text-[11px] leading-5 text-slate-500">{desc}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}