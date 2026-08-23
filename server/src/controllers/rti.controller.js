import { generateRTI } from "../services/rti.service.js";
import { sendSuccess, sendError } from "../utils/response.js";
import { logger } from "../utils/logger.js";

/**
 * POST /api/rti/generate
 */
export async function generate(req, res, next) {
  try {
    const { language = "hi", department, location, purpose, questions = [] } = req.body;

    if (!purpose?.trim()) {
      return sendError(res, "Purpose/information needed is required.", 400, "MISSING_PURPOSE");
    }
    if (!Array.isArray(questions)) {
      return sendError(res, "Questions must be an array.", 400, "INVALID_QUESTIONS");
    }

    const result = await generateRTI({
      department: department?.trim() || "",
      location: location?.trim() || "",
      purpose: purpose.trim(),
      questions: questions.filter((q) => typeof q === "string" && q.trim()),
      language,
    });

    return sendSuccess(res, result);

  } catch (err) {
    logger.error(`RTI generate error: ${err.message}`);
    next(err);
  }
}
