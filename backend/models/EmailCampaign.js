//email compaign model
import mongoose from "mongoose";

const emailCampaignSchema = new mongoose.Schema(
  {
    subject: { type: String, required: true },
    message: { type: String, required: true },
    sentBy: { type: mongoose.Schema.Types.ObjectId, ref: "Client" },
    totalRecipients: Number,
    status: {
      type: String,
      enum: ["pending", "sent", "failed"],
      default: "pending"
    }
  },
  { timestamps: true }
);

export default mongoose.model("EmailCampaign", emailCampaignSchema);
