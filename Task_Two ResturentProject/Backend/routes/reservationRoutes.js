const express = require("express");
const router = express.Router();
const protect = require("../middlware/errorMiddleware.js")
const {
  createReservation
} = require("../controllers/reservationController");

// CREATE reservation
router.post("/",protect, createReservation);

module.exports = router;