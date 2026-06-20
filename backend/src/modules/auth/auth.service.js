const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../../config/db');

const ALLOWED_SELF_REGISTER_ROLES = ['volunteer', 'donor'];

exports.register = async ({ email, password, first_name, last_name, role_id }) => {

  if (!role_id || isNaN(role_id)) {
    throw { status: 400, message: 'Valid role_id is required' };
  }

  const [roleRows] = await pool.query(
    `SELECT id, name FROM roles WHERE id = ?`,
    [role_id]
  );

  if (roleRows.length === 0) {
    throw { status: 400, message: 'Invalid role_id' };
  }

  const roleName = roleRows[0].name;
  if (!ALLOWED_SELF_REGISTER_ROLES.includes(roleName)) {
    throw { status: 403, message: 'You cannot register with this role. Please choose Volunteer or Donor.' };
  }

  const [existing] = await pool.query(
    `SELECT id FROM users WHERE email = ?`,
    [email]
  );
  if (existing.length) {
    throw { status: 409, message: 'Email already registered' };
  }

  const hashed = await bcrypt.hash(password, 12);
  const [result] = await pool.query(
    `INSERT INTO users (email, password_hash, first_name, last_name, role_id)
     VALUES (?, ?, ?, ?, ?)`,
    [email, hashed, first_name, last_name, role_id]
  );

  return {
    id: result.insertId,
    email,
    first_name,
    last_name,
    role_id,
    role: roleName
  };
};

exports.login = async (email, password) => {
  const [rows] = await pool.query(
    `SELECT u.id, u.email, u.password_hash, u.first_name, u.last_name,
            r.name as role
     FROM users u
     JOIN roles r ON u.role_id = r.id
     WHERE u.email = ? AND u.is_active = TRUE`,
    [email]
  );

  if (!rows.length) {
    throw { status: 401, message: 'Invalid credentials' };
  }

  const user = rows[0];
  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) {
    throw { status: 401, message: 'Invalid credentials' };
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      first_name: user.first_name,
      last_name: user.last_name,
      role: user.role
    }
  };
};