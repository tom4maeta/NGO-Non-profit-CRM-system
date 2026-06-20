import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ShiftList() {
  const { user } = useAuth();

  return (
    <div className="p-6">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Volunteer Shifts</h1>

        {user?.role === 'admin' && (
          <Link to="/shifts/new" className="bg-blue-600 text-white px-4 py-2 rounded">New Shift</Link>
        )}
      </div>

      <div className="bg-white p-6 rounded shadow mt-6">No shifts available.</div>
    </div>
  );
}