import dotenv from "dotenv";
dotenv.config();

export const ENV = {
  PORT: process.env.PORT || 5000,
  HOST: process.env.HOST || "0.0.0.0",
  NODE_ENV: process.env.NODE_ENV || "development",
  MONGODB_URI: process.env.MONGODB_URI || "",
  AI_API_KEY: process.env.AI_API_KEY || "",
  AI_MODEL: process.env.AI_MODEL || "openrouter/free",
  AI_BASE_URL: process.env.AI_BASE_URL || "https://openrouter.ai/api/v1",
  FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:5173",
};

export function validateEnv() {
  const warnings = [];
  if (!ENV.MONGODB_URI) {
    warnings.push("MONGODB_URI not set — running without persistence.");
  }
  if (!ENV.AI_API_KEY) {
    warnings.push("AI_API_KEY not set — AI features will return mock responses.");
  }
  return warnings;
}
