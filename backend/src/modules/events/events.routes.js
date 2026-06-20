// modules/events/events.routes.js
const express = require('express');
const router = express.Router();
const pool = require('../../config/db');
const { authenticate, authorize } = require('../../config/middleware/auth');

// All routes require login
router.use(authenticate);

// Simple logger to help debug route matching
router.use((req, res, next) => {
  console.log('[events.routes] ', req.method, req.path);
  next();
});

// GET all events (any logged‑in user can see them)
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT e.*,
              (SELECT COUNT(*) FROM event_registrations er WHERE er.event_id = e.id) AS registrations_count
       FROM events e
       ORDER BY e.start_datetime DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single event
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(`SELECT * FROM events WHERE id = ?`, [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Event not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', authorize('admin', 'manager'), async (req, res) => {
  try {
    const { title, description, location, start_datetime, end_datetime, max_attendees } = req.body;
    if (!title || !start_datetime) {
      return res.status(400).json({ error: 'Title and start date are required' });
    }

    const [result] = await pool.query(
      `INSERT INTO events (title, description, location, start_datetime, end_datetime, max_attendees, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [title, description, location, start_datetime, end_datetime, max_attendees, req.user.id]
    );
    res.status(201).json({ id: result.insertId, message: 'Event created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update event – admin or manager
router.put('/:id', authorize('admin', 'manager'), async (req, res) => {
  try {
    const { title, description, location, start_datetime, end_datetime, max_attendees } = req.body;
    await pool.query(
      `UPDATE events SET title=?, description=?, location=?, start_datetime=?, end_datetime=?, max_attendees=?
       WHERE id=?`,
      [title, description, location, start_datetime, end_datetime, max_attendees, req.params.id]
    );
    res.json({ message: 'Event updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE event – admin only (or admin + manager)
router.delete('/:id', authorize('admin', 'manager'), async (req, res) => {
  try {
    await pool.query(`DELETE FROM events WHERE id = ?`, [req.params.id]);
    res.json({ message: 'Event deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;