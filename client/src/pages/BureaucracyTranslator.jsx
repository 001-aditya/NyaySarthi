import { useState } from "react";
import {
  FileText,
  Languages,
  ShieldCheck,
  ArrowRight,
  Calendar,
  Building2,
  ListOrdered,
  AlertTriangle,
  Copy,
  Check,
  RefreshCw,
  HelpCircle,
  CheckCircle2,
  FileCheck2,
} from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import { useLanguage } from "../context/LanguageContext";
import api from "../services/api";

export default function BureaucracyTranslator() {
  const { lang, t } = useLanguage();

  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [validationError, setValidationError] = useState(null);
  const [copied, setCopied] = useState(false);

  const examples = t("translator.examples") || [];

  const handleExampleClick = (sampleText) => {
    setText(sampleText);
    setValidationError(null);
    setError(null);
  };

  const handleAnalyze = async (e) => {
    if (e) e.preventDefault();

    const trimmed = text.trim();
    if (!trimmed) {
      setValidationError(
        lang === "hi"
          ? "कृपया पहले दस्तावेज़ की जानकारी पेस्ट करें।"
          : "Please paste the document text first."
      );
      return;
    }

    if (trimmed.length < 20) {
      setValidationError(t("translator.tooShortError"));
      return;
    }

    setValidationError(null);
    setLoading(true);
    setError(null);

    try {
      const data = await api.analyzeDocument({
        text: trimmed,
        language: lang,
      });
      setResult(data);
    } catch (err) {
      console.error("Document analysis error:", err);
      setError(t("translator.apiError"));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setText("");
    setError(null);
    setValidationError(null);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;

    const formattedText = `
=== ${t("translator.resultsTitle")} ===

[${t("translator.whatItMeansTitle")}]
${result.simpleMeaning || result.whatItSays || "N/A"}

[${t("translator.whatToDoTitle")}]
${
  result.whatToDo?.length
    ? result.whatToDo.map((step, idx) => `${idx + 1}. ${step}`).join("\n")
    : "N/A"
}

[${t("translator.requiredDocsTitle")}]
${
  result.requiredDocuments?.length
    ? result.requiredDocuments.join(", ")
    : t("translator.noDocsIdentified")
}

[${t("translator.deadlineTitle")}]
${
  isNotSpecified(result.deadline)
    ? t("translator.noDeadlineIdentified")
    : result.deadline
}

[${t("translator.authorityTitle")}]
${
  isNotSpecified(result.authority || result.issuedBy)
    ? t("translator.noAuthorityIdentified")
    : result.authority || result.issuedBy
}

[${t("translator.importantPointsTitle")}]
${
  result.warnings?.length
    ? result.warnings.map((w) => `• ${w}`).join("\n")
    : "N/A"
}

[${t("translator.nextStepTitle")}]
${
  result.whatToDo?.[0] || result.simpleMeaning || "Verify requirements with the issuing authority."
}

---
${result.disclaimer || t("translator.disclaimer")}
    `.trim();

    navigator.clipboard.writeText(formattedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  // Utility to detect if value represents unstated/unidentified field
  function isNotSpecified(val) {
    if (!val) return true;
    const lower = val.toLowerCase();
    return (
      lower.includes("needs verification") ||
      lower.includes("not stated") ||
      lower.includes("not specified") ||
      lower.includes("नहीं बताया गया") ||
      lower.includes("पहचान नहीं हुई")
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        eyebrow={t("translator.eyebrow")}
        title={t("translator.title")}
        description={t("translator.description")}
      />

      {/* ── INPUT VIEW (When no result) ─────────────────────────────────── */}
      {!result && (
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Left panel: Textarea + Examples + Submit */}
          <div className="card p-5 md:p-6 flex flex-col justify-between">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  {lang === "hi" ? "दस्तावेज़ का पाठ" : "Document Text"}
                </label>
                <span className="text-[11px] text-slate-400">
                  {text.length} / 10,000
                </span>
              </div>

              <textarea
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                rows={8}
                placeholder={t("translator.textareaPlaceholder")}
                className="input w-full resize-none font-normal text-sm leading-relaxed"
                disabled={loading}
              />

              {validationError && (
                <div className="mt-2 text-xs font-semibold text-red-600 flex items-center gap-1.5">
                  <AlertTriangle size={14} className="shrink-0" />
                  {validationError}
                </div>
              )}

              {/* Clickable Examples */}
              <div className="mt-5">
                <p className="mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {t("translator.examplesTitle")}
                </p>
                <div className="space-y-2">
                  {examples.map((ex, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleExampleClick(ex)}
                      className="w-full text-left rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 text-xs text-slate-700 hover:border-navy-300 hover:bg-navy-50/40 transition-colors flex items-start gap-2"
                    >
                      <span className="shrink-0 rounded bg-navy-100 px-1.5 py-0.5 text-[10px] font-bold text-navy-700">
                        {idx + 1}
                      </span>
                      <span className="leading-snug line-clamp-2">{ex}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Error banner */}
            {error && (
              <div className="mt-4 rounded-xl bg-red-50 p-3 text-xs font-semibold text-red-700 flex items-center gap-2 border border-red-100">
                <AlertTriangle size={15} className="shrink-0" />
                {error}
              </div>
            )}

            {/* Submit button */}
            <div className="mt-6 border-t border-slate-100 pt-4 flex items-center justify-end">
              <button
                onClick={handleAnalyze}
                disabled={loading || !text.trim()}
                className="btn-primary w-full sm:w-auto justify-center disabled:opacity-40"
              >
                {loading ? (
                  <>
                    <RefreshCw size={15} className="animate-spin" />
                    {t("translator.explaining")}
                  </>
                ) : (
                  <>
                    {t("translator.explainBtn")} <ArrowRight size={15} />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right panel: How it works */}
          <div className="card p-5 md:p-6 bg-slate-50/70 border-slate-200/80 flex flex-col justify-between">
            <div>
              <div className="mb-4 flex items-center gap-2 text-navy-800">
                <HelpCircle size={18} className="text-teal-600" />
                <h3 className="font-extrabold text-sm uppercase tracking-wide">
                  {t("translator.howItWorksTitle")}
                </h3>
              </div>

              <div className="space-y-4">
                {(t("translator.howItWorksSteps") || []).map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal-100 text-xs font-bold text-teal-800">
                      {idx + 1}
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed pt-0.5">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-white p-4 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <ShieldCheck size={16} className="text-teal-600" />
                {lang === "hi" ? "नागरिक सुरक्षा गारंटी" : "Civic Protection Promise"}
              </div>
              <p className="mt-1 text-[11px] text-slate-500 leading-relaxed">
                {lang === "hi"
                  ? "यह टूल केवल सरकारी पाठ को स्पष्ट करता है। यह कोई मनगढ़ंत अंतिम तिथि या फर्जी कानूनी दावे प्रस्तुत नहीं करता।"
                  : "This tool strictly interprets the provided text. It will never invent dates, documents, or legal consequences."}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── RESULT VIEW (After Analysis) ────────────────────────────────── */}
      {result && (
        <div className="space-y-5">
          {/* Top banner: Document metadata & quick action */}
          <div className="card bg-gradient-to-r from-navy-700 to-navy-800 p-5 text-white">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-teal-300">
                  <FileCheck2 size={22} />
                </div>
                <div>
                  <span className="rounded-full bg-teal-500/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-teal-300 uppercase">
                    {result.documentType || (lang === "hi" ? "सरकारी दस्तावेज़" : "Government Document")}
                  </span>
                  <h2 className="mt-1 font-extrabold text-lg text-white leading-snug">
                    {t("translator.resultsTitle")}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/20 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-400" />
                      {t("translator.copied")}
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      {t("translator.copyExplanation")}
                    </>
                  )}
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 rounded-xl bg-teal-500 px-3.5 py-2 text-xs font-bold text-navy-950 hover:bg-teal-400 transition-colors"
                >
                  <RefreshCw size={14} />
                  {t("translator.analyzeAnother")}
                </button>
              </div>
            </div>

            {/* Original text preview quote */}
            <div className="mt-4 rounded-xl bg-black/20 p-3 text-xs text-white/80 italic leading-relaxed border border-white/10">
              "{text.length > 250 ? `${text.slice(0, 250)}...` : text}"
            </div>
          </div>

          {/* Section 1 — Simple Meaning */}
          <div className="card p-5 md:p-6">
            <div className="flex items-center gap-2 text-navy-800 mb-2">
              <Languages size={18} className="text-teal-600" />
              <h3 className="font-extrabold text-base">
                {t("translator.whatItMeansTitle")}
              </h3>
            </div>
            <p className="text-sm leading-relaxed font-medium text-slate-700 bg-teal-50/60 rounded-xl p-4 border border-teal-100">
              {result.simpleMeaning || result.whatItSays}
            </p>
          </div>

          {/* Section 2 — What You Need To Do */}
          <div className="card p-5 md:p-6">
            <div className="flex items-center gap-2 text-navy-800 mb-3">
              <ListOrdered size={18} className="text-navy-600" />
              <h3 className="font-extrabold text-base">
                {t("translator.whatToDoTitle")}
              </h3>
            </div>

            {result.whatToDo?.length > 0 ? (
              <div className="space-y-2.5">
                {result.whatToDo.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-3 text-xs font-medium text-slate-700"
                  >
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-navy-700 text-[11px] font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed pt-0.5">{step}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic">
                {lang === "hi"
                  ? "कोई विशिष्ट कार्रवाई सूचीबद्ध नहीं है।"
                  : "No specific action steps identified in text."}
              </p>
            )}
          </div>

          {/* 2-Column Grid for Docs, Deadline, Authority */}
          <div className="grid gap-5 md:grid-cols-3">
            {/* Section 3 — Documents */}
            <div className="card p-5">
              <div className="flex items-center gap-2 text-slate-800 mb-3">
                <FileText size={17} className="text-teal-600" />
                <h4 className="font-extrabold text-xs uppercase tracking-wider">
                  {t("translator.requiredDocsTitle")}
                </h4>
              </div>

              {result.requiredDocuments?.length > 0 ? (
                <div className="space-y-1.5">
                  {result.requiredDocuments.map((doc, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                    >
                      <CheckCircle2 size={13} className="text-teal-600 shrink-0" />
                      {doc}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500 italic leading-relaxed">
                  {t("translator.noDocsIdentified")}
                </p>
              )}
            </div>

            {/* Section 4 — Deadline */}
            <div className="card p-5">
              <div className="flex items-center gap-2 text-slate-800 mb-3">
                <Calendar size={17} className="text-amber-600" />
                <h4 className="font-extrabold text-xs uppercase tracking-wider">
                  {t("translator.deadlineTitle")}
                </h4>
              </div>

              {isNotSpecified(result.deadline) ? (
                <p className="text-xs text-slate-500 italic leading-relaxed">
                  {t("translator.noDeadlineIdentified")}
                </p>
              ) : (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-bold text-amber-900 leading-snug">
                  {result.deadline}
                </div>
              )}
            </div>

            {/* Section 5 — Authority */}
            <div className="card p-5">
              <div className="flex items-center gap-2 text-slate-800 mb-3">
                <Building2 size={17} className="text-navy-600" />
                <h4 className="font-extrabold text-xs uppercase tracking-wider">
                  {t("translator.authorityTitle")}
                </h4>
              </div>

              {isNotSpecified(result.authority || result.issuedBy) ? (
                <p className="text-xs text-slate-500 italic leading-relaxed">
                  {t("translator.noAuthorityIdentified")}
                </p>
              ) : (
                <div className="rounded-xl border border-navy-100 bg-navy-50 p-3 text-xs font-bold text-navy-900 leading-snug">
                  {result.authority || result.issuedBy}
                </div>
              )}
            </div>
          </div>

          {/* Section 6 — Important Points & Warnings */}
          {result.warnings?.length > 0 && (
            <div className="card p-5 md:p-6 border-amber-200/80 bg-amber-50/40">
              <div className="flex items-center gap-2 text-amber-800 mb-3">
                <AlertTriangle size={18} className="text-amber-600" />
                <h3 className="font-extrabold text-sm uppercase tracking-wide">
                  {t("translator.importantPointsTitle")}
                </h3>
              </div>

              <div className="space-y-2">
                {result.warnings.map((warning, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-xs font-semibold text-amber-900 leading-relaxed"
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                    <span>{warning}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 7 — Recommended Next Step */}
          <div className="card p-5 md:p-6 border-teal-200 bg-gradient-to-r from-teal-50 to-emerald-50">
            <div className="flex items-center gap-2 text-teal-800 mb-2">
              <ArrowRight size={18} className="text-teal-600" />
              <h3 className="font-extrabold text-sm uppercase tracking-wide">
                {t("translator.nextStepTitle")}
              </h3>
            </div>
            <p className="text-xs font-bold text-teal-900 leading-relaxed">
              {result.whatToDo?.[0] || result.simpleMeaning}
            </p>
          </div>

          {/* Safety Disclaimer */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-start gap-2.5">
              <ShieldCheck size={16} className="shrink-0 text-slate-500 mt-0.5" />
              <p className="text-[11px] leading-relaxed text-slate-600">
                {result.disclaimer || t("translator.disclaimer")}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}