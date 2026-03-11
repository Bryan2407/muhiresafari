import User from "../models/User.js";
import { sendEmail } from "../utils/sendEmail.js";

export const sendPromotion = async (req, res) => {
  try {
    const { title, message } = req.body;
    const image = req.file;

    if (!title || !message) {
      return res.status(400).json({ message: "Title and message are required" });
    }

    const users = await User.find({}, "email");

    if (users.length === 0) {
      return res.status(400).json({ message: "No users found" });
    }

    for (const user of users) {
      await sendEmail(
        user.email,
        title,
        `
          <h2>${title}</h2>
          <p>${message}</p>
          ${image ? `<img src="cid:promoImage" style="max-width:100%;margin-top:15px" />` : ""}
        `,
        image
      );
    }

    res.json({
      message: "Promotion sent successfully",
      total: users.length
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error sending promotion" });
  }
};
