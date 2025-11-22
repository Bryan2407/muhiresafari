// routes/userRoutes.js
import express from "express";
import multer from "multer";
import Client from "../models/client.js"; // modelo de usuários

const router = express.Router();

// Configuração do upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});
const upload = multer({ storage });

// GET /api/users -> listar todos
router.get("/", async (req, res) => {
  try {
    const users = await Client.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Erro ao buscar usuários" });
  }
});

// PUT /api/users/:id -> editar
router.put("/:id", upload.single("profileImage"), async (req, res) => {
  try {
    const { fullName, email, phone, role } = req.body;
    const update = { fullName, email, phone, role };

    if (req.file) {
      update.profileImage = "uploads/" + req.file.filename;
    }

    const updated = await Client.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!updated) return res.status(404).json({ message: "Usuário não encontrado" });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erro ao atualizar usuário" });
  }
});



// DELETE /api/users/:id -> excluir
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Client.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Usuário não encontrado" });

    res.json({ message: "Usuário excluído com sucesso" });
  } catch (err) {
    res.status(500).json({ message: "Erro ao excluir usuário" });
  }
});

export default router;
