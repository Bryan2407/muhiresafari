//payment.js
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    tx_ref: { type: String, required: true, unique: true },
    transaction_id: { type: Number },
    amount: { type: Number, required: true },
    currency: { type: String, default: "RWF" },

    status: {
      type: String,
      enum: ["pending", "successful", "failed"],
      default: "pending"
    },

    customer: {
      name: String,
      email: String,
      phone: String
    },

    payment_type: {
      type: String, // package | accommodation
      required: true
    },

    item_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);
