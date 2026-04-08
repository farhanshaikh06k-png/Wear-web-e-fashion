import mongoose from "mongoose";

const adminOrderSchema = new mongoose.Schema({
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Order",
  },
  status: String,
  notes: String,
}, { timestamps: true });

export default mongoose.model("AdminOrder", adminOrderSchema);