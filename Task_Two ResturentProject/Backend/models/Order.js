const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  items: [
    {
      menuItem: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Menu"
      },
      quantity: {
        type: Number,
        required: true
      }
    }
  ],
  totalPrice: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ["pending", "preparing", "served"],
    default: "pending"
  },
  table: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Table"
  }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);