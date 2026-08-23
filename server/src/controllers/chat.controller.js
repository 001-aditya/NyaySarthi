import { processChatMessage } from "../services/case.service.js";
import { sendSuccess, sendError } from "../utils/response.js";
import { logger } from "../utils/logger.js";

/**
 * POST /api/chat
 * Process a citizen message and return structured AI guidance.
 */
export async function chat(req, res, next) {
  try {
    const { message, language = "hi", conversationHistory = [] } = req.body;

    // Validate input
    if (!message || typeof message !== "string") {
      return sendError(res, "Message is required.", 400, "MISSING_MESSAGE");
    }
    const trimmed = message.trim();
    if (trimmed.length === 0) {
      return sendError(res, "Message cannot be empty.", 400, "EMPTY_MESSAGE");
    }
    if (trimmed.length > 2000) {
      return sendError(res, "Message too long. Please keep it under 2000 characters.", 400, "MESSAGE_TOO_LONG");
    }
    if (!["hi", "en"].includes(language)) {
      return sendError(res, "Language must be 'hi' or 'en'.", 400, "INVALID_LANGUAGE");
    }
    if (!Array.isArray(conversationHistory)) {
      return sendError(res, "conversationHistory must be an array.", 400, "INVALID_HISTORY");
    }

    const result = await processChatMessage({ message: trimmed, language, conversationHistory });
    return sendSuccess(res, result);

  } catch (err) {
    if (err.message === "AI_KEY_INVALID") {
      return sendError(res, "AI service configuration error. Check AI_API_KEY.", 503, "AI_KEY_INVALID");
    }
    if (err.message === "AI_QUOTA_EXCEEDED") {
      return sendError(res, "AI service quota exceeded. Try again in a moment.", 429, "AI_QUOTA_EXCEEDED");
    }
    logger.error(`Chat controller error: ${err.message}`);
    next(err);
  }
}
