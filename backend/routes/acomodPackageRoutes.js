//acomodPackageRoutes.js
import express from "express";
import multer from "multer";
import {
  createAcomodPackage,
  listAcomodPackages,
  getAcomodPackageById,
  updateAcomodPackage,
  deleteAcomodPackage
} from "../controllers/acomodPackageController.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/acomod-packages"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.get("/", listAcomodPackages);
router.get("/:id", getAcomodPackageById);
router.post("/", upload.single("image"), createAcomodPackage);
router.put("/:id", upload.single("image"), updateAcomodPackage);
router.delete("/:id", deleteAcomodPackage);

export default router;