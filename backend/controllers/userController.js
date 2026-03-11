
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import Client from "../models/client.js";
import Token from "../models/Token.js";
import AuditLog from "../models/AuditLog.js";
import { sendEmail } from "../utils/sendEmail.js";

/* =========================
   AUDIT LOGGER
========================= */
const log = (userId, action, ip) => {
  return AuditLog.create({ userId, action, ip });
};

/* =========================
   REGISTER
========================= */
export const register = async (req, res) => {
  try {
    const { fullName, email, phone, password } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "Campos obrigatórios ausentes" });
    }

    const existingUser = await Client.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email já registrado" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const profileImage = req.file
      ? `uploads/profiles/${req.file.filename}`
      : "default.png";

    const user = await Client.create({
      fullName,
      email,
      phone,
      password: hashedPassword,
      profileImage,
      role: "user",
      emailVerified: false
    });

    // Verification token for email confirmation
    const token = crypto.randomBytes(32).toString("hex");

    await Token.create({
      userId: user._id,
      token,
      type: "verify",
      expiresAt: Date.now() + 60 * 60 * 1000 // 1 hour
    });

    // Frontend link used for email verification
    const verifyLink = `${process.env.CLIENT_URL}/verify-email?token=${token}`;

    await sendEmail(
      email,
      "Verifique seu email",
      `
        <h2>Bem-vindo à Muhire Safari 🦁</h2>
        <p>Obrigado por se registrar.</p>

        <p>Clique no botão abaixo para verificar seu email:</p>

        <p>
          <a href="${verifyLink}"
             target="_blank"
             style="
               display:inline-block;
               padding:12px 24px;
               background:#007bff;
               color:#ffffff;
               text-decoration:none;
               border-radius:6px;
               font-weight:bold;
             ">
            Verificar Email
          </a>
        </p>

        <p>Ou copie este link:</p>
        <p>${verifyLink}</p>
      `
    );

    await log(user._id, "USER_REGISTERED", req.ip);

    res.status(201).json({
      message: "Registro realizado. Verifique seu email."
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* =========================
   VERIFY EMAIL
========================= */
export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;

    const record = await Token.findOne({
      token,
      type: "verify"
    });

    if (!record) {
      return res.status(400).json({ message: "Token inválido ou expirado" });
    }

    await Client.findByIdAndUpdate(record.userId, {
      emailVerified: true
    });

    await record.deleteOne();

    res.json({ message: "Email verificado com sucesso" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   LOGIN
========================= */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Client.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Credenciais inválidas" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Credenciais inválidas" });
    }

    // Block login if email is not verified
    if (!user.emailVerified) {
      return res.status(403).json({
        message: "Confirme seu email antes de fazer login"
      });
    }

    const accessToken = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    const refreshToken = crypto.randomBytes(40).toString("hex");

    await Token.create({
      userId: user._id,
      token: refreshToken,
      type: "refresh",
      expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000
    });

    await log(user._id, "USER_LOGIN", req.ip);

    res.json({
      accessToken,
      refreshToken,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        profileImage: user.profileImage
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   REFRESH TOKEN
========================= */
export const refreshToken = async (req, res) => {
  try {
    const record = await Token.findOne({
      token: req.body.refreshToken,
      type: "refresh"
    });

    if (!record) {
      return res.status(401).json({ message: "Refresh token inválido" });
    }

    const newAccessToken = jwt.sign(
      { id: record.userId },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    res.json({ accessToken: newAccessToken });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   FORGOT PASSWORD
========================= */
export const forgotPassword = async (req, res) => {
  try {
    const user = await Client.findOne({ email: req.body.email });

    if (!user) {
      return res.json({ message: "Se existir, um email será enviado" });
    }

    const token = crypto.randomBytes(32).toString("hex");

    await Token.create({
      userId: user._id,
      token,
      type: "reset",
      expiresAt: Date.now() + 60 * 60 * 1000
    });

    const resetLink = `${process.env.CLIENT_URL}/reset-password?token=${token}`;

    await sendEmail(
      user.email,
      "Reset de senha",
      `
        <p>Você solicitou a redefinição de senha.</p>
        <p>Clique no link abaixo:</p>
        <a href="${resetLink}">${resetLink}</a>
      `
    );

    res.json({ message: "Email de recuperação enviado" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   RESET PASSWORD
========================= */
export const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;

    const record = await Token.findOne({
      token,
      type: "reset"
    });

    if (!record) {
      return res.status(400).json({ message: "Token inválido ou expirado" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await Client.findByIdAndUpdate(record.userId, {
      password: hashedPassword
    });

    await record.deleteOne();

    res.json({ message: "Senha alterada com sucesso" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
