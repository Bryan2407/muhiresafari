import Payment from "../models/Payment.js";

export const flutterwaveWebhook = async (req, res) => {
  const signature = req.headers["verif-hash"];

  if (signature !== process.env.FLW_WEBHOOK_SECRET) {
    return res.status(401).end();
  }

  const event = req.body;

  if (event.event === "charge.completed") {
    const txRef = event.data.tx_ref;

    const payment = await Payment.findOne({ txRef });
    if (payment && event.data.status === "successful") {
      payment.status = "successful";
      payment.flutterwaveId = event.data.id;
      payment.meta = event.data;
      await payment.save();
    }
  }

  res.status(200).end();
};
