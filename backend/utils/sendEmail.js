import transporter from "./mailer.js";
// backend/utils/mailer.js
import dotenv from "dotenv";
dotenv.config({ path: new URL("../.env", import.meta.url) });

export const sendEmail = async (
  to,
  subject,
  html,
  image = null,
  options = {}
) => {
  if (!to) throw new Error("Email de destino não fornecido");

  try {
    const info = await transporter.sendMail({
      from: `"Muhire Safari" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,

      attachments: image
        ? [{
            filename: image.filename,
            path: image.path,
            cid: "promoImage"
          }]
        : [],

      // Optional extras
      priority: options.priority || "normal",
      headers: {
        "X-Mailer": "Muhire Safari Campaign System"
      }
    });

    console.log(`✅ Email enviado para ${to} | ID: ${info.messageId}`);
    return info;

  } catch (error) {
    console.error(`❌ Falha ao enviar email para ${to}`);
    console.error(error.message);

    // Do not fail the entire campaign on a single email error
    return null;
  }
};
