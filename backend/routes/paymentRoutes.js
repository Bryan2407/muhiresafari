// routes/paymentRoutes.js
import express from "express";
import { initiatePayment, paymentCallback } from "../controllers/paymentController.js";

const router = express.Router();

// Iniciar pagamento
router.post("/initiate", initiatePayment);

// Callback do Flutterwave
router.get("/callback", paymentCallback);

export default router;
