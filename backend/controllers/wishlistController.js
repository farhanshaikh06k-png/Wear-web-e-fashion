import Wishlist from "../models/Wishlist.js";

// ➕ Add to wishlist
export const addToWishlist = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({ message: "Missing data" });
    }

    // Already exists check
    const exists = await Wishlist.findOne({ userId, productId });

    if (exists) {
      return res.json({ message: "Already in wishlist" });
    }

    const item = await Wishlist.create({ userId, productId });

    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📥 Get wishlist
export const getWishlist = async (req, res) => {
  try {
    const items = await Wishlist.find({ userId: req.params.userId })
      .populate("productId");

    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ❌ Remove item
export const removeFromWishlist = async (req, res) => {
  try {
    await Wishlist.findByIdAndDelete(req.params.id);
    res.json({ message: "Removed from wishlist" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};