import express from "express";
import { createPayment, verifyPayment } from "../controllers/paymentController.js";
import { flutterwaveWebhook } from "../controllers/paymentWebhook.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", protect, createPayment);
router.get("/verify", protect, verifyPayment);

// Webhook (no auth)
router.post("/webhook", express.json(), flutterwaveWebhook);

export default router;
