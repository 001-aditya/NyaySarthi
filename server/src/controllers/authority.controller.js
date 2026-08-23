import { findAuthority } from "../services/authority.service.js";
import { sendSuccess, sendError } from "../utils/response.js";
import { logger } from "../utils/logger.js";

/**
 * POST /api/authority/find
 */
export async function find(req, res, next) {
  try {
    const { message, location, language = "hi" } = req.body;

    if (!message?.trim()) {
      return sendError(res, "Message describing the issue is required.", 400, "MISSING_MESSAGE");
    }
    if (message.trim().length > 1000) {
      return sendError(res, "Message too long. Please keep it under 1000 characters.", 400, "MESSAGE_TOO_LONG");
    }

    const result = await findAuthority({
      message: message.trim(),
      location: location?.trim() || "",
      language,
    });

    return sendSuccess(res, result);

  } catch (err) {
    logger.error(`Authority find error: ${err.message}`);
    next(err);
  }
}
