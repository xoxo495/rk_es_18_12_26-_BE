const pool = require("../db");

async function findUserByEmail(email) {
  const [rows] = await pool.query(
    "SELECT id, username, email, password_hash FROM users WHERE email = ? ORDER BY id DESC LIMIT 1",
    [email],
  );
  return rows[0] || null;
}

async function createUser({ name, email, passwordHash }) {
  const [result] = await pool.query(
    "INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)",
    [name, email, passwordHash],
  );
  return result.insertId;
}

async function updateUser(userId, { name, email, passwordHash }) {
  const [result] = await pool.query(
    "UPDATE users SET username = ?, email = ?, password_hash = ? WHERE id = ?",
    [name, email, passwordHash, userId],
  );
  return result;
}

async function deleteUsers(userId) {
  const [result] = await pool.query("DELETE FROM users WHERE id = ?", [userId]);
  return result;
}

module.exports = { findUserByEmail, createUser, updateUser, deleteUsers };
