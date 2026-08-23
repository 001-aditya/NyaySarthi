import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import api from "../../services/api";
import {
  CheckCircle2, Building2, FileText, ArrowRight, HelpCircle, ShieldAlert, BookOpen, Bookmark, Loader2
} from "lucide-react";

export default function StructuredResponse({ data }) {
  const { lang, t } = useLanguage();
  const [saving, setSaving] = useState(false);
  const [savedCaseId, setSavedCaseId] = useState(null);
  const [saveError, setSaveError] = useState(null);

  if (!data) return null;

  const isHindi = lang === "hi" || data.language === "hi";

  const {
    summary,
    category,
    urgency,
    authority,
    questions,
    actionPlan,
    documents,
    sources,
    nextStep,
    disclaimer
  } = data;

  const handleSaveCase = async () => {
    if (saving || savedCaseId) return;
    setSaving(true);
    setSaveError(null);

    try {
      const payload = {
        title: summary ? (summary.length > 90 ? summary.slice(0, 90) + "..." : summary) : (isHindi ? "नागरिक केस" : "Civic Guidance Case"),
        description: summary || (isHindi ? "न्यायसारथी AI द्वारा विश्लेषित केस" : "Case analyzed by NyaySarthi AI"),
        category: category || "general_civic",
        language: lang || "hi",
        urgency: urgency || "normal",
        authority: authority || null,
        actionPlan: actionPlan || [],
        documents: documents || [],
        sources: sources || [],
        nextStep: nextStep || "",
        summary: summary || "",
      };

      const result = await api.createCase(payload);
      const id = result?._id || result?.id;
      setSavedCaseId(id);
    } catch (err) {
      setSaveError(err.message || (isHindi ? "केस सहेजने में त्रुटि" : "Failed to save case"));
    } finally {
      setSaving(false);
    }
  };

  const urgencyLabels = {
    low: isHindi ? "कम (Low)" : "Low",
    normal: isHindi ? "सामान्य (Normal)" : "Normal",
    high: isHindi ? "उच्च (High)" : "High",
    urgent: isHindi ? "गंभीर (Urgent)" : "Urgent"
  };

  const urgencyBadgeColor = {
    low: "bg-slate-100 text-slate-700 border-slate-200",
    normal: "bg-blue-50 text-blue-700 border-blue-200",
    high: "bg-amber-50 text-amber-700 border-amber-200",
    urgent: "bg-rose-50 text-rose-700 border-rose-200"
  };

  const currentUrgency = (urgency || "normal").toLowerCase();

  return (
    <div className="space-y-4 text-slate-800 text-sm leading-relaxed w-full overflow-hidden break-words">
      {/* 0. Save My Case Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-teal-200 bg-teal-50/80 p-3 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-extrabold text-teal-900">
          <Bookmark size={16} className="text-teal-600 shrink-0" />
          <span>
            {savedCaseId
              ? (isHindi ? "यह मामला आपके वर्कस्पेस में सहेजा गया है।" : "This case has been saved to your workspace.")
              : (isHindi ? "इस विश्लेषण को अपने मामलों में सहेजें" : "Save this analysis to My Cases")}
          </span>
        </div>

        {savedCaseId ? (
          <Link
            to={`/case/${savedCaseId}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-teal-800"
          >
            <CheckCircle2 size={14} />
            <span>{isHindi ? "सहेजा गया मामला देखें →" : "View Saved Case →"}</span>
          </Link>
        ) : (
          <button
            onClick={handleSaveCase}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-700 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-navy-800 disabled:opacity-50"
          >
            {saving ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                <span>{isHindi ? "सहेजा जा रहा है..." : "Saving Case..."}</span>
              </>
            ) : (
              <>
                <Bookmark size={14} />
                <span>{t("cases.saveCase")}</span>
              </>
            )}
          </button>
        )}
      </div>

      {saveError && (
        <div className="text-xs font-semibold text-red-600 bg-red-50 p-2.5 rounded-xl border border-red-200">
          {saveError}
        </div>
      )}

      {/* 1. Problem Understanding / Summary & Category & Urgency */}
      {summary && (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
              {isHindi ? "समस्या समझी गई" : "Problem Understanding"}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {category && (
                <span className="rounded-full bg-navy-50 px-2.5 py-0.5 text-xs font-bold text-navy-700 border border-navy-100">
                  {category}
                </span>
              )}
              {urgency && (
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold border ${urgencyBadgeColor[currentUrgency] || urgencyBadgeColor.normal}`}>
                  {urgencyLabels[currentUrgency] || urgency}
                </span>
              )}
            </div>
          </div>
          <p className="text-slate-800 font-medium text-sm sm:text-base leading-snug">{summary}</p>
        </div>
      )}

      {/* 2. Responsible Authority */}
      {authority && (authority.name || authority.department) && (
        <div className="rounded-xl border border-navy-100 bg-navy-50/50 p-4 shadow-sm">
          <div className="flex items-center gap-2 text-navy-800 font-extrabold text-sm mb-3">
            <Building2 size={16} className="text-navy-700 shrink-0" />
            <span>{isHindi ? "सही प्राधिकरण" : "Responsible Authority"}</span>
          </div>

          <div className="bg-white rounded-lg border border-navy-100 p-3 space-y-2.5">
            {authority.name && (
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {isHindi ? "प्राधिकरण का नाम" : "Responsible Authority"}
                </div>
                <div className="font-extrabold text-slate-900 text-base mt-0.5">{authority.name}</div>
              </div>
            )}

            {authority.department && (
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {isHindi ? "विभाग" : "Department"}
                </div>
                <div className="font-bold text-slate-700 text-sm mt-0.5">{authority.department}</div>
              </div>
            )}

            {authority.reason && (
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {isHindi ? "यह प्राधिकरण क्यों?" : "Why this Authority"}
                </div>
                <div className="text-xs text-slate-600 leading-relaxed mt-0.5">{authority.reason}</div>
              </div>
            )}

            {authority.whatTheyHandle && (
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {isHindi ? "यह क्या संभालते हैं" : "What They Handle"}
                </div>
                <div className="text-xs text-slate-600 leading-relaxed mt-0.5">{authority.whatTheyHandle}</div>
              </div>
            )}

            {authority.nextAction && (
              <div className="pt-1 border-t border-slate-100">
                <div className="text-[10px] font-bold uppercase tracking-wider text-teal-600">
                  {isHindi ? "प्राधिकरण संबंधी अगला कदम" : "Authority Next Action"}
                </div>
                <div className="text-xs font-semibold text-teal-800 mt-0.5">{authority.nextAction}</div>
              </div>
            )}

            {authority.officialSource && (
              <div className="text-[11px] text-slate-400 pt-1">
                <span className="font-semibold text-slate-500">{isHindi ? "आधिकारिक स्रोत: " : "Official Source: "}</span>
                {authority.officialSource}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. Clarifying Questions */}
      {Array.isArray(questions) && questions.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 shadow-sm">
          <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm mb-2.5">
            <HelpCircle size={16} className="text-amber-600 shrink-0" />
            <span>{isHindi ? "स्पष्टीकरण प्रश्न (Clarifying Questions)" : "Clarifying Questions"}</span>
          </div>
          <div className="space-y-1.5">
            {questions.map((q, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-amber-200 text-[10px] font-bold text-amber-900 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-snug">{q}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Action Plan */}
      {Array.isArray(actionPlan) && actionPlan.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm mb-3">
            <CheckCircle2 size={16} className="text-teal-600 shrink-0" />
            <span>{isHindi ? "क्या करें (Step-by-step Action Plan)" : "Step-by-step Action Plan"}</span>
          </div>
          <div className="space-y-2">
            {actionPlan.map((step, idx) => (
              <div key={idx} className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50 p-2.5">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy-700 text-xs font-bold text-white mt-0.5">
                  {idx + 1}
                </span>
                <div className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">{step}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. Required Documents */}
      {Array.isArray(documents) && documents.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm mb-3">
            <FileText size={16} className="text-navy-700 shrink-0" />
            <span>{isHindi ? "जरूरी दस्तावेज (Required Documents)" : "Required Documents"}</span>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {documents.map((doc, idx) => (
              <div key={idx} className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-xs sm:text-sm font-semibold text-slate-700">
                <span className="text-teal-600 font-bold">✓</span>
                <span>{doc}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. Recommended Next Step */}
      {nextStep && (
        <div className="rounded-xl border border-teal-200 bg-teal-50 p-4 shadow-sm">
          <div className="flex items-center gap-2 text-teal-900 font-extrabold text-sm mb-1">
            <ArrowRight size={16} className="text-teal-700 shrink-0" />
            <span>{isHindi ? "अगला कदम (Recommended Next Step)" : "Recommended Next Step"}</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-teal-900 leading-relaxed">{nextStep}</p>
        </div>
      )}

      {/* 7. Sources / References */}
      {Array.isArray(sources) && sources.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-slate-800 font-extrabold text-xs mb-2">
            <BookOpen size={14} className="text-slate-500 shrink-0" />
            <span>{isHindi ? "स्रोत एवं संदर्भ (Sources & References)" : "Sources & References"}</span>
          </div>
          <div className="space-y-2">
            {sources.map((s, idx) => (
              <div key={idx} className="rounded-lg bg-slate-50 p-2.5 text-xs space-y-0.5">
                <div className="font-bold text-slate-800">{s.name || (typeof s === "string" ? s : "")}</div>
                {s.reference && <div className="text-slate-500 text-[11px] font-mono">{s.reference}</div>}
                {s.note && <div className="text-slate-600 text-[11px]">{s.note}</div>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. Disclaimer */}
      {disclaimer && (
        <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-[11px] leading-relaxed text-amber-800 flex items-start gap-2">
          <ShieldAlert size={14} className="text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">{isHindi ? "अस्वीकरण (Disclaimer): " : "Disclaimer: "}</span>
            {disclaimer}
          </div>
        </div>
      )}
    </div>
  );
}
