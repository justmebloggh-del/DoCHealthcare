import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../lib/AuthProvider';
import { RequireRole } from '../lib/RequireRole';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';

export default function AdminApp() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<AdminLogin />} />
        <Route
          path="/"
          element={
            <RequireRole
              roles={['super_admin', 'content_manager', 'patient_records_manager']}
              redirectTo="/admin/login"
            >
              <AdminDashboard />
            </RequireRole>
          }
        />
      </Routes>
    </AuthProvider>
  );
}
