//email campaign routes
import express from "express";
import { sendCampaignEmail } from "../controllers/emailCampaignController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/send",
  protect,
  adminOnly,
  sendCampaignEmail
);

export default router;
