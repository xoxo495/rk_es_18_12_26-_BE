const pool = require("../db");

async function viewRoles() {
  const [row] = await pool.query(
    "SELECT id, role_code, name, create_at, updated_at FROM roles ORDER BY id CASCADE",
  );
  return row;
}

async function createRoles({ role_code, name }) {
  const [row] = await pool.query(
    "INSERT INTO roles (role_code, name) VALUES (?,?)",
    [role_code, name],
  );
  return row.insertId;
}

async function updateRoles(roleId, { role_code, name }) {
  const [row] = await pool.query(
    "UPDATE roles SET role_code=?, name=? WHERE id=? ",
    [role_code, name, roleId],
  );
  return row;
}

async function deleteRoles(roleId) {
  const [row] = await pool.query("DELETE FROM roles WHERE id=?", [roleId]);
  return row;
}

module.exports = { viewRoles, createRoles, updateRoles, deleteRoles };
