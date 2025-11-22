// controllers/galleryController.js
import Gallery from "../models/Gallery.js";

// 🟢 Criar nova galeria (várias imagens)
export const createGallery = async (req, res) => {
  try {
    const { title, description } = req.body;
    const images = req.files ? req.files.map((file) => file.filename) : [];

    const newGallery = new Gallery({
      title,
      description,
      images,
    });

    await newGallery.save();
    res.status(201).json(newGallery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🟢 Listar todas as galerias
export const getAllGallery = async (req, res) => {
  try {
    const galleries = await Gallery.find();
    res.status(200).json(galleries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🟢 Buscar uma galeria específica
export const getGalleryById = async (req, res) => {
  try {
    const gallery = await Gallery.findById(req.params.id);
    if (!gallery) {
      return res.status(404).json({ message: "Galeria não encontrada" });
    }
    res.status(200).json(gallery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🟢 Atualizar uma galeria
export const updateGallery = async (req, res) => {
  try {
    const { title, description } = req.body;
    const newImages = req.files ? req.files.map((file) => file.filename) : [];

    const updatedGallery = await Gallery.findByIdAndUpdate(
      req.params.id,
      { title, description, $push: { images: { $each: newImages } } },
      { new: true }
    );

    if (!updatedGallery) {
      return res.status(404).json({ message: "Galeria não encontrada" });
    }

    res.status(200).json(updatedGallery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🟢 Deletar uma galeria
export const deleteGallery = async (req, res) => {
  try {
    const gallery = await Gallery.findByIdAndDelete(req.params.id);
    if (!gallery) {
      return res.status(404).json({ message: "Galeria não encontrada" });
    }
    res.status(200).json({ message: "Galeria removida com sucesso" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
