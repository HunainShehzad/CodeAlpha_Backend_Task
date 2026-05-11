const express = require("express");
const router = express.Router();
const protect = require("../middlware/errorMiddleware.js")

const {
  getSalesReport
} = require("../controllers/reportController");

// GET sales report
router.get("/sales", protect, getSalesReport);

module.exports = router;