import { callAI } from "./ai.service.js";
import { getSystemPrompt } from "../prompts/system.prompt.js";
import { logger } from "../utils/logger.js";

/**
 * Process a chat message through the civic AI orchestrator.
 * Transforms a citizen's problem into structured guidance.
 *
 * @param {object} params
 * @param {string} params.message
 * @param {string} [params.language]
 * @param {Array}  [params.conversationHistory]
 * @returns {Promise<object>}
 */
export async function processChatMessage({ message, language = "hi", conversationHistory = [] }) {
  logger.debug(`Chat: "${message.slice(0, 60)}..." [${language}]`);

  const prompt = buildChatPrompt(message, language);

  return callAI({
    prompt,
    language,
    systemPrompt: getSystemPrompt(language),
    conversationHistory,
  });
}

/**
 * Build the user-facing prompt with language context injected.
 */
function buildChatPrompt(message, language) {
  const langNote = language === "hi"
    ? "नागरिक ने हिंदी में सवाल पूछा है। कृपया पूरा जवाब सरल हिंदी में दें।"
    : "The citizen has asked in English. Please respond entirely in simple English.";

  return `${langNote}

CITIZEN'S MESSAGE:
"${message}"

Analyze this message and return the structured JSON guidance as defined in your system instructions.
Remember:
- Do NOT fabricate laws, section numbers, or addresses.
- Mark anything uncertain as "Needs verification" (or "जाँच आवश्यक है" in Hindi).
- Keep language simple and accessible.`;
}
