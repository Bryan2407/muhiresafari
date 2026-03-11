import express from "express";
import {
  register,
  verifyEmail,
  login,
  refreshToken,
  forgotPassword,
  resetPassword
} from "../controllers/userController.js";

import { loginLimiter } from "../middleware/rateLimiter.js";
import upload from "../middleware/upload.js"; // Multer for file uploads

const router = express.Router();

/**
 * =========================
 * AUTH / USER ROUTES
 * =========================
 */

// Register (supports FormData + profile image)
router.post(
  "/register",
  upload.single("profileImage"), // Field name must match frontend FormData
  register
);

// Verify email
router.get("/verify-email", verifyEmail);

// Login (rate limited)
router.post("/login", loginLimiter, login);

// Refresh token
router.post("/refresh-token", refreshToken);

// Forgot password
router.post("/forgot-password", forgotPassword);

// Reset password
router.post("/reset-password", resetPassword);

export default router;
