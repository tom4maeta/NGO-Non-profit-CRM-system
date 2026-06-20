const pool = require('../../config/db');

exports.listProfiles = async () => {
  const [rows] = await pool.query('SELECT vp.*, c.first_name, c.last_name, c.email FROM volunteer_profiles vp JOIN contacts c ON vp.contact_id = c.id');
  return rows;
};

exports.listShifts = async () => {
  const [rows] = await pool.query('SELECT * FROM volunteer_shifts ORDER BY shift_date');
  return rows;
};

exports.createShift = async (data) => {
  const { event_name, shift_date, start_time, end_time, max_volunteers, description } = data;
  const [result] = await pool.query('INSERT INTO volunteer_shifts (event_name, shift_date, start_time, end_time, max_volunteers, description) VALUES (?,?,?,?,?,?)', [event_name, shift_date, start_time, end_time, max_volunteers, description]);
  return { id: result.insertId, ...data };
};

exports.assignVolunteer = async (profileId, shiftId, status = 'signed_up') => {
  await pool.query('INSERT INTO volunteer_assignments (volunteer_profile_id, shift_id, status) VALUES (?,?,?)', [profileId, shiftId, status]);
};