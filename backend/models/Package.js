//package.js
import mongoose from "mongoose";

  const packageSchema = new mongoose.Schema({
    name: String,
    description: String,
    image: String,
  }, { timestamps: true });

  export default mongoose.model("Package", packageSchema);
