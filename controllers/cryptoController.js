const Crypto = require("../models/Crypto");

// GET ALL CRYPTO
exports.getAllCrypto = async (req, res) => {
  try {
    const data = await Crypto.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.getGainers = async (req, res) => {
  try {
    const data = await Crypto.find().sort({ change24h: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.getNewListings = async (req, res) => {
  try {
    const data = await Crypto.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.createCrypto = async (req, res) => {
  try {
    const crypto = await Crypto.create(req.body);
    res.status(201).json({
      message: "Crypto added successfully",
      crypto
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};