// Destination CRUD controller
import Destination from "../models/Destination.js";

/**
 * Create destination
 */
export const createDestination = async (req, res) => {
  try {
    const { name, packageId, description, days, schedule, price } = req.body;

    // Basic validation
    if (!name || !packageId || !description || !days || !schedule || !price) {
      return res.status(400).json({
        message: "Todos os campos são obrigatórios"
      });
    }

    // Store only a relative path; full URL is derived at response time
    const image = req.file
      ? `uploads/destinations/${req.file.filename}`
      : null;

    const newDestination = new Destination({
      name,
      package: packageId,
      description,
      days: Number(days),
      schedule,
      price: Number(price),
      image
    });

    await newDestination.save();

    res.status(201).json({
      message: "Destination criado com sucesso!",
      destination: newDestination
    });
  } catch (error) {
    console.error("Erro ao criar destino:", error);
    res.status(500).json({
      message: "Erro interno do servidor",
      error: error.message
    });
  }
};

/**
 * List all destinations
 */
export const getDestinations = async (req, res) => {
  try {
    const destinations = await Destination.find().populate("package");

    // Optionally return a fully qualified URL for the image
    const formatted = destinations.map(dest => ({
      ...dest._doc,
      image: dest.image
        ? `${req.protocol}://${req.get("host")}/${dest.image}`
        : null
    }));

    res.json(formatted);
  } catch (error) {
    console.error("Erro ao buscar destinos:", error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get destination by ID
 */
export const getDestinationById = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id).populate("package");
    if (!destination) {
      return res.status(404).json({ message: "Destination não encontrado" });
    }

    res.json({
      ...destination._doc,
      image: destination.image
        ? `${req.protocol}://${req.get("host")}/${destination.image}`
        : null
    });
  } catch (error) {
    console.error("Erro ao buscar destino:", error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update destination
 */
export const updateDestination = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) {
      return res.status(404).json({ message: "Destination não encontrado" });
    }

    const { name, packageId, description, days, schedule, price } = req.body;

    if (name) destination.name = name;
    if (packageId) destination.package = packageId;
    if (description) destination.description = description;
    if (days) destination.days = Number(days);
    if (schedule) destination.schedule = schedule;
    if (price) destination.price = Number(price);

    // Update the stored image path when a new file is provided
    if (req.file) {
      destination.image = `uploads/destinations/${req.file.filename}`;
    }

    await destination.save();

    res.json({
      message: "Destination atualizado com sucesso!",
      destination
    });
  } catch (error) {
    console.error("Erro ao atualizar destino:", error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * Delete destination
 */
export const deleteDestination = async (req, res) => {
  try {
    const destination = await Destination.findByIdAndDelete(req.params.id);
    if (!destination) {
      return res.status(404).json({ message: "Destination não encontrado" });
    }

    res.json({ message: "Destination deletado com sucesso!" });
  } catch (error) {
    console.error("Erro ao deletar destino:", error);
    res.status(500).json({ message: error.message });
  }
};
