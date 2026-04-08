import mongoose from "mongoose";
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/product.js';

export const placeOrder = async (req, res) => {
    try {
        const { userId, address } = req.body;
        console.log("Placing order for userId:", userId);
        console.log("Address:", address);

        //Get Cart
        const cart = await Cart.findOne({ userId }).populate('items.productId');
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: "Cart is empty" });
        }

        // Filter out items with invalid productId
        cart.items = cart.items.filter(item => item.productId);

        if (cart.items.length === 0) {
            return res.status(400).json({ message: "Cart contains invalid items. Please update your cart." });
        }

        //Prepare Order Items
        const orderItems = [];
        for (let item of cart.items) {
            if (!item.productId || !item.productId.price || typeof item.productId.price !== 'number') {
                return res.status(400).json({ message: `Invalid product data for ${item.productId?.name || 'unknown product'}` });
            }
            orderItems.push({
                productId: item.productId._id,
                quantity: item.quantity,
                price: item.productId.price,
            });
        }

        //Calculate Total Amount
        const totalAmount = orderItems.reduce((total, item) => total + (item.price * item.quantity), 0);

        //Check stock availability
        for (let item of cart.items) {
            if (!item.productId || typeof item.productId.stock !== 'number' || item.productId.stock < item.quantity) {
                return res.status(400).json({ message: `Insufficient or invalid stock for ${item.productId?.name || 'unknown product'}` });
            }
        }

        //Deduct stock from Products
        for (let item of cart.items){
            await Product.findByIdAndUpdate(item.productId._id, { $inc: { stock: -item.quantity } });
        }

        //Create Order
        const order = await Order.create({
            userId,
            items: orderItems,
            address,
            totalAmount,
            paymentMethod: "COD",
        });

        //Clear Cart
        await Cart.findOneAndUpdate({ userId }, { items: [] });

        res.status(201).json({ message: "Order placed successfully", orderId: order._id });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
};

export const getOrdersByUser = async (req, res) => {
    try {
        const { userId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({ message: "Invalid user ID" });
        }
        const orders = await Order.find({ userId }).populate('items.productId').sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: "Error fetching orders" });
    }
};

export const getMyOrders = async (req, res) => {
    try {
        const userId = req.user?.id;
        if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({ message: "Invalid or missing user ID" });
        }
        const orders = await Order.find({ userId }).populate('items.productId').sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: "Error fetching orders" });
    }
};

export const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;
        const order = await Order.findById(id).populate('items.productId');
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        res.json(order);
    } catch (error) {
        res.status(500).json({ message: "Error fetching order" });
    }
}