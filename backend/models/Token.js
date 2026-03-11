//Token
import mongoose from "mongoose";

const tokenSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "Client" },
  token: String,
  type: { type: String, enum: ["verify", "reset", "refresh"] },
  expiresAt: Date
});

export default mongoose.model("Token", tokenSchema);
