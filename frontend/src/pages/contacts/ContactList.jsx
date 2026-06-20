import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import Pagination from '../../components/Pagination';

export default function ContactList() {
  const { user } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 15;

  const fetchContacts = () => {
    api.get(`/contacts?page=${page}&limit=${limit}`).then(res => {
      setContacts(res.data.data);
      setTotal(res.data.total);
    });
  };

  useEffect(() => { fetchContacts(); }, [page]);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this contact?')) {
      await api.delete(`/contacts/${id}`);
      fetchContacts();
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Contacts</h1>
        {user?.role === 'admin' && (
          <Link to="/contacts/new" className="bg-blue-600 text-white px-4 py-2 rounded">Add Contact</Link>
        )}
      </div>
      <table className="min-w-full bg-white rounded shadow">
        <thead><tr className="bg-gray-200 text-left"><th className="p-2">Name</th><th className="p-2">Email</th><th className="p-2">Type</th><th className="p-2">Actions</th></tr></thead>
        <tbody>
          {contacts.map(c => (
            <tr key={c.id} className="border-t">
              <td className="p-2">{c.first_name} {c.last_name}</td>
              <td className="p-2">{c.email}</td>
              <td className="p-2">{c.contact_type_id}</td>
              <td className="p-2 space-x-2">
                {user?.role === 'admin' ? (
                  <>
                    <Link to={`/contacts/${c.id}/edit`} className="text-blue-600">Edit</Link>
                    <button onClick={() => handleDelete(c.id)} className="text-red-600">Delete</button>
                  </>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination current={page} total={total} limit={limit} onPageChange={setPage} />
    </div>
  );
}