const express = require("express");
const router = express.Router();
const protect = require("../middlware/errorMiddleware.js")

const {
  getTables,
  addTable
} = require("../controllers/tableController");

// GET all tables
router.get("/", getTables);

// ADD table
router.post("/",protect, addTable);

module.exports = router;