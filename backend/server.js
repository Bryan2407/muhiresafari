
// Entry point for the API server
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import { fileURLToPath } from "url";

// Route modules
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
import apiRoutes from "./routes/api.js";
import acomodPackageRoutes from "./routes/acomodPackageRoutes.js";
import emailCampaignRoutes from "./routes/emailCampaignRoutes.js";
import promotionRoutes from "./routes/promotionRoutes.js";
import flutterwave from "./config/flutterwave.js";
import visitRoutes from "./routes/visitRoutes.js";


// Load environment variables

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Required for rate-limit and req.ip to work correctly behind a proxy
app.set("trust proxy", 1);

// ESModule __dirname shim
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/////////////////////////
// Security             //
/////////////////////////
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"), {
    setHeaders: (res) => {
      res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    },
  })
);

app.use(helmet());

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    message: "Too many requests. Please try again later.",
  })
);

// Allow a comma-separated list in CLIENT_URL (e.g. "https://a.com,https://b.com")
const allowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length ? allowedOrigins : true,
    credentials: true,
  })
);

/////////////////////////
// Body parsers         //
////////////////////////

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));
/////////////////////////
// Request logging      //
/////////////////////////

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
} else {
  app.use(morgan("combined"));
}

/////////////////////////
// Static uploads        //
/////////////////////////

/////////////////////////
// API routes            //
/////////////////////////

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/banners", bannerRoutes);
app.use("/api/packages", packageRoutes);
app.use("/api/destinations", destinationRoutes);
app.use("/api/acomod-package", acomodPackageRoutes);
app.use("/api/acomodations", acomodationRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api", apiRoutes);
app.use("/api/admin/email-campaign", emailCampaignRoutes);
app.use("/api/promotions", promotionRoutes);
app.use("/api/visits", visitRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/////////////////////////
// Not found             //
/////////////////////////

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

/////////////////////////
// Error handler          //
/////////////////////////

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || "Internal server error",
  });
});

/////////////////////////
// DB + server bootstrap  //
/////////////////////////

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected successfully!");
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Error connecting to MongoDB:", err);
    process.exit(1);
  });
