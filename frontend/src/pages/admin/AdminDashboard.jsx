
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    users: 0,
    contacts: 0,
    donations: 0,
    campaigns: 0,
    events: 0,
    volunteers: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        
        const [usersRes, contactsRes, donationsRes, campaignsRes, eventsRes] = await Promise.all([
          api.get('/admin/users'),
          api.get('/contacts'),
          api.get('/donations'),
          api.get('/campaigns'),
          api.get('/events'),
        ]);
        const users = usersRes.data || [];
        const volunteerCount = users.filter(u => String(u.role).toLowerCase() === 'volunteer').length;
        setStats({
          users: users.length || 0,
          contacts: contactsRes.data.length || 0,
          donations: donationsRes.data.length || 0,
          campaigns: campaignsRes.data.length || 0,
          events: eventsRes.data.length || 0,
          volunteers: volunteerCount || 0,
        });
      } catch {
        
        setStats({ users: '—', contacts: '—', donations: '—', campaigns: '—' });
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    { label: 'Total Users', value: stats.users, link: '/admin/users', color: 'bg-blue-100 text-blue-800' },
    { label: 'Contacts', value: stats.contacts, link: '/contacts', color: 'bg-green-100 text-green-800' },
    { label: 'Donations', value: stats.donations, link: '/donations/new', color: 'bg-yellow-100 text-yellow-800' },
    { label: 'Campaigns', value: stats.campaigns, link: '/campaigns', color: 'bg-purple-100 text-purple-800' },
    { label: 'Events', value: stats.events, link: '/admin/events', color: 'bg-pink-100 text-pink-800' },
    { label: 'Volunteers', value: stats.volunteers, link: '/volunteers', color: 'bg-teal-100 text-teal-800' },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome back, {user?.first_name}.</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {cards.map((card) => (
            <Link
              key={card.label}
              to={card.link}
              className={`${card.color} rounded-lg p-6 shadow hover:shadow-md transition`}
            >
              <div className="text-sm font-medium">{card.label}</div>
              <div className="text-3xl font-bold mt-2">{card.value}</div>
            </Link>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {String(user?.role).toLowerCase() === 'admin' ? (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
            <div className="flex flex-wrap gap-2">
              <Link to="/admin/users" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Manage Users</Link>
              <Link to="/volunteers" className="px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700">Manage Volunteers</Link>
              <Link to="/admin/events" className="px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700">Manage Events</Link>
              <Link to="/contacts/new" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Add Contact</Link>
              <Link to="/donations/new" className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700">Record Donation</Link>
              <Link to="/campaigns/new" className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">New Campaign</Link>
              <Link to="/events/new" className="px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700">Create Event</Link>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
            <p className="text-gray-600">Quick actions are available to administrators only. Use the cards above to access pages.</p>
          </div>
        )}

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <p className="text-gray-500">Activity feed coming soon...</p>
        </div>
      </div>
    </div>
  );
}