import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Check, FileText, Download, Copy, RotateCcw, Edit, AlertTriangle, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/common/PageHeader";
import { useLanguage } from "../context/LanguageContext";
import api from "../services/api";

function RTITips({ lang }) {
  const isHindi = lang === "hi";
  return (
    <div className="space-y-6">
      <div className="card p-5">
        <h3 className="text-sm font-extrabold text-slate-900 mb-3">
          {isHindi ? "RTI क्या है?" : "What is RTI?"}
        </h3>
        <p className="text-xs leading-5 text-slate-600">
          {isHindi 
            ? "सूचना का अधिकार (RTI) अधिनियम, 2005 भारतीय नागरिकों को सरकारी अधिकारियों से प्रश्न पूछने और दस्तावेज प्राप्त करने का अधिकार देता है।" 
            : "The Right to Information (RTI) Act, 2005 empowers Indian citizens to request information from public authorities, promoting transparency and accountability."}
        </p>
      </div>
      <div className="card p-5">
        <h3 className="text-sm font-extrabold text-slate-900 mb-3">
          {isHindi ? "प्रभावी RTI लिखने के टिप्स" : "Tips for a Strong RTI"}
        </h3>
        <ul className="text-xs leading-5 text-slate-600 space-y-2 list-disc pl-4">
          <li>
            {isHindi 
              ? "विशिष्ट जानकारी मांगें: फाइलों, आदेशों, रिपोर्ट या वित्तीय खर्चों की प्रतियां मांगें।" 
              : "Ask for records, files, reports or specific details of expenses rather than opinions."}
          </li>
          <li>
            {isHindi 
              ? "सरल रखें: एक ही आवेदन में बहुत सारे असंबंधित प्रश्न न पूछें।" 
              : "Keep it focused: Avoid combining too many unrelated queries into a single application."}
          </li>
          <li>
            {isHindi 
              ? "कारण बताने की आवश्यकता नहीं: आपको यह बताने की आवश्यकता नहीं है कि आप यह जानकारी क्यों चाहते हैं।" 
              : "No need to justify: You do not need to provide reasons for why you want the information."}
          </li>
        </ul>
      </div>
      <div className="card p-5">
        <h3 className="text-sm font-extrabold text-slate-900 mb-3">
          {isHindi ? "RTI शुल्क और समय सीमा" : "Fees & Timeline"}
        </h3>
        <ul className="text-xs leading-5 text-slate-600 space-y-2 list-disc pl-4">
          <li>
            {isHindi 
              ? "केंद्रीय विभागों के लिए आवेदन शुल्क ₹10 है (राज्यों में भिन्न हो सकता है)।" 
              : "Standard fee is ₹10 for central departments. State fees may vary."}
          </li>
          <li>
            {isHindi 
              ? "अधिकारी को आपका आवेदन प्राप्त होने के 30 दिनों के भीतर जवाब देना होगा।" 
              : "The department must respond within 30 days of receiving your request."}
          </li>
        </ul>
      </div>
    </div>
  );
}

function getFormattedRTIText(data, applicant, lang) {
  if (!data) return "";
  const isHindi = lang === "hi";
  
  const toPIO = isHindi ? "सेवा में," : "To,";
  const pioDesignation = data.pio?.designation || (isHindi ? "लोक सूचना अधिकारी (PIO)" : "Public Information Officer (PIO)");
  const pioAddress = data.pio?.address || (isHindi ? "प्राधिकरण को सत्यापन की आवश्यकता है" : "Authority needs verification");
  const dept = data.department || (isHindi ? "प्राधिकरण को सत्यापन की आवश्यकता है" : "Authority needs verification");
  const subject = data.subject || (isHindi ? "विषय: सूचना का अधिकार अधिनियम, 2005 के अंतर्गत जानकारी का अनुरोध" : "Subject: Request for Information under RTI Act, 2005");
  
  const bodyIntro = isHindi
    ? "महोदय/महोदया,\n\nसूचना का अधिकार अधिनियम, 2005 की धारा 6(1) के तहत, मैं कृपया निम्नलिखित जानकारी प्रदान करने का अनुरोध करता/करती हूँ:"
    : "Sir/Madam,\n\nUnder Section 6(1) of the Right to Information Act, 2005, I request you to please provide the following information:";
    
  const questionsList = data.questions && data.questions.length > 0
    ? data.questions.map((q, i) => `${i + 1}. ${q}`).join("\n")
    : (isHindi ? "1. [मांगी गई जानकारी]" : "1. [Information requested]");
    
  const feeStatement = isHindi
    ? `शुल्क विवरण: मैंने निर्धारित शुल्क ₹10 का भुगतान कर दिया है / मैं आवश्यक अतिरिक्त शुल्क (यदि कोई हो) का भुगतान करने को तैयार हूँ।`
    : `Fee Details: I have paid the prescribed fee of Rs. 10 / I am willing to pay the required additional fee (if any).`;

  const signOff = isHindi ? "भवदीय," : "Yours faithfully,";
  
  const applicantSection = `
${isHindi ? "आवेदक का विवरण:" : "Applicant Details:"}
${isHindi ? "नाम" : "Name"}: ${applicant.name || "____________________"}
${isHindi ? "पता" : "Address"}: ${applicant.address || "____________________"}
${isHindi ? "ईमेल" : "Email"}: ${applicant.email || "____________________"}
${isHindi ? "फोन" : "Phone"}: ${applicant.phone || "____________________"}`;

  const legalBasis = `
${isHindi ? "कानूनी संदर्भ" : "Legal References"}:
- Act: ${data.legalBasis?.act || "Right to Information Act, 2005"}
- Application Section: ${data.legalBasis?.applicationSection || "Section 6"}
- Response Section: ${data.legalBasis?.responseSection || "Section 7"}
- Appeal Section: ${data.legalBasis?.appealSection || "Section 19"}`;

  const disclaimer = `
---
${isHindi ? "अस्वीकरण (Disclaimer):" : "Disclaimer:"}
${data.disclaimer || (isHindi ? "यह एक मसौदा है। दाखिल करने से पहले सभी विवरण जाँचें।" : "This is a draft. Verify all details before filing.")}`;

  return `${toPIO}
${pioDesignation}
${dept}
${pioAddress}

${subject}

${bodyIntro}
${questionsList}

${feeStatement}

${signOff}
${applicantSection}
${legalBasis}
${disclaimer}`;
}

export default function RTIGenerator() {
  const { lang, setLang, t } = useLanguage();
  const [step, setStep] = useState(1);
  const isHindi = lang === "hi";

  // Form Fields State
  const [purpose, setPurpose] = useState("");
  const [department, setDepartment] = useState("");
  const [notSureDept, setNotSureDept] = useState(false);
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [ward, setWard] = useState("");

  // Generation / Loading / Error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  // Results page states
  const [generatedData, setGeneratedData] = useState(null);
  const [applicantDetails, setApplicantDetails] = useState({
    name: "",
    address: "",
    email: "",
    phone: "",
  });
  const [isEditingText, setIsEditingText] = useState(false);
  const [customText, setCustomText] = useState("");
  const [userHasEdited, setUserHasEdited] = useState(false);
  const [copied, setCopied] = useState(false);

  // Stepper labels (5 steps)
  const stepLabels = [
    t("rti.stepLanguage"),
    t("rti.stepInfo"),
    t("rti.stepDepartment"),
    t("rti.stepLocation"),
    t("rti.stepGenerate")
  ];

  const handleLangSelect = (selectedLang) => {
    setLang(selectedLang);
  };

  const nextStep = () => {
    setError("");
    if (step === 2 && !purpose.trim()) {
      setError(isHindi ? "कृपया जानकारी का विवरण लिखें।" : "Please specify what you want to know.");
      return;
    }
    if (step === 3 && !notSureDept && !department.trim()) {
      setError(isHindi ? "कृपया विभाग का नाम दर्ज करें या 'मुझे पक्का नहीं पता' चुनें।" : "Please specify a department or check 'I'm not sure'.");
      return;
    }
    if (step === 4) {
      if (!state.trim() || !city.trim()) {
        setError(isHindi ? "राज्य और शहर/जिला दोनों आवश्यक हैं।" : "State and City/District are required.");
        return;
      }
    }
    setStep((s) => Math.min(5, s + 1));
  };

  const prevStep = () => {
    setError("");
    setStep((s) => Math.max(1, s - 1));
  };

  // Sync customText with applicant details updates if user has not manually overwritten the text
  const handleApplicantChange = (field, value) => {
    const updatedDetails = { ...applicantDetails, [field]: value };
    setApplicantDetails(updatedDetails);
    if (!userHasEdited && generatedData) {
      setCustomText(getFormattedRTIText(generatedData, updatedDetails, lang));
    }
  };

  // Sync customText with language changes (if user hasn't edited)
  useEffect(() => {
    if (generatedData && !userHasEdited) {
      setCustomText(getFormattedRTIText(generatedData, applicantDetails, lang));
    }
  }, [lang, generatedData, userHasEdited, applicantDetails]);

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    try {
      const payload = {
        language: lang,
        department: notSureDept ? "" : department.trim(),
        location: `${city.trim()}, ${state.trim()}${ward.trim() ? `, ${ward.trim()}` : ""}`,
        purpose: purpose.trim(),
        questions: [], // Let backend AI generate the specific questions
      };

      const result = await api.generateRTI(payload);

      setGeneratedData(result);
      const initialText = getFormattedRTIText(result, applicantDetails, lang);
      setCustomText(initialText);
      setUserHasEdited(false);
      setIsEditingText(false);
    } catch (err) {
      console.error(err);
      setError(
        isHindi
          ? "अभी RTI ड्राफ्ट तैयार नहीं हो सका। कृपया दोबारा प्रयास करें।"
          : "We couldn't generate the draft right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(customText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const handleDownload = () => {
    try {
      const blob = new Blob([customText], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `RTI_Application_${new Date().toISOString().slice(0, 10)}.txt`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to download", err);
    }
  };

  const resetForm = () => {
    setPurpose("");
    setDepartment("");
    setNotSureDept(false);
    setState("");
    setCity("");
    setWard("");
    setError("");
    setGeneratedData(null);
    setApplicantDetails({ name: "", address: "", email: "", phone: "" });
    setCustomText("");
    setUserHasEdited(false);
    setIsEditingText(false);
    setStep(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-2 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow={t("rti.eyebrow")}
        title={t("rti.generatorLandingTitle")}
        description={t("rti.generatorLandingSubtitle")}
        action={
          <Link to="/dashboard" className="btn-secondary">
            <ArrowLeft size={15} /> {t("common.back")}
          </Link>
        }
      />

      {/* Main Section */}
      {!generatedData ? (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 mt-6">
          {/* LEFT: Multi-step Form */}
          <div className="lg:col-span-8">
            <div className="card overflow-hidden">
              {/* Stepper — Desktop */}
              <div
                className="hidden border-b border-slate-100 sm:grid"
                style={{ gridTemplateColumns: `repeat(${stepLabels.length}, 1fr)` }}
              >
                {stepLabels.map((label, i) => {
                  const stepNumber = i + 1;
                  const isCurrent = stepNumber === step;
                  const isCompleted = stepNumber < step;
                  return (
                    <button
                      key={label}
                      disabled={stepNumber > step}
                      onClick={() => setStep(stepNumber)}
                      className={`flex items-center justify-center gap-2 border-b-2 px-3 py-3.5 text-xs font-bold transition ${
                        isCurrent
                          ? "border-navy-700 text-navy-700"
                          : isCompleted
                          ? "border-teal-500 text-teal-700 cursor-pointer"
                          : "border-transparent text-slate-400 cursor-default"
                      }`}
                    >
                      <span
                        className={`grid h-5 w-5 place-items-center rounded-full text-[10px] font-bold ${
                          isCompleted
                            ? "bg-teal-500 text-white"
                            : isCurrent
                            ? "bg-navy-700 text-white"
                            : "bg-slate-200 text-slate-500"
                        }`}
                      >
                        {isCompleted ? <Check size={11} /> : stepNumber}
                      </span>
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Stepper — Mobile */}
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3 sm:hidden">
                <span className="text-xs font-bold text-slate-400">
                  {t("common.step")} {step} {t("common.of")} {stepLabels.length}
                </span>
                <span className="text-sm font-extrabold text-navy-700">
                  {stepLabels[step - 1]}
                </span>
              </div>

              <div className="p-5 md:p-8">
                {/* Error Box */}
                {error && (
                  <div className="mb-5 flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-800 border border-red-100">
                    <AlertTriangle size={18} className="shrink-0 text-red-600" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Step 1: Language */}
                {step === 1 && (
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 mb-2">
                      {isHindi ? "आवेदन की भाषा चुनें" : "Select RTI Language"}
                    </h2>
                    <p className="text-sm text-slate-500 mb-6">
                      {isHindi
                        ? "यह आपके RTI आवेदन और प्रश्नों की भाषा निर्धारित करेगा।"
                        : "This determines the language of your generated RTI application."}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button
                        onClick={() => handleLangSelect("en")}
                        className={`flex flex-col items-start p-5 rounded-2xl border-2 transition text-left ${
                          lang === "en"
                            ? "border-navy-700 bg-navy-50/50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <span className="text-sm font-bold text-slate-800">English</span>
                        <span className="text-xs text-slate-400 mt-1">Draft in English language</span>
                      </button>

                      <button
                        onClick={() => handleLangSelect("hi")}
                        className={`flex flex-col items-start p-5 rounded-2xl border-2 transition text-left ${
                          lang === "hi"
                            ? "border-navy-700 bg-navy-50/50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <span className="text-sm font-bold text-slate-800">हिंदी (Hindi)</span>
                        <span className="text-xs text-slate-400 mt-1">हिंदी भाषा में मसौदा तैयार करें</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: What do you want to know? */}
                {step === 2 && (
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 mb-1">
                      {t("rti.stepInfo")}
                    </h2>
                    <p className="text-sm text-slate-500 mb-4">
                      {isHindi
                        ? "अपनी समस्या को सामान्य भाषा में समझाएं। AI इसे विशिष्ट प्रश्नों में बदल देगा।"
                        : "Describe what information you need in simple, plain language."}
                    </p>

                    <textarea
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                      className="input w-full min-h-36 resize-y"
                      placeholder={t("rti.placeholderPurpose")}
                      aria-label={t("rti.stepInfo")}
                    />
                    <div className="mt-2 text-right text-xs text-slate-400">
                      {purpose.length} {t("common.characters")}
                    </div>

                    <div className="mt-4 rounded-xl bg-navy-50 p-4 text-xs leading-5 text-navy-700">
                      {t("rti.step0Tip")}
                    </div>
                  </div>
                )}

                {/* Step 3: Department */}
                {step === 3 && (
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 mb-1">
                      {t("rti.stepDepartment")}
                    </h2>
                    <p className="text-sm text-slate-500 mb-5">
                      {isHindi
                        ? "यदि विभाग का नाम पता है, तो यहाँ दर्ज करें। अन्यथा नीचे विकल्प चुनें।"
                        : "Enter the department name if known, or choose the option below."}
                    </p>

                    <div className="space-y-4">
                      <div>
                        <label htmlFor="dept-input" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                          {isHindi ? "विभाग का नाम" : "Department Name"}
                        </label>
                        <input
                          id="dept-input"
                          type="text"
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
                          disabled={notSureDept}
                          className="input"
                          placeholder={isHindi ? "जैसे: नगर निगम, लोक निर्माण विभाग" : "e.g., Municipal Corporation, PWD"}
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          const nextVal = !notSureDept;
                          setNotSureDept(nextVal);
                          if (nextVal) setDepartment("");
                        }}
                        className={`flex items-center gap-3 w-full p-4 rounded-xl border text-left transition ${
                          notSureDept
                            ? "border-teal-500 bg-teal-50/20 text-teal-900"
                            : "border-slate-200 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <div className={`grid h-5 w-5 place-items-center rounded border transition ${
                          notSureDept ? "border-teal-600 bg-teal-600 text-white" : "border-slate-300 bg-white"
                        }`}>
                          {notSureDept && <Check size={12} strokeWidth={3} />}
                        </div>
                        <div className="text-sm font-semibold">
                          {t("rti.notSureDept")}
                        </div>
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 4: Location */}
                {step === 4 && (
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 mb-1">
                      {t("rti.stepLocation")}
                    </h2>
                    <p className="text-sm text-slate-500 mb-5">
                      {isHindi
                        ? "स्थान का विवरण देकर AI को सही क्षेत्रीय प्राधिकरण का पता लगाने में मदद करें।"
                        : "Providing a location helps pinpoint the correct regional authority."}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="state-input" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                          {t("rti.stateLabel")} *
                        </label>
                        <input
                          id="state-input"
                          type="text"
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                          className="input"
                          placeholder={isHindi ? "जैसे: उत्तर प्रदेश" : "e.g., Uttar Pradesh"}
                        />
                      </div>

                      <div>
                        <label htmlFor="city-input" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                          {t("rti.cityLabel")} *
                        </label>
                        <input
                          id="city-input"
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="input"
                          placeholder={isHindi ? "जैसे: लखनऊ" : "e.g., Lucknow"}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="ward-input" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                          {t("rti.wardLabel")}
                        </label>
                        <input
                          id="ward-input"
                          type="text"
                          value={ward}
                          onChange={(e) => setWard(e.target.value)}
                          className="input"
                          placeholder={isHindi ? "जैसे: वार्ड नंबर 12 (वैकल्पिक)" : "e.g., Ward 12 (Optional)"}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 5: Ready to Generate */}
                {step === 5 && (
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 mb-1">
                      {t("rti.stepGenerate")}
                    </h2>
                    <p className="text-sm text-slate-500 mb-6">
                      {isHindi
                        ? "कृपया अपने विवरण की समीक्षा करें। न्यायसारथी अब ड्राफ्ट तैयार करने के लिए तैयार है।"
                        : "Please review your details. NyaySarthi is ready to generate the RTI draft."}
                    </p>

                    <div className="border border-slate-100 rounded-xl overflow-hidden mb-6 bg-slate-50 text-xs sm:text-sm">
                      <div className="grid grid-cols-3 border-b border-slate-100 p-3 sm:p-4">
                        <span className="font-bold text-slate-400">{t("settings.language")}</span>
                        <span className="col-span-2 text-slate-800 font-semibold">
                          {lang === "hi" ? "हिंदी (Hindi)" : "English"}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 border-b border-slate-100 p-3 sm:p-4">
                        <span className="font-bold text-slate-400">{t("rti.stepInfo")}</span>
                        <span className="col-span-2 text-slate-800 font-semibold line-clamp-3">
                          {purpose}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 border-b border-slate-100 p-3 sm:p-4">
                        <span className="font-bold text-slate-400">{t("rti.stepDepartment")}</span>
                        <span className="col-span-2 text-slate-800 font-semibold">
                          {notSureDept ? (isHindi ? "AI सुझाव (पक्का नहीं)" : "AI Suggestion (Not Sure)") : department}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 p-3 sm:p-4">
                        <span className="font-bold text-slate-400">{t("rti.stepLocation")}</span>
                        <span className="col-span-2 text-slate-800 font-semibold">
                          {city}, {state} {ward ? `(${ward})` : ""}
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-4 text-xs leading-5 text-amber-800 mb-6">
                      {t("rti.legalDisclaimer")}
                    </div>

                    {loading ? (
                      <div className="flex flex-col items-center justify-center p-6 border border-dashed border-navy-200 rounded-xl bg-navy-50/20">
                        <Loader2 className="animate-spin text-navy-700 mb-3" size={32} />
                        <span className="text-sm font-bold text-navy-800">
                          {t("loading.generatingRTI")}
                        </span>
                      </div>
                    ) : (
                      <button
                        onClick={handleGenerate}
                        className="btn-primary w-full py-3"
                      >
                        {t("rti.generateBtn")}
                      </button>
                    )}
                  </div>
                )}

                {/* Form Navigation Controls */}
                {!loading && (
                  <div className="mt-8 flex justify-between border-t border-slate-100 pt-6">
                    <button
                      disabled={step === 1}
                      onClick={prevStep}
                      className="btn-secondary disabled:opacity-30 disabled:hover:bg-white"
                    >
                      <ArrowLeft size={15} /> {t("common.back")}
                    </button>
                    {step < 5 && (
                      <button onClick={nextStep} className="btn-primary">
                        {t("common.continue")} <ArrowRight size={15} />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Helpful information */}
          <div className="lg:col-span-4">
            <RTITips lang={lang} />
          </div>
        </div>
      ) : (
        /* Result Page: Full-Width Document Draft Preview */
        <div className="space-y-6 mt-6">
          {/* Top Form Cards & Action Buttons */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Applicant inputs */}
            <div className="card p-5 lg:col-span-2">
              <h3 className="text-sm font-extrabold text-slate-800 mb-4 border-b border-slate-100 pb-2">
                {isHindi ? "आवेदक का विवरण दर्ज करें (वैकल्पिक)" : "Enter Applicant Details (Optional)"}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="app-name" className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {t("rti.applicantName")}
                  </label>
                  <input
                    id="app-name"
                    type="text"
                    value={applicantDetails.name}
                    onChange={(e) => handleApplicantChange("name", e.target.value)}
                    className="input py-2"
                    placeholder={isHindi ? "आपका पूरा नाम" : "Your full name"}
                  />
                </div>
                
                <div>
                  <label htmlFor="app-phone" className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {t("rti.applicantPhone")}
                  </label>
                  <input
                    id="app-phone"
                    type="text"
                    value={applicantDetails.phone}
                    onChange={(e) => handleApplicantChange("phone", e.target.value)}
                    className="input py-2"
                    placeholder="e.g., +91 9999999999"
                  />
                </div>
                
                <div>
                  <label htmlFor="app-email" className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {t("rti.applicantEmail")}
                  </label>
                  <input
                    id="app-email"
                    type="email"
                    value={applicantDetails.email}
                    onChange={(e) => handleApplicantChange("email", e.target.value)}
                    className="input py-2"
                    placeholder="e.g., citizen@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="app-address" className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {t("rti.applicantAddress")}
                  </label>
                  <input
                    id="app-address"
                    type="text"
                    value={applicantDetails.address}
                    onChange={(e) => handleApplicantChange("address", e.target.value)}
                    className="input py-2"
                    placeholder={isHindi ? "आपका पूरा पता" : "Your full postal address"}
                  />
                </div>
              </div>
            </div>

            {/* Actions Card */}
            <div className="card p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-slate-800 mb-3 border-b border-slate-100 pb-2">
                  {isHindi ? "कार्रवाई" : "Actions"}
                </h3>
                <div className="grid grid-cols-2 gap-2 lg:flex lg:flex-col lg:gap-3">
                  <button
                    onClick={handleCopy}
                    className="btn-primary py-2.5 text-xs lg:text-sm flex items-center justify-center gap-2"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    {copied ? (isHindi ? "कॉपी हो गया!" : "Copied!") : t("rti.copyRTI")}
                  </button>

                  <button
                    onClick={handleDownload}
                    className="btn-secondary py-2.5 text-xs lg:text-sm flex items-center justify-center gap-2"
                  >
                    <Download size={16} />
                    {t("rti.downloadRTI")}
                  </button>

                  <button
                    onClick={() => setIsEditingText(!isEditingText)}
                    className={`btn-secondary py-2.5 text-xs lg:text-sm flex items-center justify-center gap-2 ${
                      isEditingText ? "bg-navy-50 border-navy-300 text-navy-800" : ""
                    }`}
                  >
                    <Edit size={16} />
                    {isEditingText ? (isHindi ? "अवलोकन देखें" : "View Preview") : t("rti.editRTI")}
                  </button>

                  <button
                    onClick={resetForm}
                    className="btn-secondary py-2.5 text-xs lg:text-sm flex items-center justify-center gap-2 text-slate-500 hover:text-red-700"
                  >
                    <RotateCcw size={16} />
                    {t("rti.generateAgain")}
                  </button>
                </div>
              </div>

              <div className="text-[10px] text-slate-400 mt-4 leading-4">
                * {t("rti.draftNote")}
              </div>
            </div>
          </div>

          {/* Disclaimer & Notice Alerts */}
          <div className="flex flex-col gap-3">
            <div className="flex items-start gap-3 rounded-xl bg-blue-50 border border-blue-100 p-4 text-xs sm:text-sm text-blue-900 font-semibold">
              <AlertTriangle className="shrink-0 text-blue-600 mt-0.5" size={18} />
              <div>
                {t("rti.verifyNotice")}
              </div>
            </div>
            {(!generatedData.pio?.address || generatedData.pio.address.toLowerCase().includes("needs verification") || notSureDept) && (
              <div className="flex items-start gap-3 rounded-xl bg-amber-50 border border-amber-100 p-4 text-xs sm:text-sm text-amber-900 font-semibold">
                <AlertTriangle className="shrink-0 text-amber-600 mt-0.5" size={18} />
                <div>
                  {t("rti.authorityUncertain")} (PIO Address & Details need verification before mailing).
                </div>
              </div>
            )}
          </div>

          {/* Full-Width RTI Document Preview Sheet */}
          <div className="max-w-full">
            {isEditingText ? (
              <div className="card p-5 bg-slate-50">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {isHindi ? "RTI आवेदन पाठ संपादित करें" : "Edit RTI Application Text"}
                  </h3>
                  <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">
                    {isHindi ? "सीधा संपादन" : "Manual Edit Mode"}
                  </span>
                </div>
                <textarea
                  value={customText}
                  onChange={(e) => {
                    setCustomText(e.target.value);
                    setUserHasEdited(true);
                  }}
                  className="w-full min-h-[500px] font-mono text-xs sm:text-sm p-4 border border-slate-200 rounded-xl focus:ring-4 focus:ring-navy-100 outline-none leading-relaxed bg-white"
                />
              </div>
            ) : (
              <div className="card p-6 md:p-10 bg-white text-slate-800 max-w-full font-serif shadow-lg border border-slate-200 relative overflow-hidden">
                {/* Paper water mark effect */}
                <div className="absolute top-0 right-0 p-4 opacity-10 select-none pointer-events-none">
                  <FileText size={160} className="text-navy-900" />
                </div>

                {/* Authority Section */}
                <div className="border-b border-slate-200 pb-5 mb-6">
                  <h4 className="font-sans font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-2">
                    {isHindi ? "विभाग / लोक सूचना अधिकारी" : "Department / Public Information Officer"}
                  </h4>
                  <p className="text-sm font-bold text-slate-800">
                    {isHindi ? "सेवा में," : "To,"}
                  </p>
                  <p className="text-sm font-extrabold text-navy-800 mt-1">
                    {generatedData.pio?.designation || (isHindi ? "लोक सूचना अधिकारी (PIO)" : "Public Information Officer (PIO)")}
                  </p>
                  <p className="text-sm font-bold text-slate-700">
                    {generatedData.department || (isHindi ? "प्राधिकरण को सत्यापन की आवश्यकता है" : "Authority needs verification")}
                  </p>
                  <p className="text-sm text-slate-600 mt-1 italic">
                    {generatedData.pio?.address || (isHindi ? "प्राधिकरण को सत्यापन की आवश्यकता है" : "Authority needs verification")}
                  </p>
                  {generatedData.pio?.note && (
                    <p className="text-xs text-slate-400 mt-1">
                      Note: {generatedData.pio.note}
                    </p>
                  )}
                </div>

                {/* Subject Line */}
                <div className="mb-6">
                  <h4 className="font-sans font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-1">
                    {isHindi ? "विषय" : "Subject"}
                  </h4>
                  <p className="text-sm font-extrabold text-slate-800 border-l-4 border-navy-700 pl-3 py-1 bg-slate-50 rounded-r">
                    {generatedData.subject}
                  </p>
                </div>

                {/* Introductory body statement */}
                <div className="mb-6">
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {isHindi
                      ? "महोदय/महोदया,\n\nसूचना का अधिकार अधिनियम, 2005 की धारा 6(1) के तहत, मैं निम्नलिखित जानकारी प्रदान करने का अनुरोध करता/करती हूँ:"
                      : "Sir/Madam,\n\nUnder Section 6(1) of the Right to Information Act, 2005, I request you to please provide the following information:"}
                  </p>
                </div>

                {/* Specific Questions */}
                <div className="mb-6">
                  <h4 className="font-sans font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-2">
                    {isHindi ? "मांगी गई जानकारी (विशिष्ट प्रश्न)" : "Information Requested (Specific Questions)"}
                  </h4>
                  <ol className="list-decimal pl-5 space-y-3 text-sm text-slate-800 font-sans leading-relaxed">
                    {generatedData.questions && generatedData.questions.length > 0 ? (
                      generatedData.questions.map((q, idx) => (
                        <li key={idx} className="pl-1">
                          {q}
                        </li>
                      ))
                    ) : (
                      <li className="italic text-slate-400">
                        {isHindi ? "[मांगी गई जानकारी]" : "[Information requested]"}
                      </li>
                    )}
                  </ol>
                </div>

                {/* Fee & Payment Statement */}
                <div className="mb-6 border-t border-slate-100 pt-4">
                  <h4 className="font-sans font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-1">
                    {isHindi ? "शुल्क विवरण" : "Fee Details"}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    {isHindi
                      ? "मैंने निर्धारित शुल्क ₹10 का भुगतान कर दिया है / मैं आवश्यक अतिरिक्त शुल्क (यदि कोई हो) का भुगतान करने को तैयार हूँ।"
                      : "I have paid the prescribed fee of Rs. 10 / I am willing to pay the required additional fee (if any)."}
                  </p>
                  {generatedData.fee && (
                    <div className="mt-2 p-3 bg-slate-50 rounded-lg text-[11px] text-slate-500 font-sans leading-5">
                      <strong>Fee Amount:</strong> {generatedData.fee.amount} <br />
                      <strong>Suggested Modes:</strong> {Array.isArray(generatedData.fee.paymentModes) ? generatedData.fee.paymentModes.join(", ") : ""} <br />
                      {generatedData.fee.note && <span><strong>Note:</strong> {generatedData.fee.note}</span>}
                    </div>
                  )}
                </div>

                {/* Timeline info */}
                {generatedData.timeline && (
                  <div className="mb-6 bg-slate-50 border border-slate-100 rounded-lg p-3 text-[11px] text-slate-500 font-sans">
                    <h5 className="font-bold text-slate-600 uppercase tracking-wider text-[9px] mb-1.5">
                      {isHindi ? "समय सीमा और अपील संदर्भ" : "Timeline & Appeal Info"}
                    </h5>
                    <div className="space-y-1">
                      <div>&bull; <strong>Response Period:</strong> {generatedData.timeline.responseBy}</div>
                      <div>&bull; <strong>First Appeal:</strong> {generatedData.timeline.firstAppeal}</div>
                      <div>&bull; <strong>Second Appeal:</strong> {generatedData.timeline.secondAppeal}</div>
                    </div>
                  </div>
                )}

                {/* Applicant Details */}
                <div className="border-t border-slate-200 pt-5 mt-6 font-sans">
                  <h4 className="font-sans font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-3">
                    {isHindi ? "आवेदक का विवरण" : "Applicant Details"}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                    <div>
                      <span className="font-bold text-slate-500">{isHindi ? "नाम" : "Name"}:</span>{" "}
                      <span className="text-slate-800 font-semibold">{applicantDetails.name || "____________________"}</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-500">{isHindi ? "पता" : "Address"}:</span>{" "}
                      <span className="text-slate-800 font-semibold">{applicantDetails.address || "____________________"}</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-500">{isHindi ? "ईमेल" : "Email"}:</span>{" "}
                      <span className="text-slate-800 font-semibold">{applicantDetails.email || "____________________"}</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-500">{isHindi ? "फोन" : "Phone"}:</span>{" "}
                      <span className="text-slate-800 font-semibold">{applicantDetails.phone || "____________________"}</span>
                    </div>
                  </div>
                </div>

                {/* Legal Basis Footer */}
                <div className="mt-8 border-t border-slate-100 pt-4 flex flex-wrap gap-x-6 gap-y-2 text-[10px] text-slate-400 font-sans">
                  <div><strong>Act:</strong> {generatedData.legalBasis?.act || "Right to Information Act, 2005"}</div>
                  <div><strong>Application Section:</strong> {generatedData.legalBasis?.applicationSection || "Section 6"}</div>
                  <div><strong>Response Section:</strong> {generatedData.legalBasis?.responseSection || "Section 7"}</div>
                  <div><strong>Appeal Section:</strong> {generatedData.legalBasis?.appealSection || "Section 19"}</div>
                </div>

                {/* AI Disclaimer Section */}
                <div className="mt-8 pt-4 border-t border-slate-100 text-[10px] text-slate-400 italic font-sans leading-relaxed">
                  {t("rti.disclaimer")}: {generatedData.disclaimer || (isHindi ? "यह एक मसौदा है।" : "This is a draft.")}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}