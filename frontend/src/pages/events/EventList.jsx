import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function EventList() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    api.get('/events')
      .then(({ data }) => setEvents(data))
      .catch((err) => setError(err.response?.data?.error || 'Failed to load events'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Events</h1>

        {user?.role === 'admin' && (
          <Link to="/events/new" className="bg-blue-600 text-white px-4 py-2 rounded">New Event</Link>
        )}
      </div>

      {error && <div className="mt-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}

      <div className="bg-white p-6 rounded shadow mt-6">
        {loading ? (
          <div>Loading events…</div>
        ) : events.length === 0 ? (
          <div>No events available.</div>
        ) : (
          <ul className="space-y-3">
            {events.map(ev => (
              <li key={ev.id} className="border p-3 rounded flex justify-between items-center">
                <div>
                  <div className="font-medium">{ev.title}</div>
                  <div className="text-sm text-gray-600">{new Date(ev.start_datetime).toLocaleString()}</div>
                </div>
                <div className="text-sm text-gray-500">{ev.location || '—'}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}