import { Router } from "express";
import { match } from "../controllers/scheme.controller.js";
import { aiRateLimit } from "../middleware/rateLimit.middleware.js";

const router = Router();

router.post("/match", aiRateLimit, match);

export default router;
