import { Router } from "express";
import { analyze } from "../controllers/document.controller.js";
import { aiRateLimit } from "../middleware/rateLimit.middleware.js";

const router = Router();

router.post("/analyze", aiRateLimit, analyze);

export default router;
