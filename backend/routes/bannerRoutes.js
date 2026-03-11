import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

import {
  createBanner,
  getBanners,
  getBannerById,
  updateBanner,
  deleteBanner
} from "../controllers/bannerController.js";

const router = express.Router();

// __dirname shim for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Absolute upload path
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads/banners"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.get("/", getBanners);
router.get("/:id", getBannerById);
router.post("/", upload.fields([{ name: "image" }, { name: "video" }]), createBanner);
router.put("/:id", upload.fields([{ name: "image" }, { name: "video" }]), updateBanner);
router.delete("/:id", deleteBanner);

export default router;
