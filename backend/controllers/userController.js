import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/client.js";

// 📌 Cadastro de cliente
export const registerUser = async (req, res) => {
  try {
    const { fullName, email, password, confirmPassword, phone } = req.body;

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "As senhas não coincidem" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email já cadastrado" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      fullName,
      email,
      password: hashedPassword,
      phone,
      role: "user",
      profileImage: req.file ? req.file.filename : "default.png"
    });

    await newUser.save();

    res.status(201).json({ message: "Cadastro concluído com sucesso!" });
  } catch (error) {
    res.status(500).json({ message: "Erro ao cadastrar usuário", error });
  }
};

// 📌 Login de cliente
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, role: "user" });
    if (!user) return res.status(404).json({ message: "Usuário não encontrado" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Credenciais inválidas" });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: "7d"
    });

    res.json({ message: "Login realizado com sucesso!", token, user });
  } catch (error) {
    res.status(500).json({ message: "Erro ao fazer login", error });
  }
};
