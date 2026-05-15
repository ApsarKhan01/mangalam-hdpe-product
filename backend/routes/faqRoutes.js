import { Router } from "express";
import {
  getFAQs,
  getAllFAQsAdmin,
  createFAQ,
  updateFAQ,
  deleteFAQ,
} from "../controllers/faqController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.get("/", getFAQs);
router.get("/admin/all", protect, getAllFAQsAdmin);
router.post("/", protect, createFAQ);
router.put("/:id", protect, updateFAQ);
router.delete("/:id", protect, deleteFAQ);

export default router;
