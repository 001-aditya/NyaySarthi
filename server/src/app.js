import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { ENV } from "./config/env.js";
import { generalRateLimit } from "./middleware/rateLimit.middleware.js";
import { errorMiddleware } from "./middleware/error.middleware.js";

// Routes
import chatRoutes from "./routes/chat.routes.js";
import caseRoutes from "./routes/case.routes.js";
import rtiRoutes from "./routes/rti.routes.js";
import schemeRoutes from "./routes/scheme.routes.js";
import authorityRoutes from "./routes/authority.routes.js";
import documentRoutes from "./routes/document.routes.js";

const app = express();

// ─── Security ────────────────────────────────────────────────
app.use(helmet());

// ─── CORS ────────────────────────────────────────────────────
// Parse configured frontend URLs (supports comma-separated values in FRONTEND_URL)
const envOrigins = (ENV.FRONTEND_URL || "")
  .split(",")
  .map((url) => url.trim())
  .filter(Boolean);

const devOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://10.91.80.42:5173",
];

const allowedOrigins = Array.from(new Set([...envOrigins, ...devOrigins]));

// LAN and Localhost IP matching regex for development (supports 10.x.x.x, 192.168.x.x, 172.16-31.x.x, 127.x.x.x, localhost)
const lanAndLocalhostRegex = /^https?:\/\/(localhost|127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)(:\d+)?$/;

const corsOptions = {
  origin(origin, callback) {
    // Allow requests with no origin (curl, Postman, mobile app)
    if (!origin) return callback(null, true);

    // Always allow explicitly listed allowed origins
    if (allowedOrigins.includes(origin)) return callback(null, true);

    // In development mode, allow any LAN IP or localhost on any port
    if (ENV.NODE_ENV !== "production" && lanAndLocalhostRegex.test(origin)) {
      return callback(null, true);
    }

    // Deny disallowed origins gracefully without throwing server error
    return callback(null, false);
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  credentials: true,
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.options("*", cors(corsOptions));

// ─── Logging ─────────────────────────────────────────────────
app.use(morgan(ENV.NODE_ENV === "production" ? "combined" : "dev"));

// ─── Body parsing ─────────────────────────────────────────────
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false }));

// ─── General rate limiting ────────────────────────────────────
app.use("/api", generalRateLimit);

// ─── Health check ─────────────────────────────────────────────
app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "NyaySarthi API is running",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});

// ─── API Routes ───────────────────────────────────────────────
app.use("/api/chat",       chatRoutes);
app.use("/api/cases",      caseRoutes);
app.use("/api/rti",        rtiRoutes);
app.use("/api/schemes",    schemeRoutes);
app.use("/api/authority",  authorityRoutes);
app.use("/api/documents",  documentRoutes);

// ─── 404 ──────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: { message: "Route not found.", code: "NOT_FOUND" },
  });
});

// ─── Error Middleware (must be last) ──────────────────────────
app.use(errorMiddleware);

export default app;
