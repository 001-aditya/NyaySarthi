import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, FileText, Landmark, MapPin, ShieldCheck, Sparkles, Languages, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import logoSrc from "../assets/logo.jpeg";

const featureIcons = [MessageCircle, FileText, Landmark, MapPin, Languages];

export default function Landing() {
  const { lang, setLang, t } = useLanguage();
  const navigate = useNavigate();
  const [problem, setProblem] = useState("");

  const features = t("landing.features");
  const steps = t("landing.steps");
  const trustPoints2 = t("landing.trustPoints2");
  const trustPoints = t("landing.trustPoints");

  const handleStart = () => {
    if (problem.trim()) {
      navigate("/chat", { state: { initialMessage: problem } });
    } else {
      navigate("/chat");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <div className="flex items-center gap-3">
          <div className="grid h-14 w-14 overflow-hidden place-items-center rounded-xl bg-navy-700 text-white shadow-sm">
            <img src={logoSrc} alt="NyaySarthi Logo" className="h-full w-full object-cover" />
          </div>
          <div>
            <div className="text-[17px] font-extrabold text-navy-700">NyaySarthi</div>
            <div className="text-[9px] font-bold uppercase tracking-widest text-slate-400">न्यायसारथी</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {/* Language switcher */}
          <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-white text-xs font-bold">
            <button
              onClick={() => setLang("en")}
              className={`px-3 py-2 transition ${lang === "en" ? "bg-navy-700 text-white" : "text-slate-500 hover:bg-slate-50"}`}
            >
              EN
            </button>
            <span className="text-slate-200">|</span>
            <button
              onClick={() => setLang("hi")}
              className={`px-3 py-2 transition ${lang === "hi" ? "bg-navy-700 text-white" : "text-slate-500 hover:bg-slate-50"}`}
            >
              हिंदी
            </button>
          </div>
          <Link to="/dashboard" className="btn-secondary text-sm">
            {t("landing.openApp")} <ArrowRight size={15} />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        {/* Hero */}
        <section className="pt-8 md:pt-16 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-700">
                <Sparkles size={13} /> {t("landing.heroTag")}
              </div>
              <h1 className="max-w-2xl text-4xl font-black tracking-tight text-slate-950 md:text-5xl lg:text-[3.2rem] lg:leading-[1.12]">
                {t("landing.heroTitle1")}{" "}
                <span className="text-navy-700">{t("landing.heroTitle2")}</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-500 md:text-lg">
                {t("landing.heroSubtitle")}
              </p>

              {/* Problem input on landing */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") handleStart(); }}
                  className="input flex-1 text-base"
                  placeholder={lang === "hi"
                    ? "उदाहरण: मेरे मकान मालिक ने जमा राशि वापस नहीं की..."
                    : "Example: My landlord has not returned my deposit..."}
                  aria-label={lang === "hi" ? "अपनी समस्या बताएं" : "Describe your problem"}
                />
                <button
                  onClick={handleStart}
                  className="btn-primary shrink-0 px-6 py-3 text-sm"
                >
                  {t("landing.heroCta")} <ArrowRight size={16} />
                </button>
              </div>

              <div className="mt-5">
                <a href="#how-it-works" className="btn-secondary px-5 py-2.5 text-sm">
                  {t("landing.heroSecondary")}
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-5 text-xs font-semibold text-slate-500">
                {Array.isArray(trustPoints) && trustPoints.map((x) => (
                  <span key={x} className="flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-teal-500" />
                    {x}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Live case preview */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="relative flex items-center justify-center"
            >
              <div className="absolute -inset-6 rounded-3xl bg-teal-100/40 blur-3xl" aria-hidden="true" />
              <img src={logoSrc} alt="NyaySarthi Logo" className="relative z-10 w-full max-w-md rounded-2xl shadow-2xl object-cover" />
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section className="mt-20 lg:mt-28">
          <div className="mb-8">
            <p className="eyebrow">{t("landing.featuresTag")}</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 md:text-3xl">{t("landing.featuresTitle")}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{t("landing.featuresSubtitle")}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {Array.isArray(features) && features.map(({ title, subTitle, desc }, i) => {
              const Icon = featureIcons[i];
              return (
                <div key={title} className="card p-5 transition hover:-translate-y-0.5 hover:border-navy-100">
                  <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-navy-100 text-navy-700">
                    <Icon size={19} />
                  </div>
                  <h3 className="text-sm font-bold text-slate-800">{title}</h3>
                  {subTitle && <p className="mt-0.5 text-[10px] font-semibold text-teal-600">{subTitle}</p>}
                  <p className="mt-2 text-xs leading-5 text-slate-500">{desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="mt-20 scroll-mt-20 lg:mt-28">
          <div className="mb-8 text-center">
            <p className="eyebrow">{t("landing.howItWorksTag")}</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 md:text-3xl">{t("landing.howItWorksTitle")}</h2>
            <p className="mt-2 text-sm text-slate-500">{t("landing.howItWorksSubtitle")}</p>
          </div>
          <div className="mx-auto max-w-3xl">
            <div className="space-y-0">
              {Array.isArray(steps) && steps.map(({ step, desc }, i) => (
                <div key={step} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy-700 text-xs font-bold text-white">{i + 1}</div>
                    {i < steps.length - 1 && <div className="h-full w-px bg-slate-200" />}
                  </div>
                  <div className="pb-8 pt-1.5">
                    <h3 className="text-sm font-bold text-slate-800">{step}</h3>
                    <p className="mt-1 text-xs leading-5 text-slate-500">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust */}
        <section className="mt-20 lg:mt-28">
          <div className="card mx-auto max-w-4xl overflow-hidden">
            <div className="grid gap-6 p-6 md:grid-cols-2 md:p-8">
              <div>
                <div className="mb-3 flex items-center gap-2 text-sm font-bold text-teal-700">
                  <ShieldCheck size={17} /> {t("landing.trustTag")}
                </div>
                <h2 className="text-xl font-black tracking-tight text-slate-900 md:text-2xl">{t("landing.trustTitle")}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-500">{t("landing.trustDesc")}</p>
              </div>
              <div className="space-y-3">
                {Array.isArray(trustPoints2) && trustPoints2.map(([title, desc]) => (
                  <div key={title} className="rounded-xl bg-slate-50 p-3">
                    <div className="text-xs font-bold text-slate-700">{title}</div>
                    <div className="mt-0.5 text-[11px] leading-5 text-slate-500">{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-20 text-center lg:mt-28">
          <h2 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">{t("landing.ctaTitle")}</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-500">{t("landing.ctaSubtitle")}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/case/new" className="btn-primary px-6 py-3">{t("landing.ctaBtn")} <ArrowRight size={16} /></Link>
            <Link to="/dashboard" className="btn-secondary px-6 py-3">{t("landing.ctaSecondary")}</Link>
          </div>
        </section>
      </main>

      {/* Disclaimer */}
      <div className="mx-auto max-w-7xl px-5 pb-4 md:px-8">
        <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4 text-center text-xs leading-5 text-amber-800">
          {t("landing.disclaimer")}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white px-5 py-6 text-center text-xs text-slate-400">
        <p>{t("landing.footer")}</p>
        <p className="mt-1">{t("landing.footerCopy")}</p>
      </footer>
    </div>
  );
}