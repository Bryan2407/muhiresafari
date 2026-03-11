import express from "express";
import { promoUpload } from "../middleware/promoUpload.js";
import { sendPromotion } from "../controllers/promotionController.js";

const router = express.Router();

router.post(
  "/send",
  promoUpload.single("image"),
  sendPromotion
);

export default router;
