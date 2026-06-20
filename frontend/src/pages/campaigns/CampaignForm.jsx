import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function CampaignForm() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdmin) navigate('/campaigns');
  }, [isAdmin]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    goal_amount: '',
    start_date: '',
    end_date: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        Campaign Form
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow space-y-4"
      >
        <input
          type="text"
          placeholder="Campaign Name"
          className="w-full border p-2 rounded"
        />

        <textarea
          placeholder="Description"
          className="w-full border p-2 rounded"
        />

        <input
          type="number"
          placeholder="Goal Amount"
          className="w-full border p-2 rounded"
        />

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save Campaign
        </button>
      </form>
    </div>
  );
}