// Dashboard stats routes
import express from "express";
import Client from "../models/client.js";
import User from "../models/User.js";
import Reservation from "../models/Reservation.js"; // Includes reservations
import Visit from "../models/Visit.js";
import { authAdmin } from "../middleware/auth.js"; // Admin-only access

const router = express.Router();

/**
 * @route   GET /dashboard/stats
 * @desc    Returns global stats
 * @access  Admin
 */
router.get("/stats", authAdmin, async (req, res) => {
  try {
    const clientsCount = await Client.countDocuments();
    const adminsCount = await User.countDocuments({ role: "admin" });
    const reservationsCount = await Reservation.countDocuments();

    // Visits grouped by month (last 6 months)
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
 * @desc    Lists all users (admins + clients)
 * @access  Admin
 */
router.get("/users", authAdmin, async (req, res) => {
  try {
    // If clients are stored separately from admin users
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
