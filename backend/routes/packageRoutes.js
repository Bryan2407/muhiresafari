//packageRouts.js
import express from "express";
import multer from "multer";
import {
  getPackages,
  getPackageById,
  createPackage,
  updatePackage,
  deletePackage
} from "../controllers/packageController.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/packages"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.get("/", getPackages);
router.get("/:id", getPackageById);
router.post("/", upload.single("image"), createPackage);
router.put("/:id", upload.single("image"), updatePackage);
router.delete("/:id", deletePackage);

export default router;
