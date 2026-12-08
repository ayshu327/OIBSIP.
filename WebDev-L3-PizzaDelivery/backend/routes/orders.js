const express = require("express");
const Order = require("../models/Order");
const Inventory = require("../models/Inventory");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// User places an order (payment is added later)
router.post("/", protect, async (req, res) => {
  try {
    const { base, sauce, cheese, veggies = [] } = req.body;

    if (!base || !sauce || !cheese) {
      return res
        .status(400)
        .json({ message: "Base, sauce and cheese are required" });
    }

    const ids = [base, sauce, cheese, ...veggies];
    const items = await Inventory.find({ _id: { $in: ids } });

    const find = (id) => items.find((i) => i._id.toString() === id);
    const chosen = ids.map(find);

    if (chosen.some((i) => !i)) {
      return res.status(400).json({ message: "Invalid item selected" });
    }

    if (chosen.some((i) => i.quantity < 1)) {
      return res.status(400).json({ message: "An item is out of stock" });
    }

    const totalPrice = chosen.reduce((sum, i) => sum + i.price, 0);

    const order = await Order.create({
      user: req.user.id,
      base,
      sauce,
      cheese,
      veggies,
      totalPrice,
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// User sees their own orders
router.get("/mine", protect, async (req, res) => {
  const orders = await Order.find({ user: req.user.id })
    .populate("base sauce cheese veggies", "name price")
    .sort({ createdAt: -1 });
  res.json(orders);
});

// Admin sees all orders
router.get("/", protect, adminOnly, async (req, res) => {
  const orders = await Order.find()
    .populate("user", "name email")
    .populate("base sauce cheese veggies", "name")
    .sort({ createdAt: -1 });
  res.json(orders);
});

// Admin changes an order's status
router.put("/:id/status", protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["Order Received", "In Kitchen", "Sent to Delivery"];

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: "Could not update status" });
  }
});
module.exports = router;