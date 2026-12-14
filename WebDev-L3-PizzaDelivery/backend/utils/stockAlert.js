const cron = require("node-cron");
const Inventory = require("../models/Inventory");
const sendMail = require("./mailer");

function startStockAlerts() {
  // Runs every minute for testing. Change to "0 * * * *" (every hour) later.
  cron.schedule("* * * * *", async () => {
    try {
      const items = await Inventory.find();
      const low = items.filter((i) => i.quantity < i.threshold);

      if (low.length === 0) return;

      const rows = low
        .map((i) => `<li>${i.name} (${i.category}): ${i.quantity} left</li>`)
        .join("");

      await sendMail(
        process.env.ADMIN_EMAIL,
        "Low stock alert",
        `<h3>These items are below their threshold:</h3><ul>${rows}</ul>`
      );
    } catch (err) {
      console.log("Stock alert error:", err.message);
    }
  });
}

module.exports = startStockAlerts;