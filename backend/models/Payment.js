// models/Payment.js
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: [true, "O valor do pagamento é obrigatório"],
    },
    currency: {
      type: String,
      default: "RWF",
      uppercase: true,
    },
    status: {
      type: String,
      enum: ["pending", "success", "failed"],
      default: "pending",
    },
    transactionId: {
      type: String,
      default: null,
    },
    customer: {
      name: {
        type: String,
        required: [true, "O nome do cliente é obrigatório"],
      },
      email: {
        type: String,
        required: [true, "O email do cliente é obrigatório"],
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email inválido"],
      },
      phone: {
        type: String,
        required: [true, "O telefone do cliente é obrigatório"],
      },
    },
  },
  {
    timestamps: true, // adiciona createdAt e updatedAt automaticamente
  }
);

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
