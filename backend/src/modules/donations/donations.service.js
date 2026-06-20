const pool = require('../../config/db');

exports.create = async (data, userId) => {
  const { contact_id, campaign_id, amount, donation_date, payment_method, transaction_id, is_recurring, recurrence_interval, notes } = data;
  const [result] = await pool.query(
    `INSERT INTO donations (contact_id, campaign_id, amount, donation_date, payment_method, transaction_id, is_recurring, recurrence_interval, notes, recorded_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [contact_id, campaign_id || null, amount, donation_date, payment_method || 'online', transaction_id || null, is_recurring || false, recurrence_interval || null, notes || null, userId]
  );
  return { id: result.insertId, ...data };
};

exports.list = async ({ page = 1, limit = 20, contact_id }) => {
  const offset = (page - 1) * limit;
  let query = 'SELECT d.*, c.first_name, c.last_name, c.email FROM donations d JOIN contacts c ON d.contact_id = c.id';
  let countQuery = 'SELECT COUNT(*) as total FROM donations d';
  const params = [];
  if (contact_id) {
    query += ' WHERE d.contact_id = ?';
    countQuery += ' WHERE d.contact_id = ?';
    params.push(contact_id);
  }
  query += ' ORDER BY d.donation_date DESC LIMIT ? OFFSET ?';
  const [rows] = await pool.query(query, [...params, +limit, offset]);
  const [[{ total }]] = await pool.query(countQuery, params);
  return { data: rows, total, page: +page, limit: +limit };
};