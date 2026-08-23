import { useState } from "react";
import {
  CheckCircle2,
  Circle,
  ArrowRight,
  ShieldCheck,
  FileText,
  Globe,
  Phone,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  BookOpen,
  Save,
} from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import { useLanguage } from "../context/LanguageContext";
import api from "../services/api";

// ─── Quick profile presets ────────────────────────────────────────────────────
const PRESETS_EN = [
  { label: "Farmer", values: { occupation: "Farmer", income: "120000", familySize: "4" } },
  { label: "Student", values: { occupation: "Student", income: "100000", familySize: "3" } },
  { label: "Low-income family", values: { income: "80000", familySize: "5", category: "OBC" } },
  { label: "Senior citizen", values: { occupation: "Retired", income: "60000", familySize: "2" } },
];
const PRESETS_HI = [
  { label: "किसान", values: { occupation: "Farmer", income: "120000", familySize: "4" } },
  { label: "छात्र", values: { occupation: "Student", income: "100000", familySize: "3" } },
  { label: "कम आय परिवार", values: { income: "80000", familySize: "5", category: "OBC" } },
  { label: "वरिष्ठ नागरिक", values: { occupation: "Retired", income: "60000", familySize: "2" } },
];

// ─── Eligibility badge ────────────────────────────────────────────────────────
const STATUS_STYLES = {
  "Potentially eligible": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "May qualify": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "More information needed": "bg-amber-50 text-amber-700 border-amber-200",
  "default": "bg-slate-100 text-slate-600 border-slate-200",
};

function statusStyle(status = "") {
  const key = Object.keys(STATUS_STYLES).find((k) =>
    status.toLowerCase().includes(k.toLowerCase())
  );
  return STATUS_STYLES[key] || STATUS_STYLES["default"];
}

// ─── Individual scheme card ───────────────────────────────────────────────────
function SchemeCard({ scheme, lang, t, onSave }) {
  const [expanded, setExpanded] = useState(false);
  const needsVerification =
    !scheme.officialPortal || scheme.officialPortal === "Needs verification";

  return (
    <div className="card overflow-hidden p-0">
      {/* Header */}
      <div className="border-b border-slate-100 p-5 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="font-extrabold text-slate-900 leading-snug">
              {lang === "hi" && scheme.nameHi ? scheme.nameHi : scheme.name}
            </h3>
            {lang === "hi" && scheme.nameHi && (
              <p className="mt-0.5 text-[11px] font-semibold text-slate-400">{scheme.name}</p>
            )}
            {scheme.ministry && (
              <p className="mt-1 text-[11px] text-slate-500">{scheme.ministry}</p>
            )}
          </div>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${statusStyle(
              scheme.eligibilityStatus
            )}`}
          >
            {scheme.eligibilityStatus || t("schemes.mayQualify")}
          </span>
        </div>

        {/* Why it may match */}
        {scheme.eligibilityReason && (
          <div className="mt-3 rounded-xl bg-slate-50 p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              {t("schemes.whyMatch")}
            </div>
            <p className="text-xs leading-5 text-slate-600">{scheme.eligibilityReason}</p>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-5 pt-4 space-y-4">
        {/* Benefit */}
        {scheme.benefit && (
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              {t("schemes.benefit")}
            </div>
            <p className="text-sm font-semibold text-slate-700">{scheme.benefit}</p>
          </div>
        )}

        {/* Checks (matched criteria) */}
        {scheme.checks?.length > 0 && (
          <div className="space-y-1.5">
            {scheme.checks.map((c, i) => (
              <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                <CheckCircle2 size={14} className="shrink-0 text-teal-500" /> {c}
              </div>
            ))}
          </div>
        )}

        {/* Missing info */}
        {scheme.missing?.length > 0 && (
          <div className="space-y-1.5">
            {scheme.missing.map((m, i) => (
              <div key={i} className="flex items-center gap-2 text-xs font-semibold text-amber-700">
                <Circle size={14} className="shrink-0 text-amber-400" /> {m}
              </div>
            ))}
          </div>
        )}

        {/* Expand / collapse for documents + how to apply */}
        <button
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-1 text-xs font-bold text-navy-700 hover:underline"
          aria-expanded={expanded}
        >
          {expanded ? (
            <>
              {t("schemes.showLess")} <ChevronUp size={13} />
            </>
          ) : (
            <>
              {t("schemes.showMore")} <ChevronDown size={13} />
            </>
          )}
        </button>

        {expanded && (
          <div className="space-y-4 pt-1">
            {/* Documents */}
            {scheme.documents?.length > 0 && (
              <div>
                <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <FileText size={12} /> {t("schemes.requiredDocs")}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {scheme.documents.map((doc, i) => (
                    <span
                      key={i}
                      className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600"
                    >
                      {doc}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* How to apply */}
            {scheme.howToApply && (
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  {t("schemes.howToApply")}
                </div>
                <p className="text-xs leading-5 text-slate-600">{scheme.howToApply}</p>
              </div>
            )}

            {/* Official portal + helpline */}
            <div className="flex flex-wrap gap-3">
              {scheme.officialPortal && scheme.officialPortal !== "Needs verification" && (
                <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-700">
                  <Globe size={13} />
                  <a
                    href={`https://${scheme.officialPortal}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2"
                  >
                    {scheme.officialPortal}
                  </a>
                </div>
              )}
              {scheme.helpline && scheme.helpline !== "Needs verification" && (
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                  <Phone size={13} /> {scheme.helpline}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="border-t border-slate-100 pt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {needsVerification ? (
              <span className="flex items-center gap-1 text-[10px] font-bold text-amber-700">
                <AlertTriangle size={11} /> {t("schemes.verificationRequired")}
              </span>
            ) : (
              <span className="flex items-center gap-1 text-[10px] font-bold text-teal-700">
                <ShieldCheck size={12} /> {t("schemes.sourceBacked")}
              </span>
            )}
          </div>
          <button
            onClick={() => onSave(scheme)}
            className="flex items-center gap-1 text-xs font-bold text-navy-700 hover:underline"
          >
            <Save size={12} /> {t("cases.saveCase")}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function Schemes() {
  const { lang, t } = useLanguage();

  const presets = lang === "hi" ? PRESETS_HI : PRESETS_EN;

  // Form state
  const [form, setForm] = useState({
    state: "",
    district: "",
    income: "",
    occupation: "",
    familySize: "",
    category: "",
    age: "",
    gender: "",
    extra: "",
  });

  // API state
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [saveStatus, setSaveStatus] = useState({});

  const set = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const applyPreset = (preset) => {
    setForm((prev) => ({ ...prev, ...preset.values }));
    setResult(null);
    setError(null);
  };

  const hasProfile =
    form.state || form.income || form.occupation || form.familySize || form.category;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!hasProfile) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await api.matchSchemes({
        state: form.state || undefined,
        income: form.income || undefined,
        occupation: form.occupation || undefined,
        familySize: form.familySize || undefined,
        category: form.category || undefined,
        language: lang,
      });
      setResult(data);
    } catch (err) {
      console.error(err);
      setError(err.message || "API error");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  const handleSaveScheme = async (scheme) => {
    const key = scheme.name;
    setSaveStatus((prev) => ({ ...prev, [key]: "saving" }));
    try {
      await api.createCase({
        title:
          lang === "hi" && scheme.nameHi
            ? `योजना: ${scheme.nameHi}`
            : `Scheme: ${scheme.name}`,
        description: `${t("schemes.profileLabel")}: ${JSON.stringify(form, null, 2)}\n\n${scheme.eligibilityReason || ""}`,
        category: "scheme",
        language: lang,
        summary: scheme.benefit || "",
        authority: {
          name: scheme.ministry || "",
          department: scheme.ministry || "",
          nextAction: scheme.howToApply || "",
          officialSource: scheme.officialPortal || "",
        },
        documents: scheme.documents || [],
        nextStep: scheme.howToApply || "",
        status: "active",
      });
      setSaveStatus((prev) => ({ ...prev, [key]: "saved" }));
      setTimeout(
        () => setSaveStatus((prev) => ({ ...prev, [key]: null })),
        3000
      );
    } catch (err) {
      console.error(err);
      setSaveStatus((prev) => ({ ...prev, [key]: "error" }));
    }
  };

  // ── Input classes ────────────────────────────────────────────────────────
  const inputCls = "input w-full";
  const labelCls = "block text-xs font-bold text-slate-600 mb-1.5";
  const optionalCls = "ml-1 text-[10px] font-normal text-slate-400";

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        eyebrow={t("schemes.eyebrow")}
        title={t("schemes.title")}
        description={t("schemes.description")}
      />

      {/* ── Profile Form ─────────────────────────────────────────────────── */}
      {!result && (
        <form onSubmit={handleSubmit} noValidate>
          {/* Quick presets */}
          <div className="mb-5">
            <p className="mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
              {t("schemes.quickStart")}
            </p>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => applyPreset(p)}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-navy-400 hover:text-navy-700 transition-colors"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="card p-5 md:p-6 space-y-6">
            {/* Section 1 — About you */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-teal-600 mb-4">
                {t("schemes.sectionAbout")}
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>{t("schemes.stateLabel")}</label>
                  <input
                    type="text"
                    className={inputCls}
                    value={form.state}
                    onChange={set("state")}
                    placeholder={t("schemes.statePlaceholder")}
                  />
                </div>
                <div>
                  <label className={labelCls}>
                    {t("schemes.districtLabel")}
                    <span className={optionalCls}>({t("schemes.optional")})</span>
                  </label>
                  <input
                    type="text"
                    className={inputCls}
                    value={form.district}
                    onChange={set("district")}
                    placeholder={t("schemes.districtPlaceholder")}
                  />
                </div>
                <div>
                  <label className={labelCls}>
                    {t("schemes.ageLabel")}
                    <span className={optionalCls}>({t("schemes.optional")})</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    className={inputCls}
                    value={form.age}
                    onChange={set("age")}
                    placeholder="e.g. 35"
                  />
                </div>
                <div>
                  <label className={labelCls}>
                    {t("schemes.genderLabel")}
                    <span className={optionalCls}>({t("schemes.optional")})</span>
                  </label>
                  <select className={inputCls} value={form.gender} onChange={set("gender")}>
                    <option value="">{t("schemes.selectGender")}</option>
                    <option value="Male">{t("schemes.genderMale")}</option>
                    <option value="Female">{t("schemes.genderFemale")}</option>
                    <option value="Other">{t("schemes.genderOther")}</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2 — Your situation */}
            <div className="border-t border-slate-100 pt-5">
              <p className="text-[10px] font-bold uppercase tracking-widest text-teal-600 mb-4">
                {t("schemes.sectionSituation")}
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>{t("schemes.incomeLabel")}</label>
                  <input
                    type="text"
                    className={inputCls}
                    value={form.income}
                    onChange={set("income")}
                    placeholder={t("schemes.incomePlaceholder")}
                  />
                  <p className="mt-1 text-[10px] text-slate-400">{t("schemes.incomeHint")}</p>
                </div>
                <div>
                  <label className={labelCls}>{t("schemes.occupationLabel")}</label>
                  <input
                    type="text"
                    className={inputCls}
                    value={form.occupation}
                    onChange={set("occupation")}
                    placeholder={t("schemes.occupationPlaceholder")}
                  />
                </div>
                <div>
                  <label className={labelCls}>{t("schemes.familySizeLabel")}</label>
                  <input
                    type="number"
                    min="1"
                    className={inputCls}
                    value={form.familySize}
                    onChange={set("familySize")}
                    placeholder="e.g. 4"
                  />
                </div>
                <div>
                  <label className={labelCls}>
                    {t("schemes.categoryLabel")}
                    <span className={optionalCls}>({t("schemes.optional")})</span>
                  </label>
                  <select className={inputCls} value={form.category} onChange={set("category")}>
                    <option value="">{t("schemes.selectCategory")}</option>
                    <option value="General">General</option>
                    <option value="OBC">OBC</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                    <option value="EWS">EWS</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className={labelCls}>
                  {t("schemes.extraLabel")}
                  <span className={optionalCls}>({t("schemes.optional")})</span>
                </label>
                <textarea
                  className="input w-full resize-none min-h-20"
                  value={form.extra}
                  onChange={set("extra")}
                  placeholder={t("schemes.extraPlaceholder")}
                />
              </div>
            </div>

            {/* Submit */}
            <div className="border-t border-slate-100 pt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-400 max-w-sm">{t("schemes.formNote")}</p>
              <button
                type="submit"
                disabled={!hasProfile || loading}
                className="btn-primary disabled:opacity-40"
              >
                {loading ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" />{" "}
                    {t("schemes.searching")}
                  </>
                ) : (
                  <>
                    {t("schemes.findBtn")} <ArrowRight size={15} />
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* ── Error ────────────────────────────────────────────────────────── */}
      {error && (
        <div className="mt-6 rounded-2xl border border-red-100 bg-red-50 p-5 text-center">
          <AlertTriangle className="mx-auto mb-2 text-red-500" size={20} />
          <p className="text-sm font-semibold text-red-700">{t("schemes.errorMsg")}</p>
          <button className="btn-primary mt-4" onClick={handleReset}>
            <RefreshCw size={14} /> {t("common.retry")}
          </button>
        </div>
      )}

      {/* ── Results ──────────────────────────────────────────────────────── */}
      {result && !error && (
        <div className="mt-0">
          {/* Profile summary bar */}
          <div className="card mb-6 bg-gradient-to-r from-navy-700 to-navy-800 p-5 text-white">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-2">
                  {t("schemes.profileLabel")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    form.state,
                    form.occupation,
                    form.income && `₹${Number(form.income).toLocaleString("en-IN")}`,
                    form.familySize && `${t("schemes.familyOf")} ${form.familySize}`,
                    form.category,
                  ]
                    .filter(Boolean)
                    .map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                </div>
              </div>
              <button
                onClick={handleReset}
                className="shrink-0 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/20 transition-colors"
              >
                {t("schemes.editProfile")}
              </button>
            </div>
          </div>

          {/* Scheme count */}
          {result.schemes?.length > 0 && (
            <p className="mb-4 text-sm font-bold text-slate-700">
              {t("schemes.foundSchemes").replace("{n}", result.schemes.length)}
            </p>
          )}

          {/* Empty state */}
          {(!result.schemes || result.schemes.length === 0) && (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
              <BookOpen className="mx-auto mb-3 text-slate-400" size={28} />
              <p className="text-sm font-semibold text-slate-600 max-w-md mx-auto">
                {t("schemes.noMatch")}
              </p>
              <button className="btn-primary mt-5" onClick={handleReset}>
                <RefreshCw size={14} /> {t("common.retry")}
              </button>
            </div>
          )}

          {/* Scheme cards grid */}
          <div className="grid gap-5 lg:grid-cols-2">
            {result.schemes?.map((scheme) => (
              <div key={scheme.name} className="relative">
                {saveStatus[scheme.name] === "saved" && (
                  <div className="absolute -top-2 right-3 z-10 rounded-full bg-emerald-600 px-3 py-1 text-[10px] font-bold text-white">
                    {t("cases.caseSaved")} ✓
                  </div>
                )}
                <SchemeCard
                  scheme={scheme}
                  lang={lang}
                  t={t}
                  onSave={handleSaveScheme}
                />
              </div>
            ))}
          </div>

          {/* General advice + disclaimer */}
          {result.generalAdvice && (
            <div className="mt-6 rounded-2xl border border-teal-100 bg-teal-50 p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 shrink-0 text-teal-600" size={18} />
                <div>
                  <p className="text-xs font-bold text-teal-800 mb-1">{t("schemes.generalAdvice")}</p>
                  <p className="text-xs leading-5 text-teal-700">{result.generalAdvice}</p>
                  {result.mySchemePortal && (
                    <a
                      href={`https://${result.mySchemePortal}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-teal-700 underline underline-offset-2"
                    >
                      <Globe size={12} /> {result.mySchemePortal}
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          {result.disclaimer && (
            <div className="mt-4 rounded-2xl border border-amber-100 bg-amber-50 p-4">
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 shrink-0 text-amber-600" size={14} />
                <p className="text-xs leading-5 text-amber-700">{result.disclaimer}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}