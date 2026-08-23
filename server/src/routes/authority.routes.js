import { Router } from "express";
import { find } from "../controllers/authority.controller.js";
import { aiRateLimit } from "../middleware/rateLimit.middleware.js";

const router = Router();

router.post("/find", aiRateLimit, find);

export default router;
