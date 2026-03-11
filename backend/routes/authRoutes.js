//routs/authRouts.js
import express from "express";
import { registerAdmin, loginAdmin } from "../controllers/authController.js";

const router = express.Router();

router.post("/signup-admin", registerAdmin);
router.post("/login-admin", loginAdmin);

export default router;
