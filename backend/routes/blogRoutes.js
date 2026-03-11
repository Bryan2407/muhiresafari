//blogRoutes.js
import express from "express";
import multer from "multer";
import {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog
} from "../controllers/blogController.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/blogs"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.get("/", getBlogs);
router.get("/:id", getBlogById);
router.post("/", upload.array("media", 5), createBlog);
router.put("/:id", upload.array("media", 5), updateBlog);
router.delete("/:id", deleteBlog);

export default router;
