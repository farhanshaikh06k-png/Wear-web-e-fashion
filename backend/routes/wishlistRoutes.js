import express from "express";
import Wishlist from "../models/Wishlist.js";

const router = express.Router();

// ➕ Add to wishlist
router.post("/add", async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const exists = await Wishlist.findOne({ userId, productId });
    if (exists) {
      return res.json({ message: "Already in wishlist" });
    }

    const item = await Wishlist.create({ userId, productId });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📥 Get wishlist
router.get("/:userId", async (req, res) => {
  try {
    const items = await Wishlist.find({ userId: req.params.userId })
      .populate("productId");

    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ❌ Remove from wishlist
router.delete("/:id", async (req, res) => {
  try {
    await Wishlist.findByIdAndDelete(req.params.id);
    res.json({ message: "Removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;