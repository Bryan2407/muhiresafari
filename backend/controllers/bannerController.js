import Banner from "../models/Banner.js";

// Create a banner
export const createBanner = async (req, res) => {
  try {
    const { text, slogan, link } = req.body;

    const image = req.files?.image?.[0]
      ? `/uploads/banners/${req.files.image[0].filename}`
      : null;

    const video = req.files?.video?.[0]
      ? `/uploads/banners/${req.files.video[0].filename}`
      : null;

    const newBanner = new Banner({
      text,
      slogan,
      link,
      image,
      video,
    });

    await newBanner.save();

    res.status(201).json({
      message: "Banner criado com sucesso!",
      banner: newBanner,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// List all banners
export const getBanners = async (req, res) => {
  try {
    const banners = await Banner.find().sort({ createdAt: -1 });
    res.json(banners);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get banner by ID
export const getBannerById = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner)
      return res.status(404).json({ message: "Banner não encontrado" });

    res.json(banner);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update a banner
export const updateBanner = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner)
      return res.status(404).json({ message: "Banner não encontrado" });

    const { text, slogan, link } = req.body;

    if (text !== undefined) banner.text = text;
    if (slogan !== undefined) banner.slogan = slogan;
    if (link !== undefined) banner.link = link;

    if (req.files?.image?.[0]) {
      banner.image = `/uploads/banners/${req.files.image[0].filename}`;
    }

    if (req.files?.video?.[0]) {
      banner.video = `/uploads/banners/${req.files.video[0].filename}`;
    }

    await banner.save();

    res.json({
      message: "Banner atualizado com sucesso!",
      banner,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete a banner
export const deleteBanner = async (req, res) => {
  try {
    const banner = await Banner.findByIdAndDelete(req.params.id);
    if (!banner)
      return res.status(404).json({ message: "Banner não encontrado" });

    res.json({ message: "Banner deletado com sucesso!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
