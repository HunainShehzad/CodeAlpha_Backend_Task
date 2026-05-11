const express = require("express");
const router = express.Router();
const protect = require("../middlware/errorMiddleware.js")
const {
  createOrder
} = require("../controllers/orderController");

// CREATE order
router.post("/", protect,createOrder);

module.exports = router;