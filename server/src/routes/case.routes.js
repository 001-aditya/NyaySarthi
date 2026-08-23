import { Router } from "express";
import { createCase, getCases, getCaseById, updateCase } from "../controllers/case.controller.js";

const router = Router();

router.post("/", createCase);
router.get("/", getCases);
router.get("/:id", getCaseById);
router.patch("/:id", updateCase);

export default router;
