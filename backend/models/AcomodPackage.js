// backend/models/AcomodPackage.js
import mongoose from "mongoose";

const acomodPackageSchema = new mongoose.Schema({
  name: String,
  description: String,
  image: String,
}, { timestamps: true });

export default mongoose.model("AcomodPackage", acomodPackageSchema);
