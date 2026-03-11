import crypto from "crypto";
import Payment from "../models/Payment.js";

export const flutterwaveWebhook = async (req, res) => {
  const signature = req.headers["verif-hash"];

  // Validate webhook signature
  if (signature !== process.env.FLW_WEBHOOK_SECRET) {
    return res.status(401).send("Unauthorized");
  }

  const event = req.body;

  if (event.status === "successful") {
    const payment = await Payment.findOne({ txRef: event.tx_ref });

    if (payment && payment.status !== "successful") {
      payment.status = "successful";
      payment.flutterwaveId = event.id;
      payment.meta = event;
      await payment.save();
    }
  }

  res.sendStatus(200);
};
