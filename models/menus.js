const pool = require("../db");

async function viewMenu() {
  const row = await pool.query(
    "SELECT menu_name, url, order_name, actions, icons FROM menus ORDER BY id CASCADE",
  );
  return row;
}

async function createMenu({ menu_name, url, order_name, actions, icons }) {
  const row = await pool.query(
    "INSERT INTO menus(menu_name, url, order_name, actions, icons) VALUES (?, ?, ?, ?, ?)",
    [menu_name, url, order_name, actions, icons],
  );
  return row.insertId;
}

async function updateMenu(
  menuId,
  { menu_name, url, order_name, actions, icons },
) {
  const row = await pool.query(
    "UPDATE menus SET menu_name=?, url=?, order_name=?, actions=?, icons=? WHERE id=?",
    [menu_name, url, order_name, actions, icons, menuId],
  );
  return row;
}

async function deleteMenu(menuId) {
  const row = await pool.query("DELETE FROM menus WHERE id=?", [menuId]);
  return row;
}

module.exports = { viewMenu, createMenu, updateMenu, deleteMenu };
