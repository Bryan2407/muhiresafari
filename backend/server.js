import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// Rotas
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import bannerRoutes from "./routes/bannerRoutes.js";
import packageRoutes from "./routes/packageRoutes.js";
import destinationRoutes from "./routes/destinationRoutes.js";
import acomodationRoutes from "./routes/acomodationRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";
import apiRoutes from "./routes/api.js"; // agrupador opcional
import acomodPackageRoutes from "./routes/acomodPackageRoutes.js";


// Models
import Visit from "./models/Visit.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Configurar __dirname em ESModules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 📂 Servir uploads publicamente
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/uploads", express.static("uploads"));


// 🧭 Rotas principais da API
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/banners", bannerRoutes);

// ⚠️ AJUSTE IMPORTANTE:
// → Trocar "/api/package" por "/api/packages" (no plural)
//   para coincidir com o que o frontend busca (`/api/packages`)
app.use("/api/packages", packageRoutes);

// → Trocar "/api/destination" por "/api/destinations" (no plural)
app.use("/api/destinations", destinationRoutes);
app.use("/api/acomod-package", acomodPackageRoutes);
app.use("/api/acomodations", acomodationRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/gallery", galleryRoutes);

// (Opcional) Rota agrupadora
app.use("/api", apiRoutes);

// 🧾 Middleware para registrar visitas (somente rotas públicas)
app.use(async (req, res, next) => {
  if (!req.originalUrl.startsWith("/api")) {
    try {
      await Visit.create({
        ip: req.ip,
        userAgent: req.headers["user-agent"],
      });
    } catch (err) {
      console.error("Erro ao salvar visita:", err);
    }
  }
  next();
});

// 🔌 Conexão com o MongoDB
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/muhiresafari", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB conectado com sucesso!");
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Erro ao conectar no MongoDB:", err);
    process.exit(1);
  });
