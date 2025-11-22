// 📌 routes/dashboardRoutes.js
import express from "express";
import Client from "../models/client.js";
import User from "../models/User.js";
import Visit from "../models/Visit.js";
import Reservation from "../models/Reservation.js"; // ✅ adiciona reservas
import { authAdmin } from "../middleware/auth.js"; // ✅ middleware para admins

const router = express.Router();

/**
 * @route   GET /dashboard/stats
 * @desc    Retorna estatísticas gerais
 * @access  Admin
 */
router.get("/stats", authAdmin, async (req, res) => {
  try {
    const clientsCount = await Client.countDocuments();
    const adminsCount = await User.countDocuments({ role: "admin" });
    const reservationsCount = await Reservation.countDocuments();

    // 🔹 Contagem de visitas por mês (últimos 6 meses)
    const visits = await Visit.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    res.json({
      clients: clientsCount,
      admins: adminsCount,
      reservations: reservationsCount,
      visits
    });

  } catch (err) {
    console.error("Erro em /stats:", err);
    res.status(500).json({ error: "Erro ao buscar estatísticas" });
  }
});

/**
 * @route   GET /dashboard/users
 * @desc    Lista todos os usuários (admins + clientes)
 * @access  Admin
 */
router.get("/users", authAdmin, async (req, res) => {
  try {
    // se você guarda clientes separados de usuários
    const clients = await Client.find().select("-password");
    const admins = await User.find().select("-password");

    const users = [
      ...clients.map(u => ({ ...u.toObject(), role: "client" })),
      ...admins.map(u => ({ ...u.toObject(), role: "admin" }))
    ];

    res.json(users);
  } catch (err) {
    console.error("Erro em /users:", err);
    res.status(500).json({ message: "Erro ao buscar usuários" });
  }
});

export default router;
