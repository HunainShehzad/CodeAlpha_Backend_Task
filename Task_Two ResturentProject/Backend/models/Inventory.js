const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema({
  itemName: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  threshold: {
    type: Number,
    default: 5
  }
}, { timestamps: true });

module.exports = mongoose.model("Inventory", inventorySchema);