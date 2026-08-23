import { Router } from "express";
import { generate } from "../controllers/rti.controller.js";
import { aiRateLimit } from "../middleware/rateLimit.middleware.js";

const router = Router();

router.post("/generate", aiRateLimit, generate);

export default router;
