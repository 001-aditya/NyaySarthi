import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft, CheckCircle2, Building2, FileText, MapPin, ShieldCheck, ArrowRight,
  Loader2, AlertCircle, Calendar, RefreshCw
} from "lucide-react";
import StatusBadge from "../components/common/StatusBadge";
import { LoadingSpinner } from "../components/common/LoadingStates";
import { useLanguage } from "../context/LanguageContext";
import api from "../services/api";

export default function CaseDetails() {
  const { id } = useParams();
  const { lang, t } = useLanguage();
  const isHindi = lang === "hi";

  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [completedSteps, setCompletedSteps] = useState([]);

  const fetchCase = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getCaseById(id);
      setCaseData(data);
    } catch (err) {
      setError(err.message || (isHindi ? "केस लोड करने में त्रुटि" : "Failed to load case details"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCase();
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    if (!caseData || updatingStatus) return;
    setUpdatingStatus(true);
    try {
      const updated = await api.updateCase(id, { status: newStatus });
      setCaseData(updated);
    } catch (err) {
      alert(err.message || (isHindi ? "स्थिति अपडेट करने में विफलता" : "Failed to update status"));
    } finally {
      setUpdatingStatus(false);
    }
  };

  const toggleStep = (index) => {
    setCompletedSteps((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  if (loading) {
    return (
      <div className="card flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
        <LoadingSpinner size={36} />
        <p className="mt-4 text-xs font-bold text-slate-500">{t("common.loading")}</p>
      </div>
    );
  }

  if (error || !caseData) {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="mb-4">
          <Link
            to="/saved"
            className="inline-flex items-center gap-2 text-xs font-bold text-navy-700 hover:underline"
          >
            <ArrowLeft size={16} /> {isHindi ? "मामलों पर वापस जाएं" : "Back to My Cases"}
          </Link>
        </div>
        <div className="card border-red-200 bg-red-50 p-8 text-center">
          <AlertCircle size={36} className="mx-auto text-red-500" />
          <h2 className="mt-3 text-base font-extrabold text-red-900">
            {error || (isHindi ? "केस नहीं मिला" : "Case not found")}
          </h2>
          <button
            onClick={fetchCase}
            className="mt-5 inline-flex items-center gap-2 btn-primary"
          >
            <RefreshCw size={14} /> {t("common.retry")}
          </button>
        </div>
      </div>
    );
  }

  const {
    title,
    description,
    summary,
    category,
    status = "active",
    urgency = "normal",
    authority,
    actionPlan = [],
    documents = [],
    nextStep,
    createdAt
  } = caseData;

  const createdDate = createdAt
    ? new Date(createdAt).toLocaleDateString(isHindi ? "hi-IN" : "en-US", {
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    : (isHindi ? "हाल ही में" : "Recently");

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <Link
            to="/saved"
            className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50"
            aria-label={t("common.back")}
          >
            <ArrowLeft size={16} />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                CASE ID: {String(caseData._id || caseData.id).slice(-8)}
              </span>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 border border-slate-200">
                {category || "civic"}
              </span>
            </div>
            <h1 className="text-xl font-extrabold text-slate-900 mt-0.5">{title}</h1>
          </div>
        </div>

        {/* Status & Update Control */}
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={status} />

          <div className="flex items-center gap-2 bg-white rounded-xl border border-slate-200 p-1.5 shadow-sm">
            <span className="text-xs font-bold text-slate-500 pl-2">
              {isHindi ? "स्थिति बदलें:" : "Update Status:"}
            </span>
            <select
              value={status}
              onChange={(e) => handleStatusChange(e.target.value)}
              disabled={updatingStatus}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-800 focus:border-navy-700 focus:outline-none disabled:opacity-50"
            >
              <option value="active">{isHindi ? "खुला (Open)" : "Open"}</option>
              <option value="in-progress">{isHindi ? "प्रक्रियाधीन (In Progress)" : "In Progress"}</option>
              <option value="completed">{isHindi ? "हल हुआ (Resolved)" : "Resolved"}</option>
            </select>
            {updatingStatus && <Loader2 size={14} className="animate-spin text-navy-700 mr-1" />}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        {/* Main Content Column */}
        <div className="space-y-5">
          {/* Problem & Description */}
          {description && (
            <section className="card p-5 md:p-6">
              <div className="mb-2 text-xs font-extrabold uppercase tracking-wider text-teal-700">
                {isHindi ? "समस्या का विवरण (Problem)" : "Problem Description"}
              </div>
              <p className="text-slate-800 text-sm leading-relaxed font-medium">
                {description}
              </p>
              <div className="mt-4 flex items-center gap-2 text-[11px] font-semibold text-slate-400 border-t border-slate-100 pt-3">
                <Calendar size={13} />
                <span>{isHindi ? "सहेजा गया: " : "Saved on: "}{createdDate}</span>
              </div>
            </section>
          )}

          {/* AI Summary */}
          {summary && summary !== description && (
            <section className="card p-5 md:p-6 bg-navy-50/40 border-navy-100">
              <div className="mb-2 text-xs font-extrabold uppercase tracking-wider text-navy-700">
                {isHindi ? "AI सारांश (AI Summary)" : "AI Summary"}
              </div>
              <p className="text-slate-800 text-sm leading-relaxed font-medium">
                {summary}
              </p>
            </section>
          )}

          {/* Authority Details */}
          {authority && (authority.name || authority.department) && (
            <section className="card p-5 md:p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-navy-50 text-navy-700">
                  <Building2 size={20} />
                </div>
                <div>
                  <p className="eyebrow">{isHindi ? "जिम्मेदार संस्था" : "Responsible Authority"}</p>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    {authority.name || authority.department}
                  </h2>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {authority.department && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      {isHindi ? "विभाग" : "Department"}
                    </div>
                    <div className="text-xs font-bold text-slate-800 mt-0.5">{authority.department}</div>
                  </div>
                )}

                {authority.reason && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:col-span-2">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      {isHindi ? "यह प्राधिकरण क्यों? (Why this authority)" : "Why this authority?"}
                    </div>
                    <div className="text-xs text-slate-700 leading-relaxed mt-0.5">{authority.reason}</div>
                  </div>
                )}

                {authority.whatTheyHandle && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:col-span-2">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      {isHindi ? "यह क्या संभालते हैं" : "What they handle"}
                    </div>
                    <div className="text-xs text-slate-700 leading-relaxed mt-0.5">{authority.whatTheyHandle}</div>
                  </div>
                )}

                {authority.nextAction && (
                  <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3 sm:col-span-2">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-teal-700">
                      {isHindi ? "प्राधिकरण संबंधी अगला कदम" : "Authority Action"}
                    </div>
                    <div className="text-xs font-bold text-teal-900 mt-0.5">{authority.nextAction}</div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Action Plan */}
          {Array.isArray(actionPlan) && actionPlan.length > 0 && (
            <section className="card p-5 md:p-6">
              <div className="mb-4">
                <p className="eyebrow">{isHindi ? "कार्य योजना" : "Action Plan"}</p>
                <h2 className="text-lg font-extrabold text-slate-900">
                  {isHindi ? "कदम-दर-कदम कार्य योजना (Action Plan)" : "Step-by-step Action Plan"}
                </h2>
              </div>
              <div className="space-y-2.5">
                {actionPlan.map((step, i) => {
                  const isDone = completedSteps.includes(i);
                  return (
                    <div
                      key={i}
                      onClick={() => toggleStep(i)}
                      className={`flex items-start gap-3 rounded-xl border p-3.5 cursor-pointer transition ${
                        isDone ? "border-teal-200 bg-teal-50/50" : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <div className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${
                        isDone ? "bg-teal-600 text-white" : "bg-navy-700 text-white"
                      }`}>
                        {isDone ? <CheckCircle2 size={14} /> : i + 1}
                      </div>
                      <div className="flex-1 text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
                        {step}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Required Documents */}
          {Array.isArray(documents) && documents.length > 0 && (
            <section className="card p-5 md:p-6">
              <div className="mb-3 flex items-center gap-2">
                <FileText size={18} className="text-navy-700" />
                <h2 className="text-base font-extrabold text-slate-900">
                  {isHindi ? "ज़रूरी दस्तावेज (Required Documents)" : "Required Documents"}
                </h2>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {documents.map((doc, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-800">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal-100 text-teal-700 text-[10px] font-bold">✓</span>
                    <span>{doc}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Recommended Next Step */}
          {nextStep && (
            <section className="rounded-2xl border border-teal-200 bg-teal-50 p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-2 text-teal-900 font-extrabold text-sm mb-2">
                <ArrowRight size={18} className="text-teal-700 shrink-0" />
                <span>{isHindi ? "अनुशंसित अगला कदम (Recommended Next Step)" : "Recommended Next Step"}</span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-teal-900 leading-relaxed">
                {nextStep}
              </p>
            </section>
          )}
        </div>

        {/* Sidebar Info Column */}
        <aside className="space-y-4">
          <section className="card p-5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">
              {isHindi ? "केस सारांश विवरण" : "Case Overview"}
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <span className="font-bold text-slate-500 block">{isHindi ? "केस आईडी" : "Case ID"}:</span>
                <span className="font-mono text-slate-800 font-bold">{caseData._id || caseData.id}</span>
              </div>
              <div>
                <span className="font-bold text-slate-500 block">{isHindi ? "श्रेणी" : "Category"}:</span>
                <span className="font-bold text-slate-800">{category || "general_civic"}</span>
              </div>
              <div>
                <span className="font-bold text-slate-500 block">{isHindi ? "प्राथमिकता" : "Urgency"}:</span>
                <span className="capitalize font-bold text-slate-800">{urgency}</span>
              </div>
              <div>
                <span className="font-bold text-slate-500 block">{isHindi ? "भाषा" : "Language"}:</span>
                <span className="font-bold text-slate-800">{caseData.language === "hi" ? "हिंदी (Hindi)" : "English"}</span>
              </div>
            </div>
          </section>

          <section className="card p-5 bg-slate-50 border-slate-200">
            <div className="flex items-center gap-2 text-navy-800 font-extrabold text-xs mb-2">
              <ShieldCheck size={16} className="text-teal-600 shrink-0" />
              <span>{isHindi ? "नागरिक मार्गदर्शन नोट" : "Civic Guidance Note"}</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              {isHindi
                ? "यह मामला आपके स्थानीय स्टोरेज और NyaySarthi बैकएंड में सुरक्षित है। आप स्थिति बदल सकते हैं और आगे की कार्रवाई कर सकते हैं।"
                : "This case is saved in your workspace. You can update its status as you take steps with the authority."}
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}