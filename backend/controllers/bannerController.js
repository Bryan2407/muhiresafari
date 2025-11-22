import Banner from "../models/Banner.js";

// ✅ Criar banner
export const createBanner = async (req, res) => {
  try {
    const { text, slogan, link } = req.body;
    const image = req.files?.image?.[0]?.path || null;
    const video = req.files?.video?.[0]?.path || null;

    const newBanner = new Banner({ text, slogan, link, image, video });
    await newBanner.save();
    res.json({ message: "Banner criado com sucesso!", banner: newBanner });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Listar todos banners
export const getBanners = async (req, res) => {
  try {
    const banners = await Banner.find();
    res.json(banners);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Pegar banner por ID
export const getBannerById = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner) return res.status(404).json({ message: "Banner não encontrado" });
    res.json(banner);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Atualizar banner
export const updateBanner = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner) return res.status(404).json({ message: "Banner não encontrado" });

    const { text, slogan, link } = req.body;
    if (text) banner.text = text;
    if (slogan) banner.slogan = slogan;
    if (link) banner.link = link;

    if (req.files?.image?.[0]) banner.image = req.files.image[0].path;
    if (req.files?.video?.[0]) banner.video = req.files.video[0].path;

    await banner.save();
    res.json({ message: "Banner atualizado!", banner });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Deletar banner
export const deleteBanner = async (req, res) => {
  try {
    const banner = await Banner.findByIdAndDelete(req.params.id);
    if (!banner) return res.status(404).json({ message: "Banner não encontrado" });
    res.json({ message: "Banner deletado!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
