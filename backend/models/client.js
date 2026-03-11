//models/client.js
import mongoose from "mongoose";

const clientSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: String,
    password: { type: String, required: true },
    role: { type: String, enum: ["admin", "user"], default: "user" },
    profileImage: { type: String, default: "default.png" },
    emailVerified: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Client", clientSchema);
