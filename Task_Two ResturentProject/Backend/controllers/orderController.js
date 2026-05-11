const Order = require("../models/Order");
const Menu = require("../models/Menu");
const Table = require("../models/Table");
const Inventory = require("../models/Inventory");

// CREATE Order
exports.createOrder = async (req, res) => {
  try {
    const { items, tableId } = req.body;

    let total = 0;

    // Calculate total price
    for (let item of items) {
      const menuItem = await Menu.findById(item.menuItem);

      if (!menuItem) {
        return res.status(404).json({ msg: "Item not found" });
      }

      total += menuItem.price * item.quantity;

      // 🔥 Inventory auto-update (simple logic)
      const inventoryItem = await Inventory.findOne({ itemName: menuItem.name });
      if (inventoryItem) {
        inventoryItem.quantity -= item.quantity;
        await inventoryItem.save();
      }
    }

    // Check table
    const table = await Table.findById(tableId);
    if (!table || !table.isAvailable) {
      return res.status(400).json({ msg: "Table not available" });
    }

    // Create order
    const order = new Order({
      items,
      totalPrice: total,
      table: tableId
    });

    await order.save();

    res.status(201).json(order);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};