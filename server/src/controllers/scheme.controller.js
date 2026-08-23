import { matchSchemes } from "../services/scheme.service.js";
import { sendSuccess, sendError } from "../utils/response.js";
import { logger } from "../utils/logger.js";

/**
 * POST /api/schemes/match
 */
export async function match(req, res, next) {
  try {
    const { state, income, occupation, familySize, category, language = "hi" } = req.body;

    // At least one profile field is required for meaningful matching
    const hasProfile = state || income || occupation || familySize || category;
    if (!hasProfile) {
      return sendError(
        res,
        "Please provide at least one profile detail (state, income, occupation, familySize, or category).",
        400,
        "MISSING_PROFILE"
      );
    }

    const result = await matchSchemes({ state, income, occupation, familySize, category, language });
    return sendSuccess(res, result);

  } catch (err) {
    logger.error(`Scheme match error: ${err.message}`);
    next(err);
  }
}
