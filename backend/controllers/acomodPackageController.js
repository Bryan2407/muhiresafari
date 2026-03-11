  // Accommodation package CRUD controller
  import AcomodPackage from "../models/AcomodPackage.js";

  // Create a new accommodation package
  export const createAcomodPackage = async (req, res) => {
    try {
      const { name, description } = req.body;
      const image = req.file?.path || null;

      const newAcomodPackage = new AcomodPackage({ name, description, image });
      await newAcomodPackage.save();

      res.json({ message: "AcomodPackage criado!", package: newAcomodPackage });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  // List all accommodation packages
  export const listAcomodPackages = async (req, res) => {
    try {
      const acomodPackages = await AcomodPackage.find();
      res.json(acomodPackages);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  // Get accommodation package by ID
  export const getAcomodPackageById = async (req, res) => {
    try {
      const acomodPackage = await AcomodPackage.findById(req.params.id);
      if (!acomodPackage) return res.status(404).json({ message: "AcomodPackage não encontrado" });
      res.json(acomodPackage);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  // Update accommodation package
  export const updateAcomodPackage = async (req, res) => {
    try {
      const acomodPackage = await AcomodPackage.findById(req.params.id);
      if (!acomodPackage) return res.status(404).json({ message: "AcomodPackage não encontrado" });

      acomodPackage.name = req.body.name || acomodPackage.name;
      acomodPackage.description = req.body.description || acomodPackage.description;
      if (req.file) acomodPackage.image = req.file.path;

      await acomodPackage.save();
      res.json({ message: "AcomodPackage atualizado!", package: acomodPackage });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  // Delete accommodation package
  export const deleteAcomodPackage = async (req, res) => {
    try {
      const acomodPackage = await AcomodPackage.findByIdAndDelete(req.params.id);
      if (!acomodPackage) return res.status(404).json({ message: "AcomodPackage não encontrado" });
      res.json({ message: "AcomodPackage deletado!" });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
