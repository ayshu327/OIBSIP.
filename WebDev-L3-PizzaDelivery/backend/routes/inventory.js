const express = require("express");
const Inventory = require("../models/Inventory");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();


// Anyone logged in can see the items (needed for the pizza builder)
router.get("/", protect, async (req, res) => {
  const items = await Inventory.find();
  res.json(items);
});

// Admin adds a new item
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const item = await Inventory.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: "Could not add item" });
  }
});

// Admin updates stock for one item
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const item = await Inventory.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: "Could not update item" });
  }
});

module.exports = router;