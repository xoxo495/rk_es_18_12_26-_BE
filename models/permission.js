const pool = require("../db");

async function viewPermission() {
  const row = await pool.query(
    "SELECT role_id, view_permission, create_permission, edit_permission, delete_permission, menu_id, create_at, update_at FROM role_permissions ORDER BY id CASCADE",
  );
  return row;
}

async function createPermission(
  roleId,
  menuId,
  { view_permission, create_permission, edit_permission, delete_permission },
) {
  const row = await pool.query(
    "INSERT INTO role_permissions(role_id, create_permission, edit_permission, delete_permission, menu_id, view_permission) VALUES (?, ?, ?, ?, ?, ?)",
    [
      roleId,
      create_permission,
      edit_permission,
      delete_permission,
      menuId,
      view_permission,
    ],
  );
  return row.insertId;
}

async function updatePermission(
  permissionId,
  roleId,
  menuId,
  { view_permission, create_permission, edit_permission, delete_permission },
) {
  const row = await pool.query(
    "UPDATE role_permissions SET role_id=?, create_permission=?, edit_permission=?, delete_permission=?, menu_id=?, view_permission=? WHERE id=?",
    [
      roleId,
      create_permission,
      edit_permission,
      delete_permission,
      menuId,
      view_permission,
      permissionId,
    ],
  );
  return row;
}

async function deletePermission(permissionId) {
  const row = await pool.query("DELETE FROM role_permission WHERE id=?", [
    permissionId,
  ]);
  return row;
}

module.exports = {
  viewPermission,
  createPermission,
  updatePermission,
  deletePermission,
};
