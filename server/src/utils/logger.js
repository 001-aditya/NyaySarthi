const ts = () => new Date().toISOString();

export const logger = {
  info:  (msg) => console.log(`[INFO]  ${ts()} ${msg}`),
  warn:  (msg) => console.warn(`[WARN]  ${ts()} ${msg}`),
  error: (msg) => console.error(`[ERROR] ${ts()} ${msg}`),
  debug: (msg) => {
    if (process.env.NODE_ENV !== "production") {
      console.log(`[DEBUG] ${ts()} ${msg}`);
    }
  },
};
