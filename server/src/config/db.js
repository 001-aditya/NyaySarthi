import mongoose from "mongoose";
import { ENV } from "./env.js";
import { logger } from "../utils/logger.js";

export async function connectDB() {
  if (!ENV.MONGODB_URI) {
    logger.warn("MongoDB not configured — running without persistence.");
    return false;
  }

  try {
    await mongoose.connect(ENV.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    logger.info("MongoDB connected successfully.");
    return true;
  } catch (err) {
    logger.error(`MongoDB connection failed: ${err.message}`);
    logger.warn("Continuing without database — persistence disabled.");
    return false;
  }
}
