const pool = require('../../config/db');

exports.list = async (activeOnly) => {
  let query = 'SELECT * FROM donation_campaigns';
  if (activeOnly) query += ' WHERE is_active = TRUE';
  query += ' ORDER BY created_at DESC';
  const [rows] = await pool.query(query);
  return rows;
};

exports.create = async (data, userId) => { /* INSERT logic */ };
exports.update = async (id, data) => { /* UPDATE logic */ };
exports.delete = async (id) => { /* soft delete or deactivate */ };