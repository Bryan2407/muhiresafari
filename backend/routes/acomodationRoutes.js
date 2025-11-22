// backend/routes/acomodationRoutes.js
import express from "express";
import multer from "multer";
import {
  getAcomodations,
  getAcomodationById,
  createAcomodation,
  updateAcomodation,
  deleteAcomodation
} from "../controllers/acomodationController.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/acomodations"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.get("/", getAcomodations);
router.get("/:id", getAcomodationById);
router.post("/", upload.array("images", 10), createAcomodation);
router.put("/:id", upload.array("images", 10), updateAcomodation);
router.delete("/:id", deleteAcomodation);

export default router;
