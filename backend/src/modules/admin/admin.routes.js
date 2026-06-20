const express = require('express');
const router = express.Router();
const pool = require('../../config/db');
const bcrypt = require('bcryptjs');
const { authenticate, authorize } = require('../../config/middleware/auth');

router.use(authenticate, authorize('admin'));

router.get('/users', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT u.id, u.first_name, u.last_name, u.email, r.name AS role, u.is_active
       FROM users u
       JOIN roles r ON u.role_id = r.id
       ORDER BY u.id`
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

router.post('/users', async (req, res) => {
  try {
    const { first_name, last_name, email, password, role_id } = req.body;
    if (!first_name || !last_name || !email || !password || !role_id) {
      return res.status(400).json({ error: 'All fields required' });
    }

    const [existing] = await pool.query(`SELECT id FROM users WHERE email = ?`, [email]);
    if (existing.length) {
      return res.status(409).json({ error: 'Email already exists' });
    }

    const hashed = await bcrypt.hash(password, 12);
    await pool.query(
      `INSERT INTO users (first_name, last_name, email, password_hash, role_id, is_active)
       VALUES (?, ?, ?, ?, ?, TRUE)`,
      [first_name, last_name, email, hashed, role_id]
    );
    res.status(201).json({ message: 'User created' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

router.put('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.id == id) {
      return res.status(400).json({ error: 'Cannot modify your own account' });
    }

    const { first_name, last_name, email, role_id, is_active } = req.body;
    await pool.query(
      `UPDATE users SET first_name = ?, last_name = ?, email = ?, role_id = ?, is_active = ? WHERE id = ?`,
      [first_name, last_name, email, role_id, is_active, id]
    );
    res.json({ message: 'User updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

router.delete('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.id == id) {
      return res.status(400).json({ error: 'Cannot delete yourself' });
    }
    await pool.query(`DELETE FROM users WHERE id = ?`, [id]);
    res.json({ message: 'User deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;