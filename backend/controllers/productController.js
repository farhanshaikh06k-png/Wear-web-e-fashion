import Product from "../models/product.js";
import Cart from "../models/Cart.js";

// Create product
export const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);

    res.json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Get products
export const getProducts = async (req, res) => {
  try {
    const { search, category } = req.query;

    let filter = {};

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    if (category) {
      filter.category = category;
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      message: "Product updated successfully",
      updated,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// 🔥 FINAL FIXED DELETE (IMPORTANT)
export const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;

    // 1. delete product
    await Product.findByIdAndDelete(productId);

    // 2. remove from all carts (REAL FIX)
    await Cart.updateMany(
      {},
      {
        $pull: {
          items: { productId: productId },
        },
      }
    );

    res.json({
      success: true,
      message: "Product deleted and removed from all carts",
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};