//blog.js
import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  title: String,
  text: String,
  media: [String],
  location: String,
}, { timestamps: true });

export default mongoose.model("Blog", blogSchema);
