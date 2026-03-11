//Gallery.js
import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema({
  images: [String],
}, { timestamps: true });

export default mongoose.model("Gallery", gallerySchema);
