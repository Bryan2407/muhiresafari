import crypto from "crypto";
import Payment from "../models/Payment.js";
import flutterwave from "../config/flutterwave.js";

/* =========================
   Create payment
========================= */
export const createPayment = async (req, res) => {
  try {
    const {
      amount,
      currency = "USD",
      item_id,
      payment_type
    } = req.body;

    // Required fields validation
    if (!amount || !item_id || !payment_type) {
      return res.status(400).json({
        message: "amount, item_id e payment_type são obrigatórios"
      });
    }

    // Can be a logged-in user or a guest
    const userId = req.user?.id || null;

    // Unique reference
    const tx_ref = `MUHIRE-${crypto.randomUUID()}`;

    // Persist a pending payment before redirecting
    const payment = await Payment.create({
      userId,
      item_id,
      payment_type,
      amount,
      currency,
      tx_ref,
      status: "pending"
    });

    // Create payment on Flutterwave
    const response = await flutterwave.post("/payments", {
      tx_ref,
      amount,
      currency,

      redirect_url: `${process.env.CLIENT_URL}/payment-success`,

      customer: {
        email: req.user?.email || "guest@muhire.com",
        name: req.user?.fullName || "Guest User"
      },

      customizations: {
        title: "Muhire Safari",
        description: "Pagamento de reserva"
      }
    });

    return res.json({
      paymentLink: response.data.data.link
    });

  } catch (error) {
    console.error("❌ Create payment error:", error);
    res.status(500).json({
      message: "Erro ao criar pagamento"
    });
  }
};

/* =========================
   Verify payment
========================= */
export const verifyPayment = async (req, res) => {
  try {
    const { transaction_id } = req.query;

    if (!transaction_id) {
      return res.status(400).json({ message: "transaction_id ausente" });
    }

    const response = await flutterwave.get(
      `/transactions/${transaction_id}/verify`
    );

    const data = response.data.data;

    const payment = await Payment.findOne({ tx_ref: data.tx_ref });
    if (!payment) {
      return res.status(404).json({ message: "Pagamento não encontrado" });
    }

    if (data.status === "successful") {
      payment.status = "successful";
      payment.flutterwaveId = data.id;
      payment.meta = data;
      await payment.save();
    }

    res.json({ payment });

  } catch (error) {
    console.error("❌ Verify payment error:", error);
    res.status(500).json({ message: "Erro ao verificar pagamento" });
  }
};
