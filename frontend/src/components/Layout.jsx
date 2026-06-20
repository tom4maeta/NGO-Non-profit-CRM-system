import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white p-4 flex flex-col">
        <h2 className="text-xl font-bold mb-6">Non-Profit-Organization CRM System</h2>
        <nav className="flex-1 space-y-2">
          <Link to="/" className="block p-2 hover:bg-gray-700 rounded">Dashboard</Link>
          <Link to="/contacts" className="block p-2 hover:bg-gray-700 rounded">Contacts</Link>
          <Link to="/donations" className="block p-2 hover:bg-gray-700 rounded">Donations</Link>
          <Link to="/campaigns" className="block p-2 hover:bg-gray-700 rounded">Campaigns</Link>
          <Link to="/volunteers" className="block p-2 hover:bg-gray-700 rounded">Volunteers</Link>
          <Link to="/shifts" className="block p-2 hover:bg-gray-700 rounded">Shifts</Link>
          <Link to="/events" className="block p-2 hover:bg-gray-700 rounded">Events</Link>

          
          {user?.role === 'admin' && (
            <>
              <div className="pt-4 mt-4 border-t border-gray-600">
                <span className="text-xs text-gray-400 uppercase tracking-wide">Admin</span>
              </div>
              <Link to="/admin/dashboard" className="block p-2 hover:bg-gray-700 rounded">Admin Dashboard</Link>
              <Link to="/admin/users" className="block p-2 hover:bg-gray-700 rounded">Manage Users</Link>
            </>
          )}
        </nav>

        <div className="border-t border-gray-600 pt-4">
          <span className="block text-sm">Logged in as {user?.first_name}</span>
          <button onClick={logout} className="mt-2 bg-red-600 px-3 py-1 rounded w-full">Logout</button>
        </div>
      </aside>
          
      <main className="flex-1 overflow-y-auto p-6">
        <Outlet />
      </main>
    </div>
  );
}