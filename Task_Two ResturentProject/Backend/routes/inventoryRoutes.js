const express = require("express");
const router = express.Router();

const {
  getInventory,
  updateInventory
} = require("../controllers/inventoryController");

// GET inventory
router.get("/", getInventory);

// UPDATE inventory
router.put("/:id", updateInventory);

module.exports = router;