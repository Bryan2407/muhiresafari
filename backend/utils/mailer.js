import nodemailer from "nodemailer";
// backend/utils/mailer.js
import dotenv from "dotenv";
dotenv.config({ path: new URL("../.env", import.meta.url) });
  
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,

  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  },

  // Force IPv4 to avoid ::1 resolution issues
  family: 4,

  pool: true,
  maxConnections: 3,
  maxMessages: 50,

  tls: {
    rejectUnauthorized: false
  }
});

export default transporter;
