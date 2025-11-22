// controllers/paymentController.js
import Payment from "../models/Payment.js";

const FLW_SECRET_KEY = process.env.FLW_SECRET_KEY;

export const initiatePayment = async (req, res) => {
  try {
    const { amount, currency, customer } = req.body;

    if (!amount || typeof amount !== "number" || amount <= 0)
      return res.status(400).json({ error: "amount inválido" });

    if (!customer || !customer.email || !customer.name || !customer.phone)
      return res.status(400).json({ error: "customer inválido" });

    const payment = await Payment.create({
      amount,
      currency: currency || "RWF",
      customer,
      status: "pending",
    });

    const payload = {
      tx_ref: payment._id.toString(),
      amount,
      currency: currency || "RWF",
      redirect_url: `${process.env.BASE_URL}/api/payments/callback`,
      customer: {
        email: customer.email,
        phonenumber: customer.phone,
        name: customer.name,
      },
      customizations: {
        title: "Pagamento Turismo",
        description: "Reserva de viagem",
      },
    };

    const response = await fetch("https://api.flutterwave.com/v3/payments", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${FLW_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (data.status === "success" && data.data?.link) {
      return res.status(200).json({ link: data.data.link });
    } else {
      return res.status(400).json({ error: data.message || "Erro no Flutterwave" });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro interno" });
  }
};

export const paymentCallback = async (req, res) => {
  try {
    const { transaction_id, tx_ref, status } = req.query;
    if (!tx_ref) return res.status(400).json({ error: "tx_ref não fornecido" });

    const payment = await Payment.findById(tx_ref);
    if (!payment) return res.status(404).json({ error: "Pagamento não encontrado" });

    payment.status = status === "successful" ? "success" : "failed";
    payment.transactionId = transaction_id;

    await payment.save();
    return res.status(200).json({ message: "Pagamento atualizado", payment });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro interno" });
  }
};
