import { ENV, validateEnv } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { logger } from "./utils/logger.js";
import app from "./app.js";

async function main() {
  // 1. Validate environment variables
  const warnings = validateEnv();
  warnings.forEach((w) => logger.warn(w));

  // 2. Connect to MongoDB (non-blocking — server starts regardless)
  await connectDB();

  // 3. Start HTTP server
  const PORT = Number(ENV.PORT);
  const HOST = ENV.HOST;

  app.listen(PORT, HOST, () => {
    logger.info(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    logger.info(`  NyaySarthi API Server`);
    logger.info(`  Environment : ${ENV.NODE_ENV}`);
    logger.info(`  Listening   : http://${HOST}:${PORT}`);
    logger.info(`  Health      : http://localhost:${PORT}/api/health`);
    logger.info(`  LAN Access  : http://<YOUR_IP>:${PORT}/api/health`);
    logger.info(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
  });
}

main().catch((err) => {
  logger.error(`Fatal startup error: ${err.message}`);
  process.exit(1);
});
