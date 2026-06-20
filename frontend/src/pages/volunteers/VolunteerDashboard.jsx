import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function VolunteerDashboard() {
  const { user } = useAuth();
  const [nextShift, setNextShift] = useState(null);
  const [myShifts, setMyShifts] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [trainings, setTrainings] = useState([]);

  useEffect(() => {
    let mounted = true;

    if (!user) return;

    api.get(`/shifts?assigned_to=${user.id}&limit=1&upcoming=true`)
      .then(res => { if (mounted) setNextShift(res.data?.[0] || (res.data && res.data.data && res.data.data[0]) || null); })
      .catch(() => {});

    api.get(`/shifts?assigned_to=${user.id}&limit=6`)
      .then(res => { if (mounted) setMyShifts(res.data?.data || res.data || []); })
      .catch(() => setMyShifts([]));

    api.get('/events?upcoming=true&limit=5')
      .then(res => { if (mounted) setUpcomingEvents(res.data?.data || res.data || []); })
      .catch(() => setUpcomingEvents([]));

    // Trainings endpoint is optional on some backends
    api.get('/trainings?upcoming=true&limit=5')
      .then(res => { if (mounted) setTrainings(res.data?.data || res.data || []); })
      .catch(() => setTrainings([]));

    return () => { mounted = false; };
  }, [user]);

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Hello, {user?.first_name || 'Volunteer'}</h1>
            <p className="text-sm text-gray-600">Here's what's coming up for you</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="px-3 py-2 bg-white border rounded text-sm hover:shadow">My Profile</button>
            <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Sign Up For Shift</button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <section className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-semibold">Next Shift</h2>
                  <p className="text-sm text-gray-500">Your upcoming assigned shift</p>
                </div>
                <div className="text-sm text-gray-500">{nextShift ? new Date(nextShift.start_datetime || nextShift.date).toLocaleString() : ''}</div>
              </div>

              {nextShift ? (
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-800">{nextShift.title || nextShift.shift_name || 'Shift'}</div>
                    <div className="text-sm text-gray-500">{nextShift.location || 'Location not specified'}</div>
                    <div className="text-sm text-gray-500">{new Date(nextShift.start_datetime || nextShift.date).toLocaleString()} — {nextShift.duration || ''}</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="px-3 py-2 bg-yellow-100 text-yellow-800 rounded">Manage</button>
                    <button className="px-3 py-2 bg-red-100 text-red-700 rounded">Unassign</button>
                  </div>
                </div>
              ) : (
                <div className="mt-4 text-sm text-gray-500">No upcoming shifts assigned. Use "Sign Up For Shift" to join one.</div>
              )}
            </section>

            <section className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold mb-3">My Upcoming Shifts</h3>
              {myShifts.length === 0 ? (
                <div className="text-sm text-gray-500">You have no shifts scheduled.</div>
              ) : (
                <ul className="divide-y">
                  {myShifts.map(s => (
                    <li key={s.id} className="py-3 flex items-center justify-between">
                      <div className="min-w-0">
                        <div className="font-medium text-gray-800 truncate">{s.title || s.shift_name || 'Shift'}</div>
                        <div className="text-xs text-gray-500 truncate">{new Date(s.start_datetime || s.date).toLocaleString()} • {s.location || '—'}</div>
                      </div>
                      <div className="ml-4 text-xs text-gray-500">{s.status || ''}</div>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold mb-3">Upcoming Events & Trainings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-gray-700">Events</h4>
                  <ul className="mt-2 divide-y">
                    {upcomingEvents.length === 0 ? <li className="py-2 text-sm text-gray-500">No events.</li> : upcomingEvents.map(ev => (
                      <li key={ev.id} className="py-2">
                        <div className="text-sm font-medium text-gray-800 truncate">{ev.title}</div>
                        <div className="text-xs text-gray-500">{new Date(ev.start_datetime || ev.date).toLocaleString()}</div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-700">Trainings</h4>
                  <ul className="mt-2 divide-y">
                    {trainings.length === 0 ? <li className="py-2 text-sm text-gray-500">No trainings scheduled.</li> : trainings.map(t => (
                      <li key={t.id} className="py-2">
                        <div className="text-sm font-medium text-gray-800 truncate">{t.title || t.name}</div>
                        <div className="text-xs text-gray-500">{new Date(t.start_datetime || t.date).toLocaleString()}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <section className="bg-white rounded-lg shadow p-4">
              <h4 className="text-sm font-semibold">Quick Actions</h4>
              <div className="mt-3 grid grid-cols-1 gap-2">
                <button className="w-full text-left px-3 py-2 bg-blue-600 text-white rounded">Check In</button>
                <button className="w-full text-left px-3 py-2 bg-gray-100 rounded">View Schedule</button>
                <button className="w-full text-left px-3 py-2 bg-gray-100 rounded">Request Time Off</button>
              </div>
            </section>

            <section className="bg-white rounded-lg shadow p-4">
              <h4 className="text-sm font-semibold">Profile</h4>
              <div className="mt-3 text-sm text-gray-700">
                <div><strong>{user?.first_name} {user?.last_name}</strong></div>
                <div className="text-xs text-gray-500">{user?.email}</div>
                <div className="mt-2 text-xs text-gray-500">Role: {user?.role}</div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
