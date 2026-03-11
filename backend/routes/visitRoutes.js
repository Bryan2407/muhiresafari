import express from "express";
import Visit from "../models/Visit.js";

const router = express.Router();

// Track a client visit (called by the public site)
router.post("/track", async (req, res) => {
  try {
    await Visit.create({
      ip: req.ip,
      userAgent: req.headers["user-agent"]
    });

    return res.sendStatus(204);
  } catch (err) {
    console.error("Visit track error:", err);
    return res.status(500).json({ message: "Error tracking visit" });
  }
});

// Get total visits (for public display)
router.get("/total", async (req, res) => {
  try {
    const total = await Visit.countDocuments();
    return res.json({ total });
  } catch (err) {
    console.error("Visit total error:", err);
    return res.status(500).json({ message: "Error fetching visits total" });
  }
});

export default router;
