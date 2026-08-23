import { callAI } from "./ai.service.js";
import { getDocumentPrompt } from "../prompts/document.prompt.js";
import { logger } from "../utils/logger.js";

/**
 * Translate a bureaucratic or legal document into plain citizen-friendly language.
 *
 * @param {object} params
 * @param {string} params.text        - The document text to analyze
 * @param {string} [params.language]  - "hi" | "en"
 * @returns {Promise<object>}
 */
export async function analyzeDocument({ text, language = "hi" }) {
  logger.debug(`Document analyze: ${text.length} chars [${language}]`);

  const prompt = getDocumentPrompt({ text, language });
  const fallback = getDocumentFallback(language);

  return callAI({ prompt, language, fallback });
}

function getDocumentFallback(language) {
  const isHindi = language === "hi";
  return {
    language,
    documentType: isHindi ? "सरकारी दस्तावेज़" : "Government Document",
    whatItSays: isHindi ? "AI सेवा अस्थायी रूप से अनुपलब्ध है।" : "AI service is temporarily unavailable.",
    simpleMeaning: isHindi
      ? "कृपया पुनः प्रयास करें। यदि समस्या बनी रहे तो AI API key जाँचें।"
      : "Please try again. If the issue persists, check your AI API key configuration.",
    issuedBy: "Needs verification",
    issuedTo: "Needs verification",
    whatToDo: [
      isHindi ? "मूल दस्तावेज़ ध्यान से पढ़ें" : "Read the original document carefully",
      isHindi ? "संबंधित विभाग से संपर्क करें" : "Contact the relevant department",
    ],
    requiredDocuments: [],
    deadline: "Needs verification",
    authority: "Needs verification",
    warnings: [
      isHindi
        ? "यदि दस्तावेज़ में कोई समय-सीमा है, तो उसे नज़रअंदाज़ न करें।"
        : "If the document mentions a deadline, do not ignore it.",
    ],
    disclaimer: isHindi
      ? "यह AI-आधारित अनुवाद है। कानूनी निर्णय से पहले मूल दस्तावेज़ और विभाग से पुष्टि करें।"
      : "This is an AI-powered translation. Verify with the original document and authority before taking legal action.",
  };
}
