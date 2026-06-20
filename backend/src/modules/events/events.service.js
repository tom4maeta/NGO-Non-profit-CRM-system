const pool = require('../../config/db');

exports.list = async () => {
  const [rows] = await pool.query('SELECT * FROM events ORDER BY start_datetime DESC');
  return rows;
};

exports.create = async (data, userId) => {
  const { title, description, location, start_datetime, end_datetime, max_attendees } = data;
  const [result] = await pool.query('INSERT INTO events (title, description, location, start_datetime, end_datetime, max_attendees, created_by) VALUES (?,?,?,?,?,?,?)', [title, description, location, start_datetime, end_datetime, max_attendees, userId]);
  return { id: result.insertId, ...data };
};

exports.register = async (eventId, contactId) => {
  await pool.query('INSERT INTO event_registrations (event_id, contact_id) VALUES (?,?)', [eventId, contactId]);
};