// App.js
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ContactList from './pages/contacts/ContactList';
import ContactForm from './pages/contacts/ContactForm';
import DonationForm from './pages/donations/DonationsForm';
import CampaignList from './pages/campaigns/CampaignList';
import CampaignForm from './pages/campaigns/CampaignForm';
import EventList from './pages/events/EventList';
import EventForm from './pages/events/EventForm';
import VolunteerList from './pages/volunteers/VolunteerList';
import VolunteerDashboard from './pages/volunteers/VolunteerDashboard';
import ShiftList from './pages/shifts/ShiftList';
import ShiftForm from './pages/shifts/ShiftForm';
import NotFound from './pages/NotFound';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminEvents from './pages/admin/AdminEvents';   // ✅ new import

// ProtectedRoute component – if user is not authenticated, redirect to /login
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected routes */}
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />

        {/* Contacts */}
        <Route path="contacts" element={<ContactList />} />
        <Route path="contacts/new" element={<ContactForm />} />
        <Route path="contacts/:id/edit" element={<ContactForm />} />

        {/* Donations */}
        <Route path="donations/new" element={<DonationForm />} />

        {/* Campaigns */}
        <Route path="campaigns" element={<CampaignList />} />
        <Route path="campaigns/new" element={<CampaignForm />} />
        <Route path="campaigns/:id/edit" element={<CampaignForm />} />

        {/* Events */}
        <Route path="events" element={<EventList />} />
        <Route path="events/new" element={<EventForm />} />
        <Route path="events/:id/edit" element={<EventForm />} />

        {/* Volunteers */}
        <Route path="volunteers" element={<VolunteerList />} />
        <Route path="volunteer/dashboard" element={<VolunteerDashboard />} />

        {/* Shifts */}
        <Route path="shifts" element={<ShiftList />} />
        <Route path="shifts/new" element={<ShiftForm />} />
        <Route path="shifts/:id/edit" element={<ShiftForm />} />

        {/* Admin routes */}
        <Route path="admin/dashboard" element={<AdminDashboard />} />
        <Route path="admin/users" element={<AdminUsers />} />
        <Route path="admin/events" element={<AdminEvents />} />   {/* ✅ new route */}

        {/* Catch‑all inside protected layout */}
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Public 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;