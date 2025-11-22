import Package from "../models/Package.js";

// Criar pacote
export const createPackage = async (req, res) => {
  try {
    const { name, description } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!name || !description || !image)
      return res.status(400).json({ message: "Missing required fields" });

    const newPackage = new Package({ name, description, image });
    await newPackage.save();
    res.status(201).json(newPackage);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obter todos
export const getPackages = async (req, res) => {
  try {
    const packages = await Package.find().sort({ createdAt: -1 });
    res.json(packages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obter por ID
export const getPackageById = async (req, res) => {
  try {
    const item = await Package.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Package not found" });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Atualizar
export const updatePackage = async (req, res) => {
  try {
    const { name, description } = req.body;
    const update = { name, description };
    if (req.file) update.image = req.file.filename;

    const updated = await Package.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!updated) return res.status(404).json({ message: "Package not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Deletar
export const deletePackage = async (req, res) => {
  try {
    const deleted = await Package.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Package not found" });
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
