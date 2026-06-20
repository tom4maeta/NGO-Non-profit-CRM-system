import { useState, useEffect } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function VolunteerList() {
  const { user: currentAdmin } = useAuth();
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ first_name: '', last_name: '', email: '', password: '', role_id: 3, is_active: true });
  const [roles, setRoles] = useState([]);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    fetchVolunteers();
    fetchRoles();
  }, []);

  const fetchVolunteers = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/admin/users');
      const list = Array.isArray(data) ? data.filter((u) => String(u.role).toLowerCase() === 'volunteer') : [];
      setVolunteers(list);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load volunteers');
    } finally {
      setLoading(false);
    }
  };

  const fetchRoles = async () => {
    try {
      const { data } = await api.get('/roles');
      setRoles(data);
    } catch {
      setRoles([
        { id: 1, name: 'admin' },
        { id: 2, name: 'manager' },
        { id: 3, name: 'volunteer' },
        { id: 4, name: 'donor' },
      ]);
    }
  };

  const openCreate = () => {
    setEditingUser(null);
    setFormData({ first_name: '', last_name: '', email: '', password: '', role_id: 3, is_active: true });
    setShowForm(true);
  };

  const openEdit = (u) => {
    setEditingUser(u);
    setFormData({ first_name: u.first_name, last_name: u.last_name, email: u.email, password: '', role_id: roles.find(r => r.name === u.role)?.id || 3, is_active: u.is_active });
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData, role_id: Number(formData.role_id) };
      if (editingUser) {
        if (!payload.password) delete payload.password;
        await api.put(`/admin/users/${editingUser.id}`, payload);
      } else {
        await api.post('/admin/users', payload);
      }
      setShowForm(false);
      fetchVolunteers();
    } catch (err) {
      setError(err.response?.data?.error || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this volunteer account?')) return;
    try {
      await api.delete(`/admin/users/${id}`);
      fetchVolunteers();
    } catch (err) {
      setError(err.response?.data?.error || 'Delete failed');
    }
  };

  if (loading) return <div className="p-6 text-center">Loading volunteers...</div>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manage Volunteers</h1>
        {currentAdmin?.role === 'admin' && (
          <button onClick={openCreate} className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700">+ Add Volunteer</button>
        )}
      </div>

      {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}
      <div className="mb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <input
            aria-label="Search volunteers"
            placeholder="Search name or email..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            className="border px-3 py-2 rounded w-72"
          />
          <select value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }} className="border px-3 py-2 rounded">
            <option value={5}>5 / page</option>
            <option value={10}>10 / page</option>
            <option value={25}>25 / page</option>
            <option value={50}>50 / page</option>
          </select>
        </div>
        <div className="text-sm text-gray-600">Total: {volunteers.length}</div>
      </div>

      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Active</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {(() => {
              const q = search.trim().toLowerCase();
              const filtered = q
                ? volunteers.filter(u => (`${u.first_name} ${u.last_name}`.toLowerCase().includes(q) || String(u.email).toLowerCase().includes(q)))
                : volunteers;
              const total = filtered.length;
              const totalPages = Math.max(1, Math.ceil(total / pageSize));
              const page = Math.min(currentPage, totalPages);
              const start = (page - 1) * pageSize;
              const pageItems = filtered.slice(start, start + pageSize);

              return (
                <> 
                  {pageItems.map((u) => (
                    <tr key={u.id} className="border-t">
                      <td className="px-4 py-2">{u.first_name} {u.last_name}</td>
                      <td className="px-4 py-2">{u.email}</td>
                      <td className="px-4 py-2">{u.is_active ? '✅' : '❌'}</td>
                      <td className="px-4 py-2 text-center space-x-2">
                        {currentAdmin?.role === 'admin' ? (
                          <>
                            <button onClick={() => openEdit(u)} className="text-blue-600 hover:underline">Edit</button>
                            {currentAdmin?.id !== u.id && (
                              <button onClick={() => handleDelete(u.id)} className="text-red-600 hover:underline">Delete</button>
                            )}
                          </>
                        ) : null}
                      </td>
                    </tr>
                  ))}

                  {pageItems.length === 0 && (
                    <tr><td colSpan={4} className="text-center py-4 text-gray-500">No volunteers found.</td></tr>
                  )}

                  <tr>
                    <td colSpan={4} className="px-4 py-3">
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-600">Showing {start + 1}-{Math.min(start + pageItems.length, total)} of {total}</div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={page <= 1} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>
                          <div className="px-2 text-sm">Page {page} / {totalPages}</div>
                          <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={page >= totalPages} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
                        </div>
                      </div>
                    </td>
                  </tr>
                </>
              );
            })()}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">{editingUser ? 'Edit Volunteer' : 'Create Volunteer'}</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input name="first_name" placeholder="First Name" value={formData.first_name} onChange={handleChange} required className="w-full border px-3 py-2 rounded" />
              <input name="last_name" placeholder="Last Name" value={formData.last_name} onChange={handleChange} required className="w-full border px-3 py-2 rounded" />
              <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required className="w-full border px-3 py-2 rounded" />
              {!editingUser && <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} required={!editingUser} className="w-full border px-3 py-2 rounded" />}
              {editingUser && <input name="password" type="password" placeholder="New password (leave blank to keep)" value={formData.password} onChange={handleChange} className="w-full border px-3 py-2 rounded" />}
              <select name="role_id" value={formData.role_id} onChange={handleChange} className="w-full border px-3 py-2 rounded">
                {roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
              </select>
              {editingUser && (
                <label className="flex items-center space-x-2">
                  <input type="checkbox" name="is_active" checked={formData.is_active} onChange={handleChange} />
                  <span>Active</span>
                </label>
              )}
              <div className="flex justify-end space-x-2 pt-4">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 border rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700">{editingUser ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}