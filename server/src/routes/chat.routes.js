import { Router } from "express";
import { chat } from "../controllers/chat.controller.js";
import { aiRateLimit } from "../middleware/rateLimit.middleware.js";

const router = Router();

router.post("/", aiRateLimit, chat);

export default router;
