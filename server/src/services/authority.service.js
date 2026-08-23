import { callAI } from "./ai.service.js";
import { getAuthorityPrompt } from "../prompts/authority.prompt.js";
import { logger } from "../utils/logger.js";

/**
 * Find the correct government authority for a civic issue.
 *
 * @param {object} params
 * @param {string} params.message
 * @param {string} [params.location]
 * @param {string} [params.language]
 * @returns {Promise<object>}
 */
export async function findAuthority({ message, location, language = "hi" }) {
  logger.debug(`Authority find: "${message.slice(0, 60)}" [${language}]`);

  const prompt = getAuthorityPrompt({ message, location, language });
  const fallback = getAuthorityFallback(language);

  return callAI({ prompt, language, fallback });
}

function getAuthorityFallback(language) {
  const isHindi = language === "hi";
  return {
    language,
    authority: isHindi ? "केंद्रीय लोक शिकायत निवारण प्रणाली" : "Central Public Grievance Redress System",
    authorityEn: "CPGRAMS",
    department: isHindi ? "प्रशासनिक सुधार और लोक शिकायत विभाग" : "Department of Administrative Reforms & Public Grievances",
    reason: isHindi
      ? "CPGRAMS केंद्र सरकार के सभी विभागों के लिए एकीकृत शिकायत प्रणाली है"
      : "CPGRAMS is the unified grievance portal for all central government departments",
    whatTheyHandle: isHindi
      ? "केंद्र सरकार के किसी भी विभाग से संबंधित शिकायतें"
      : "Grievances related to any central government department",
    immediateAction: isHindi
      ? "1. pgportal.gov.in पर जाएं\n2. 'Lodge Grievance' पर क्लिक करें\n3. विभाग चुनें और शिकायत दर्ज करें"
      : "1. Visit pgportal.gov.in\n2. Click 'Lodge Grievance'\n3. Select department and file complaint",
    escalation: isHindi
      ? "30 दिनों में जवाब न मिले तो Reminder भेजें या First Appeal करें"
      : "If no response in 30 days, send Reminder or file First Appeal",
    officialWebsite: "pgportal.gov.in",
    helplineNumber: "Needs verification",
    documents: isHindi
      ? ["आधार कार्ड", "शिकायत से संबंधित दस्तावेज़"]
      : ["Aadhaar card", "Documents related to the issue"],
    disclaimer: isHindi
      ? "यह AI-आधारित मार्गदर्शन है। अधिकृत जानकारी के लिए विभाग की वेबसाइट देखें।"
      : "This is AI-powered guidance. Check the official department website for accurate information.",
  };
}
