const Reservation = require("../models/Reservation");
const Table = require("../models/Table");

// CREATE reservation
exports.createReservation = async (req, res) => {
  try {
    const { customerName, tableId, reservationTime } = req.body;

    const table = await Table.findById(tableId);

    if (!table || !table.isAvailable) {
      return res.status(400).json({ msg: "Table not available" });
    }

    // Mark table unavailable
    table.isAvailable = false;
    await table.save();

    const reservation = new Reservation({
      customerName,
      table: tableId,
      reservationTime
    });

    await reservation.save();

    res.status(201).json(reservation);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};