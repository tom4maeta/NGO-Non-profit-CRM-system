const pool = require('../../config/db');

exports.list = async ({ page = 1, limit = 20, search = '' }) => {
  const offset = (page - 1) * limit;
  const searchClause = search ? `WHERE (first_name LIKE ? OR last_name LIKE ? OR email LIKE ?) AND deleted_at IS NULL` : 'WHERE deleted_at IS NULL';
  const params = search ? [`%${search}%`, `%${search}%`, `%${search}%`, +limit, offset] : [+limit, offset];
  const [rows] = await pool.query(`SELECT * FROM contacts ${searchClause} ORDER BY updated_at DESC LIMIT ? OFFSET ?`, params);
  const [[{ total }]] = await pool.query(`SELECT COUNT(*) as total FROM contacts ${search ? `WHERE (first_name LIKE ? OR last_name LIKE ? OR email LIKE ?) AND deleted_at IS NULL` : 'WHERE deleted_at IS NULL'}`, search ? [`%${search}%`, `%${search}%`, `%${search}%`] : []);
  return { data: rows, total, page: +page, limit: +limit };
};

exports.getById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM contacts WHERE id = ? AND deleted_at IS NULL', [id]);
  if (!rows.length) throw { status: 404, message: 'Contact not found' };
  return rows[0];
};

exports.create = async (data, userId) => {
  const { contact_type_id, first_name, last_name, organization_name, email, phone, address_line1, address_city, address_state, address_postal_code, address_country, notes, is_newsletter_subscribed } = data;
  const [result] = await pool.query(
    `INSERT INTO contacts (contact_type_id, first_name, last_name, organization_name, email, phone, address_line1, address_city, address_state, address_postal_code, address_country, notes, is_newsletter_subscribed, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [contact_type_id, first_name, last_name, organization_name, email, phone, address_line1, address_city, address_state, address_postal_code, address_country, notes, is_newsletter_subscribed || false, userId]
  );
  return { id: result.insertId, ...data };
};

exports.update = async (id, data) => {
  const fields = Object.keys(data).map(f => `${f} = ?`).join(', ');
  const values = Object.values(data);
  await pool.query(`UPDATE contacts SET ${fields} WHERE id = ? AND deleted_at IS NULL`, [...values, id]);
  return exports.getById(id);
};

exports.softDelete = async (id) => {
  await pool.query('UPDATE contacts SET deleted_at = NOW() WHERE id = ?', [id]);
};