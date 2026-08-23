import { logger } from "../utils/logger.js";

/**
 * Central Express error handler.
 * Never leaks stack traces to the client.
 */
// eslint-disable-next-line no-unused-vars
export function errorMiddleware(err, req, res, next) {
  logger.error(`${req.method} ${req.path} — ${err.message}`);

  const statusCode = err.statusCode || err.status || 500;
  const message =
    process.env.NODE_ENV === "production"
      ? "An unexpected error occurred."
      : err.message || "An unexpected error occurred.";

  return res.status(statusCode).json({
    success: false,
    error: {
      message,
      code: err.code || "SERVER_ERROR",
    },
  });
}

/**
 * Helper to create structured errors with a status code.
 */
export function createError(message, statusCode = 500, code = "SERVER_ERROR") {
  const err = new Error(message);
  err.statusCode = statusCode;
  err.code = code;
  return err;
}
