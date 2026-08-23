import { createContext, useContext, useState, useCallback, useMemo } from "react";
import en from "../locales/en";
import hi from "../locales/hi";

const locales = { en, hi };

const LanguageContext = createContext(null);

function detectLanguage() {
  const saved = localStorage.getItem("nyay_lang");
  if (saved && locales[saved]) return saved;
  const browser = (navigator.language || "en").slice(0, 2).toLowerCase();
  return locales[browser] ? browser : "en";
}

/** Resolve a dot-separated key, e.g. "dashboard.greeting" */
function resolve(obj, key) {
  return key.split(".").reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), obj);
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectLanguage);

  const setLang = useCallback((l) => {
    if (!locales[l]) return;
    setLangState(l);
    localStorage.setItem("nyay_lang", l);
  }, []);

  const t = useCallback(
    (key, fallback) => {
      const locale = locales[lang] || locales.en;
      const val = resolve(locale, key);
      if (val !== undefined) return val;
      // fallback to English
      const enVal = resolve(locales.en, key);
      if (enVal !== undefined) return enVal;
      return fallback ?? key;
    },
    [lang]
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
