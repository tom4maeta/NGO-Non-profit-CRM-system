const pool = require('../../config/db');

exports.getStats = async () => {
  const [[{ totalDonations }]] = await pool.query('SELECT COALESCE(SUM(amount),0) as totalDonations FROM donations');
  const [[{ activeDonors }]] = await pool.query('SELECT COUNT(DISTINCT contact_id) as activeDonors FROM donations WHERE donation_date >= DATE_SUB(CURDATE(), INTERVAL 1 YEAR)');
  const [[{ upcomingEvents }]] = await pool.query('SELECT COUNT(*) as upcomingEvents FROM events WHERE start_datetime > NOW()');
  return { totalDonations, activeDonors, upcomingEvents };
};