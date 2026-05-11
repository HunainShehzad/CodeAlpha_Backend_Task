// Calculate total price
exports.calculateTotal = (items, menuItems) => {
  let total = 0;

  for (let item of items) {
    const menu = menuItems.find(m => m._id.toString() === item.menuItem);
    if (menu) {
      total += menu.price * item.quantity;
    }
  }

  return total;
};

// Check low stock
exports.checkLowStock = (inventory) => {
  return inventory.quantity < inventory.threshold;
};