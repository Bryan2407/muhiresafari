// models/uploadModel.js
import mongoose from "mongoose";

const uploadSchema = new mongoose.Schema(
  {
    type: { type: String, required: true }, // "banner", "package", "destination", "blog", "gallery"
    title: String,
    description: String,
    subtitle: String,
    link: String,
    package: String,
    days: Number,
    schedule: String,
    price: Number,
    location: String,
    media: [String], // imagens ou vídeos
  },
  { timestamps: true }
);

export default mongoose.model("Upload", uploadSchema);
