import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function ContactForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [types, setTypes] = useState([]);

  useEffect(() => {
    api.get('/contacts/types')  // you'd add this endpoint returning contact_types
      .then(res => setTypes(res.data));
    if (isEdit) {
      api.get(`/contacts/${id}`).then(res => reset(res.data));
    } else if (!isAdmin) {
      // normal users should not be able to access the create page
      navigate('/contacts');
    }
  }, [id]);

  const onSubmit = async (data) => {
    if (isEdit) {
      await api.put(`/contacts/${id}`, data);
    } else {
      await api.post('/contacts', data);
    }
    navigate('/contacts');
  };

  const readOnly = isEdit && !isAdmin;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-lg bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">{isEdit ? (readOnly ? 'View Contact' : 'Edit Contact') : 'Add Contact'}</h2>
      <div className="mb-3">
        <label className="block text-sm">Type</label>
        <select {...register('contact_type_id', { required: true })} className="w-full border rounded p-2" disabled={readOnly}>
          <option value="">Select...</option>
          {types.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </div>
      <input {...register('first_name')} placeholder="First Name" className="w-full border p-2 mb-2 rounded" disabled={readOnly} />
      <input {...register('last_name')} placeholder="Last Name" className="w-full border p-2 mb-2 rounded" disabled={readOnly} />
      <input {...register('email')} placeholder="Email" className="w-full border p-2 mb-2 rounded" disabled={readOnly} />
      <input {...register('phone')} placeholder="Phone" className="w-full border p-2 mb-2 rounded" disabled={readOnly} />
      {!readOnly && (
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{isEdit ? 'Update' : 'Create'}</button>
      )}
    </form>
  );
}