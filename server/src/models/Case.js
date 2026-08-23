import mongoose from "mongoose";

const authoritySchema = new mongoose.Schema({
  name: String,
  department: String,
  reason: String,
  whatTheyHandle: String,
  nextAction: String,
  officialSource: String,
}, { _id: false });

const sourceSchema = new mongoose.Schema({
  name: String,
  reference: String,
  note: String,
}, { _id: false });

const caseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },
    language: {
      type: String,
      enum: ["hi", "en"],
      default: "hi",
    },
    category: {
      type: String,
      enum: [
        "rti",
        "scheme",
        "consumer",
        "tenant_landlord",
        "electricity",
        "water",
        "road_public_works",
        "government_grievance",
        "document_notice",
        "workplace",
        "general_civic",
        "legal_general",
      ],
      default: "general_civic",
    },
    status: {
      type: String,
      enum: ["active", "in-progress", "completed", "archived"],
      default: "active",
    },
    intent: { type: String, default: "" },
    summary: { type: String, default: "" },
    urgency: {
      type: String,
      enum: ["low", "normal", "high", "urgent"],
      default: "normal",
    },
    authority: { type: authoritySchema, default: null },
    actionPlan: { type: [String], default: [] },
    documents: { type: [String], default: [] },
    sources: { type: [sourceSchema], default: [] },
    nextStep: { type: String, default: "" },
    // Anonymous session — no auth required for hackathon
    sessionId: { type: String, default: "anonymous" },
  },
  {
    timestamps: true,
  }
);

// Index for session-based queries
caseSchema.index({ sessionId: 1, createdAt: -1 });

export const Case = mongoose.model("Case", caseSchema);
