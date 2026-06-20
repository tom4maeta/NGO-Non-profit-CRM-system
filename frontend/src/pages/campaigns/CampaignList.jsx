import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function CampaignList() {
  const { user } = useAuth();

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Campaigns</h1>

        {user?.role === 'admin' && (
          <Link to="/campaigns/new" className="bg-blue-600 text-white px-4 py-2 rounded">New Campaign</Link>
        )}
      </div>

      <div className="bg-white rounded shadow p-6">
        No campaigns found.
      </div>
    </div>
  );
}