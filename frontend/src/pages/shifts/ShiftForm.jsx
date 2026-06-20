import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function ShiftForm() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdmin) navigate('/shifts');
  }, [isAdmin]);
  const [formData, setFormData] = useState({
    event_name: '',
    shift_date: '',
    start_time: '',
    end_time: '',
    max_volunteers: '',
    description: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        Shift Form
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow space-y-4"
      >
        <input
          type="text"
          placeholder="Event Name"
          className="w-full border p-2 rounded"
        />

        <input
          type="date"
          className="w-full border p-2 rounded"
        />

        <input
          type="time"
          className="w-full border p-2 rounded"
        />

        <input
          type="time"
          className="w-full border p-2 rounded"
        />

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save Shift
        </button>
      </form>
    </div>
  );
}