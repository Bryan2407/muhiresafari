import express from "express";
import multer from "multer";
import { 
  createBanner, 
  getBanners, 
  getBannerById,  // ✅ ISSO PRECISA ESTAR AQUI
  updateBanner, 
  deleteBanner 
} from "../controllers/bannerController.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/banners"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.get("/", getBanners);
router.get("/:id", getBannerById); // ✅ AGORA ELE EXISTE
router.post("/", upload.fields([{ name: "image" }, { name: "video" }]), createBanner);
router.put("/:id", upload.fields([{ name: "image" }, { name: "video" }]), updateBanner);
router.delete("/:id", deleteBanner);

export default router;
