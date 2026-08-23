import { callAI } from "./ai.service.js";
import { getSchemePrompt } from "../prompts/scheme.prompt.js";
import { logger } from "../utils/logger.js";

/**
 * Match citizen profile to relevant government schemes.
 *
 * @param {object} params
 * @param {string} [params.state]
 * @param {string} [params.income]
 * @param {string} [params.occupation]
 * @param {string} [params.familySize]
 * @param {string} [params.category]
 * @param {string} [params.language]
 * @returns {Promise<object>}
 */
export async function matchSchemes({ state, income, occupation, familySize, category, language = "hi" }) {
  logger.debug(`Scheme match: state=${state}, income=${income}, lang=${language}`);

  const prompt = getSchemePrompt({ state, income, occupation, familySize, category, language });
  const fallback = getSchemeFallback(language);

  return callAI({ prompt, language, fallback });
}

function getSchemeFallback(language) {
  const isHindi = language === "hi";
  return {
    language,
    profile: {},
    schemes: [
      {
        name: "Ayushman Bharat PM-JAY",
        nameHi: "आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना",
        ministry: isHindi ? "स्वास्थ्य और परिवार कल्याण मंत्रालय" : "Ministry of Health & Family Welfare",
        benefit: isHindi ? "₹5 लाख तक का स्वास्थ्य बीमा" : "Health insurance up to ₹5 lakh per family per year",
        eligibilityStatus: "May qualify",
        eligibilityReason: isHindi ? "SECC डेटाबेस में सूचीबद्ध परिवार पात्र हैं" : "Families listed in SECC database are eligible",
        checks: [],
        missing: [isHindi ? "SECC में नाम जांचें" : "Check name in SECC database"],
        howToApply: isHindi ? "pmjay.gov.in पर जाएं या नजदीकी आयुष्मान मित्र से मिलें" : "Visit pmjay.gov.in or nearest Ayushman Mitra",
        documents: isHindi ? ["आधार कार्ड", "राशन कार्ड"] : ["Aadhaar card", "Ration card"],
        officialPortal: "pmjay.gov.in",
        helpline: "14555",
      },
    ],
    generalAdvice: isHindi
      ? "myscheme.gov.in पर जाएं — यह सरकार का आधिकारिक पोर्टल है जहाँ आप अपनी योग्यता के अनुसार सभी सरकारी योजनाएं देख सकते हैं।"
      : "Visit myscheme.gov.in — the official government portal to find all schemes you may be eligible for.",
    mySchemePortal: "myscheme.gov.in",
    disclaimer: isHindi
      ? "पात्रता AI अनुमान है। आवेदन से पहले आधिकारिक पोर्टल से जाँचें।"
      : "Eligibility is an AI estimate. Verify from the official portal before applying.",
  };
}
