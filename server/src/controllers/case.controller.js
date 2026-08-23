import mongoose from "mongoose";
import { Case } from "../models/Case.js";
import { sendSuccess, sendError } from "../utils/response.js";
import { logger } from "../utils/logger.js";

const DB_AVAILABLE = () => mongoose.connection.readyState === 1;

// In-memory store for when MongoDB is not configured
const memStore = [];

/**
 * POST /api/cases
 */
export async function createCase(req, res, next) {
  try {
    const { title, description, language = "hi", category = "general_civic", intent, summary, urgency, authority, actionPlan, documents, sources, nextStep } = req.body;

    if (!title?.trim()) return sendError(res, "Title is required.", 400, "MISSING_TITLE");
    if (!description?.trim()) return sendError(res, "Description is required.", 400, "MISSING_DESCRIPTION");

    const payload = {
      title: title.trim(),
      description: description.trim(),
      language,
      category,
      intent: intent || "",
      summary: summary || "",
      urgency: urgency || "normal",
      authority: authority || null,
      actionPlan: actionPlan || [],
      documents: documents || [],
      sources: sources || [],
      nextStep: nextStep || "",
      status: "active",
    };

    if (DB_AVAILABLE()) {
      const doc = await Case.create(payload);
      return sendSuccess(res, doc.toObject(), 201);
    }

    // Fallback: in-memory
    const memCase = { _id: `mem_${Date.now()}`, ...payload, createdAt: new Date(), updatedAt: new Date() };
    memStore.push(memCase);
    logger.warn("Case saved to memory (no DB). Will be lost on server restart.");
    return sendSuccess(res, memCase, 201);

  } catch (err) {
    logger.error(`createCase error: ${err.message}`);
    next(err);
  }
}

/**
 * GET /api/cases
 */
export async function getCases(req, res, next) {
  try {
    if (DB_AVAILABLE()) {
      const cases = await Case.find({}).sort({ createdAt: -1 }).limit(50).lean();
      return sendSuccess(res, cases);
    }
    return sendSuccess(res, [...memStore].reverse());
  } catch (err) {
    logger.error(`getCases error: ${err.message}`);
    next(err);
  }
}

/**
 * GET /api/cases/:id
 */
export async function getCaseById(req, res, next) {
  try {
    const { id } = req.params;

    if (DB_AVAILABLE()) {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return sendError(res, "Invalid case ID.", 400, "INVALID_ID");
      }
      const doc = await Case.findById(id).lean();
      if (!doc) return sendError(res, "Case not found.", 404, "NOT_FOUND");
      return sendSuccess(res, doc);
    }

    const found = memStore.find((c) => c._id === id);
    if (!found) return sendError(res, "Case not found.", 404, "NOT_FOUND");
    return sendSuccess(res, found);

  } catch (err) {
    logger.error(`getCaseById error: ${err.message}`);
    next(err);
  }
}

/**
 * PATCH /api/cases/:id
 */
export async function updateCase(req, res, next) {
  try {
    const { id } = req.params;
    const allowed = ["status", "title", "description", "actionPlan", "documents", "nextStep"];
    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    if (Object.keys(updates).length === 0) {
      return sendError(res, "No valid fields to update.", 400, "NO_UPDATES");
    }

    if (DB_AVAILABLE()) {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return sendError(res, "Invalid case ID.", 400, "INVALID_ID");
      }
      const doc = await Case.findByIdAndUpdate(id, { $set: updates }, { new: true, runValidators: true }).lean();
      if (!doc) return sendError(res, "Case not found.", 404, "NOT_FOUND");
      return sendSuccess(res, doc);
    }

    const idx = memStore.findIndex((c) => c._id === id);
    if (idx === -1) return sendError(res, "Case not found.", 404, "NOT_FOUND");
    memStore[idx] = { ...memStore[idx], ...updates, updatedAt: new Date() };
    return sendSuccess(res, memStore[idx]);

  } catch (err) {
    logger.error(`updateCase error: ${err.message}`);
    next(err);
  }
}
