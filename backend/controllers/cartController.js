import Cart from "../models/Cart.js";
import mongoose from "mongoose";

// GET CART
export const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ message: "userId required" });
    }

    const cart = await Cart.findOne({ userId }).populate("items.productId");

    res.json(cart || { items: [] });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD TO CART (FIXED)
export const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity = 1 } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({ message: "Missing fields" });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({
        userId,
        items: [{ productId, quantity }],
      });
    } else {
      const itemIndex = cart.items.findIndex(
        (i) => String(i.productId) === String(productId)
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({
          productId: new mongoose.Types.ObjectId(productId),
          quantity,
        });
      }
    }

    await cart.save();

    const updatedCart = await Cart.findOne({ userId }).populate(
      "items.productId"
    );

    res.json(updatedCart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// REMOVE ITEM (FIXED)
export const removeItem = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter(
      (i) => String(i.productId) !== String(productId)
    );

    await cart.save();

    const updatedCart = await Cart.findOne({ userId }).populate(
      "items.productId"
    );

    res.json(updatedCart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE QTY (FIXED)
export const updateQuantity = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.find(
      (i) => String(i.productId) === String(productId)
    );

    if (!item) return res.status(404).json({ message: "Item not found" });

    item.quantity = quantity;

    await cart.save();

    const updatedCart = await Cart.findOne({ userId }).populate(
      "items.productId"
    );

    res.json(updatedCart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};