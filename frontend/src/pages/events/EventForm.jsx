import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function EventForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    start_datetime: '',
    end_datetime: '',
    max_attendees: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    api.get(`/events/${id}`)
      .then(({ data }) => {
        setFormData({
          title: data.title || '',
          description: data.description || '',
          location: data.location || '',
          start_datetime: data.start_datetime ? data.start_datetime.slice(0, 16) : '',
          end_datetime: data.end_datetime ? data.end_datetime.slice(0, 16) : '',
          max_attendees: data.max_attendees || '',
        });
      })
      .catch((err) => setError(err.response?.data?.error || 'Failed to load event'))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (!id && !isAdmin) {
      // non-admins cannot create events
      navigate('/events');
    }
  }, [id, isAdmin]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      setLoading(true);
      const payload = {
        title: formData.title,
        description: formData.description,
        location: formData.location,
        start_datetime: formData.start_datetime || null,
        end_datetime: formData.end_datetime || null,
        max_attendees: formData.max_attendees || null,
      };

      if (id) {
        await api.put(`/events/${id}`, payload);
      } else {
        await api.post('/events', payload);
      }

      // After create/update, go to admin events management page
      navigate('/admin/events');
    } catch (err) {
      setError(err.response?.data?.error || 'Save failed');
    } finally {
      setLoading(false);
    }
  };

  const readOnly = Boolean(id && !isAdmin);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">{id ? (readOnly ? 'View Event' : 'Edit Event') : 'Create Event'}</h1>

      {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow space-y-4">
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          type="text"
          placeholder="Title"
          className="w-full border p-2 rounded"
          required
          disabled={readOnly}
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full border p-2 rounded"
          disabled={readOnly}
        />

        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          type="text"
          placeholder="Location"
          className="w-full border p-2 rounded"
          disabled={readOnly}
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-600">Start</label>
            <input
              name="start_datetime"
              value={formData.start_datetime}
              onChange={handleChange}
              type="datetime-local"
              className="w-full border p-2 rounded"
              required
              disabled={readOnly}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600">End</label>
            <input
              name="end_datetime"
              value={formData.end_datetime}
              onChange={handleChange}
              type="datetime-local"
              className="w-full border p-2 rounded"
              disabled={readOnly}
            />
          </div>
        </div>

        <input
          name="max_attendees"
          value={formData.max_attendees}
          onChange={handleChange}
          type="number"
          placeholder="Max attendees (leave empty for unlimited)"
          className="w-full border p-2 rounded"
          min="1"
          disabled={readOnly}
        />

        <div className="flex items-center space-x-3">
          {!readOnly && (
            <button
              disabled={loading}
              className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-60"
              type="submit"
            >
              {loading ? 'Saving…' : 'Save Event'}
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-4 py-2 rounded border"
          >
            {readOnly ? 'Back' : 'Cancel'}
          </button>
        </div>
      </form>
    </div>
  );
}