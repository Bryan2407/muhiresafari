//galleryRouts.js
import express from "express";
import multer from "multer";
  import {
  createGallery,
  getAllGallery,
  getGalleryById,
  updateGallery,
  deleteGallery
} from "../controllers/galleryController.js";


const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/gallery"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.get("/", getAllGallery);
router.get("/:id", getGalleryById);
router.post("/", upload.array("images", 10), createGallery);
router.put("/:id", upload.array("images", 10), updateGallery);
router.delete("/:id", deleteGallery);

export default router;
