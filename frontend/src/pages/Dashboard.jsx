import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState({ totalDonations: 0, activeDonors: 0, upcomingEvents: 0 });

  useEffect(() => {
    api.get('/dashboard/stats').then(res => setStats(res.data)).catch(console.error);
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow"><h3 className="text-lg">Total Donations</h3><p className="text-3xl">${stats.totalDonations}</p></div>
        <div className="bg-white p-4 rounded shadow"><h3 className="text-lg">Active Donors</h3><p className="text-3xl">{stats.activeDonors}</p></div>
        <div className="bg-white p-4 rounded shadow"><h3 className="text-lg">Upcoming Events</h3><p className="text-3xl">{stats.upcomingEvents}</p></div>
      </div>
    </div>
  );
}