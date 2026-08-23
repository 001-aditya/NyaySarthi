import rateLimit from "express-rate-limit";

/**
 * Rate limiter for AI endpoints (chat, RTI, authority, schemes, documents).
 * Liberal for hackathon testing: 60 requests per minute per IP.
 */
export const aiRateLimit = rateLimit({
  windowMs: 60 * 1000,        // 1 minute
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      message: "Too many requests. Please wait a moment and try again.",
      code: "RATE_LIMIT_EXCEEDED",
    },
  },
});

/**
 * General API rate limiter for non-AI routes.
 * 200 requests per minute per IP.
 */
export const generalRateLimit = rateLimit({
  windowMs: 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      message: "Too many requests. Please try again shortly.",
      code: "RATE_LIMIT_EXCEEDED",
    },
  },
});
