import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function DonationForm() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [contacts, setContacts] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/contacts?limit=100').then(res => setContacts(res.data.data));
    api.get('/campaigns').then(res => setCampaigns(res.data));
    if (!isAdmin) {
      // only admins can record donations through this form
      navigate('/');
    }
  }, []);

  const onSubmit = async (data) => {
    await api.post('/donations', data);
    navigate('/donations');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-lg bg-white p-6 rounded shadow space-y-4">
      <h2 className="text-xl font-semibold">New Donation</h2>
      <div>
        <label className="block text-sm">Donor</label>
        <select {...register('contact_id', { required: true })} className="w-full border rounded p-2">
          <option value="">Select donor...</option>
          {contacts.map(c => <option key={c.id} value={c.id}>{c.first_name} {c.last_name} ({c.email})</option>)}
        </select>
        {errors.contact_id && <p className="text-red-500 text-sm">Required</p>}
      </div>
      <div>
        <label className="block text-sm">Amount</label>
        <input type="number" step="0.01" {...register('amount', { required: true, min: 0.01 })} className="w-full border rounded p-2" />
        {errors.amount && <p className="text-red-500 text-sm">Valid amount required</p>}
      </div>
      <div>
        <label className="block text-sm">Campaign</label>
        <select {...register('campaign_id')} className="w-full border rounded p-2">
          <option value="">None</option>
          {campaigns.map(camp => <option key={camp.id} value={camp.id}>{camp.name}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm">Date</label>
        <input type="date" {...register('donation_date', { required: true })} className="w-full border rounded p-2" />
      </div>
      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Record Donation</button>
    </form>
  );
}