import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { placeOrder, getMyOrders, getOrdersByUser, getOrderById } from "../controllers/orderController.js";

const router = express.Router();

router.post("/place", placeOrder);
router.get("/my", verifyToken, getMyOrders);

// ⚠️ important order
router.get("/details/:id", getOrderById);
router.get("/:userId", getOrdersByUser);

export default router;