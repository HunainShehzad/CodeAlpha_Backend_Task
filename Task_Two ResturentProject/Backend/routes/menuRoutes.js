const express = require("express");
const router = express.Router();
const protect = require("../middlware/errorMiddleware.js")

const {
  getMenu,
  addMenuItem
} = require("../controllers/menuController");

// GET all menu
router.get("/", getMenu);

// ADD item
router.post("/",protect, addMenuItem);

module.exports = router;