import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, FolderOpen, RefreshCw, AlertCircle, Sparkles } from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import CaseCard from "../components/case/CaseCard";
import { LoadingSpinner } from "../components/common/LoadingStates";
import { useLanguage } from "../context/LanguageContext";
import api from "../services/api";

export default function SavedCases() {
  const { lang, t } = useLanguage();
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isHindi = lang === "hi";

  const fetchCases = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getCases();
      setCases(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || (isHindi ? "मामले लोड करने में विफलता" : "Failed to load cases"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCases();
  }, []);

  return (
    <div>
      <PageHeader
        eyebrow={t("cases.eyebrow")}
        title={t("nav.cases")}
        description={t("cases.description")}
        action={
          <Link to="/chat" className="btn-primary">
            <Plus size={16} /> {isHindi ? "नया मामला शुरू करें" : "Start New Case"}
          </Link>
        }
      />

      {loading ? (
        <div className="card flex flex-col items-center justify-center p-12 text-center min-h-[300px]">
          <LoadingSpinner size={32} />
          <p className="mt-4 text-xs font-bold text-slate-500">{t("common.loading")}</p>
        </div>
      ) : error ? (
        <div className="card border-red-200 bg-red-50 p-6 text-center">
          <AlertCircle size={32} className="mx-auto text-red-500" />
          <p className="mt-2 text-sm font-bold text-red-800">{error}</p>
          <button
            onClick={fetchCases}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-red-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-800"
          >
            <RefreshCw size={14} /> {t("common.retry")}
          </button>
        </div>
      ) : cases.length === 0 ? (
        <div className="card flex flex-col items-center justify-center p-12 text-center min-h-[350px]">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-navy-50 text-navy-700 mb-4">
            <FolderOpen size={32} />
          </div>
          <h3 className="text-base font-extrabold text-slate-800">
            {isHindi ? "अभी कोई केस सेव नहीं किया गया है।" : "You don't have any saved cases yet."}
          </h3>
          <p className="mt-2 max-w-md text-xs text-slate-500 leading-relaxed">
            {isHindi
              ? "न्यायसारथी चैट में अपनी समस्या पूछें और विश्लेषण प्राप्त करने के बाद 'मामला सहेजें' बटन दबाएं।"
              : "Ask NyaySarthi about your problem in chat, and click 'Save My Case' after getting AI guidance."}
          </p>
          <Link to="/chat" className="mt-6 btn-primary">
            <Sparkles size={16} /> {isHindi ? "न्यायसारथी से पूछें" : "Ask NyaySarthi"}
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cases.map((c) => (
            <CaseCard key={c._id || c.id} {...c} />
          ))}
        </div>
      )}
    </div>
  );
}
