import express from "express";
import {
  getAllOrdersAdmin,
  getOrderByIdAdmin,
  updateOrderStatusAdmin,
  deleteOrderAdmin,
} from "../controllers/adminorderController.js";

const router = express.Router();

router.get("/", getAllOrdersAdmin);
router.get("/:id", getOrderByIdAdmin);
router.put("/:id", updateOrderStatusAdmin);
router.delete("/:id", deleteOrderAdmin);

export default router;