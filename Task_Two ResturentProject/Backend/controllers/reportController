const Order = require("../models/Order");

// Daily sales
exports.getSalesReport = async (req, res) => {
  try {
    const orders = await Order.find();

    const totalSales = orders.reduce((sum, o) => sum + o.totalPrice, 0);

    res.json({ totalSales });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};