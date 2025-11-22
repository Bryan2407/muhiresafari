import Destination from "../models/Destination.js";

// Criar destino
export const createDestination = async (req, res) => {
  try {
    console.log('Received data:', req.body);
    console.log('Received file:', req.file);

    const { name, packageId, description, days, schedule, price } = req.body;
    const image = req.file ? req.file.path : null;

    // Validação básica
    if (!name || !packageId || !description || !days || !schedule || !price) {
      return res.status(400).json({ 
        message: "Todos os campos são obrigatórios",
        received: { name, packageId, description, days, schedule, price }
      });
    }

    const newDestination = new Destination({
      name,
      package: packageId, // Note: no model é 'package', mas recebemos 'packageId' do frontend
      description,
      days: parseInt(days),
      schedule,
      price: parseFloat(price),
      image
    });

    await newDestination.save();
    res.status(201).json({ 
      message: "Destination criado com sucesso!", 
      destination: newDestination 
    });
  } catch (err) {
    console.error('Error creating destination:', err);
    res.status(500).json({ 
      message: "Erro interno do servidor",
      error: err.message 
    });
  }
};

// Listar todos os destinos
export const getDestinations = async (req, res) => {
  try {
    const destinations = await Destination.find().populate('package');
    res.json(destinations);
  } catch (err) {
    console.error('Error fetching destinations:', err);
    res.status(500).json({ message: err.message });
  }
};

// Pegar destino por ID
export const getDestinationById = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id).populate('package');
    if (!destination) return res.status(404).json({ message: "Destination não encontrado" });
    res.json(destination);
  } catch (err) {
    console.error('Error fetching destination:', err);
    res.status(500).json({ message: err.message });
  }
};

// Atualizar destino
export const updateDestination = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) return res.status(404).json({ message: "Destination não encontrado" });

    const { name, packageId, description, days, schedule, price } = req.body;
    if (name) destination.name = name;
    if (packageId) destination.package = packageId;
    if (description) destination.description = description;
    if (days) destination.days = parseInt(days);
    if (schedule) destination.schedule = schedule;
    if (price) destination.price = parseFloat(price);
    
    // CORREÇÃO: usar req.file em vez de req.files
    if (req.file) destination.image = req.file.path;

    await destination.save();
    res.json({ message: "Destination atualizado!", destination });
  } catch (err) {
    console.error('Error updating destination:', err);
    res.status(500).json({ message: err.message });
  }
};

// Deletar destino
export const deleteDestination = async (req, res) => {
  try {
    const destination = await Destination.findByIdAndDelete(req.params.id);
    if (!destination) return res.status(404).json({ message: "Destination não encontrado" });
    res.json({ message: "Destination deletado!" });
  } catch (err) {
    console.error('Error deleting destination:', err);
    res.status(500).json({ message: err.message });
  }
};