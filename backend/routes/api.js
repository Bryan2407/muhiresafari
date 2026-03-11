// Public upload endpoints
import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

import { createBanner } from "../controllers/bannerController.js";
import { createPackage } from "../controllers/packageController.js";
import { createDestination } from "../controllers/destinationController.js";
import { createAcomodPackage, listAcomodPackages } from "../controllers/acomodPackageController.js";
import { createAcomodation } from "../controllers/acomodationController.js";
import { createBlog } from "../controllers/blogController.js";
import { createGallery } from "../controllers/galleryController.js";

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Multer config
// Persist uploads under backend/uploads regardless of cwd
const storage = multer.diskStorage({
  destination: (req, file, cb) =>
    cb(null, path.join(__dirname, "..", "uploads")),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// Routes
router.post("/banner", upload.fields([{name:"image"}, {name:"video"}]), createBanner);
router.post("/package", upload.single("image"), createPackage);
router.post("/destination", upload.single("image"), createDestination);
router.post("/acomod-packages", upload.single("image"), createAcomodPackage);
router.get("/acomod-packages", listAcomodPackages);
router.post("/acomodations", upload.array("images"), createAcomodation);
router.post("/blog", upload.array("media"), createBlog);
router.post("/uploads", upload.array("images"), createGallery);

export default router;
