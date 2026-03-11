//model/banner.js
import mongoose from "mongoose";

const bannerSchema = new mongoose.Schema({
  text: String,
  slogan: String,
  link: String,
  image: String,
  video: String,
}, { timestamps: true });

export default mongoose.model("Banner", bannerSchema);
