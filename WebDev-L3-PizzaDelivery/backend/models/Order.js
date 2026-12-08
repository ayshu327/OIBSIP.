const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    base: { type: mongoose.Schema.Types.ObjectId, ref: "Inventory", required: true },
    sauce: { type: mongoose.Schema.Types.ObjectId, ref: "Inventory", required: true },
    cheese: { type: mongoose.Schema.Types.ObjectId, ref: "Inventory", required: true },
    veggies: [{ type: mongoose.Schema.Types.ObjectId, ref: "Inventory" }],
    totalPrice: { type: Number, required: true },
    status: {
      type: String,
      enum: ["Order Received", "In Kitchen", "Sent to Delivery"],
      default: "Order Received",
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid"],
      default: "pending",
    },
    razorpayOrderId: { type: String },
    razorpayPaymentId: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);