const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true
  },
  table: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Table"
  },
  reservationTime: {
    type: Date,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Reservation", reservationSchema);