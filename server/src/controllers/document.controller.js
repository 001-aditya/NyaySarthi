import { analyzeDocument } from "../services/document.service.js";
import { sendSuccess, sendError } from "../utils/response.js";
import { logger } from "../utils/logger.js";

/**
 * POST /api/documents/analyze
 * Accepts plain text input. OCR can be layered in later without changing this contract.
 */
export async function analyze(req, res, next) {
  try {
    const { text, language = "hi" } = req.body;

    if (!text?.trim()) {
      return sendError(
        res,
        "Document text is required. Paste the text content of the document.",
        400,
        "MISSING_TEXT"
      );
    }
    if (text.trim().length < 20) {
      return sendError(res, "Document text is too short. Please provide more content.", 400, "TEXT_TOO_SHORT");
    }
    if (text.trim().length > 10000) {
      return sendError(res, "Document text too long. Please keep it under 10,000 characters.", 400, "TEXT_TOO_LONG");
    }

    const result = await analyzeDocument({ text: text.trim(), language });
    return sendSuccess(res, result);

  } catch (err) {
    logger.error(`Document analyze error: ${err.message}`);
    next(err);
  }
}
