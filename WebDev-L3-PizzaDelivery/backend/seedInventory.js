require("dotenv").config();
const mongoose = require("mongoose");
const Inventory = require("./models/Inventory");

const items = [
  { name: "Thin Crust", category: "base", quantity: 50, price: 150 },
  { name: "Thick Crust", category: "base", quantity: 50, price: 170 },
  { name: "Cheese Burst", category: "base", quantity: 50, price: 200 },
  { name: "Whole Wheat", category: "base", quantity: 50, price: 180 },
  { name: "Gluten Free", category: "base", quantity: 50, price: 220 },

  { name: "Tomato", category: "sauce", quantity: 50, price: 20 },
  { name: "Pesto", category: "sauce", quantity: 50, price: 30 },
  { name: "White Garlic", category: "sauce", quantity: 50, price: 30 },
  { name: "BBQ", category: "sauce", quantity: 50, price: 30 },
  { name: "Spicy Arrabbiata", category: "sauce", quantity: 50, price: 25 },

  { name: "Mozzarella", category: "cheese", quantity: 50, price: 40 },
  { name: "Cheddar", category: "cheese", quantity: 50, price: 40 },
  { name: "Parmesan", category: "cheese", quantity: 50, price: 50 },

  { name: "Onion", category: "veggie", quantity: 50, price: 15 },
  { name: "Capsicum", category: "veggie", quantity: 50, price: 15 },
  { name: "Mushroom", category: "veggie", quantity: 50, price: 20 },
  { name: "Olives", category: "veggie", quantity: 50, price: 20 },
  { name: "Sweet Corn", category: "veggie", quantity: 50, price: 15 },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Inventory.deleteMany({});
  await Inventory.insertMany(items);
  console.log("Inventory added: " + items.length + " items");
  process.exit();
}

seed();
