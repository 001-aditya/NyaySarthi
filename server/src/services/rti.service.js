import { callAI } from "./ai.service.js";
import { getRTIPrompt } from "../prompts/rti.prompt.js";
import { logger } from "../utils/logger.js";

/**
 * Generate a structured RTI application draft.
 *
 * @param {object} params
 * @param {string} params.department
 * @param {string} params.location
 * @param {string} params.purpose
 * @param {string[]} params.questions
 * @param {string} [params.language]
 * @returns {Promise<object>}
 */
export async function generateRTI({ department, location, purpose, questions = [], language = "hi" }) {
  logger.debug(`RTI generate: dept="${department}", lang=${language}`);

  const prompt = getRTIPrompt({ department, location, purpose, questions, language });

  const fallback = getRTIFallback(language);

  return callAI({ prompt, language, fallback });
}

function getRTIFallback(language) {
  const isHindi = language === "hi";
  return {
    language,
    department: isHindi ? "संबंधित विभाग" : "Relevant Department",
    pio: {
      designation: isHindi ? "लोक सूचना अधिकारी (PIO)" : "Public Information Officer (PIO)",
      address: "Needs verification — check official department website",
      note: isHindi ? "विभाग की वेबसाइट पर PIO का नाम और पता देखें" : "Find PIO details on the department's official website",
    },
    subject: isHindi
      ? "सूचना का अधिकार अधिनियम, 2005 के अंतर्गत सूचना का अनुरोध"
      : "Request for Information under RTI Act, 2005",
    questions: [],
    applicationText: isHindi
      ? "AI सेवा उपलब्ध नहीं है। कृपया पुनः प्रयास करें।"
      : "AI service unavailable. Please try again.",
    fee: {
      amount: "₹10 for central government departments",
      paymentModes: ["Court fee stamp", "DD/Cheque", "Online (if available)"],
      note: "State departments may have different fees — verify",
    },
    timeline: {
      responseBy: "30 days from receipt",
      firstAppeal: "Within 30 days of no response",
      secondAppeal: "Within 90 days to Central/State Information Commission",
    },
    legalBasis: {
      act: "Right to Information Act, 2005",
      applicationSection: "Section 6",
      responseSection: "Section 7",
      appealSection: "Section 19",
    },
    disclaimer: isHindi
      ? "यह एक मसौदा है। दाखिल करने से पहले सभी विवरण जाँचें।"
      : "This is a draft. Verify all details before filing.",
  };
}
