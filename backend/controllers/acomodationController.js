// Accommodation CRUD controller
import Acomodation from "../models/Acomodation.js";

export const createAcomodation = async (req, res) => {
  try {
    const { name, package: packageId, description, price } = req.body;

    if (![name, packageId, description, price].every(Boolean)) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const images = req.files?.map((f) => f.filename) || [];

    const newItem = new Acomodation({
      name,
      package: packageId,
      description,
      price,
      images,
    });

    await newItem.save();

    res.status(201).json({
      success: true,
      message: "Acomodation created successfully",
      data: newItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAcomodations = async (req, res) => {
  try {
    const list = await Acomodation.find()
      .populate("package")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: list.length,
      data: list,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAcomodationById = async (req, res) => {
  try {
    const item = await Acomodation.findById(req.params.id).populate("package");
    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Acomodation not found",
      });
    }

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateAcomodation = async (req, res) => {
  try {
    const update = { ...req.body };
    if (req.files?.length > 0)
      update.images = req.files.map((f) => f.filename);

    const updated = await Acomodation.findByIdAndUpdate(
      req.params.id,
      update,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Acomodation not found",
      });
    }

    res.json({
      success: true,
      message: "Acomodation updated successfully",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteAcomodation = async (req, res) => {
  try {
    const deleted = await Acomodation.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Acomodation not found",
      });
    }

    res.json({
      success: true,
      message: "Acomodation deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
