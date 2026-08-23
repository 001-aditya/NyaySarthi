/**
 * Send a successful JSON response.
 * @param {import('express').Response} res
 * @param {*} data
 * @param {number} [statusCode=200]
 */
export function sendSuccess(res, data, statusCode = 200) {
  return res.status(statusCode).json({ success: true, data });
}

/**
 * Send an error JSON response.
 * @param {import('express').Response} res
 * @param {string} message
 * @param {number} [statusCode=500]
 * @param {string} [code='SERVER_ERROR']
 */
export function sendError(res, message, statusCode = 500, code = "SERVER_ERROR") {
  return res.status(statusCode).json({
    success: false,
    error: { message, code },
  });
}
