import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../lib/AuthProvider';
import { RequireRole } from '../lib/RequireRole';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';

export default function AdminApp() {
  const [demoLoggedIn, setDemoLoggedIn] = useState(false);

  return (
    <AuthProvider>
      <Routes>
        <Route
          path="login"
          element={<AdminLogin onDemoSuccess={() => setDemoLoggedIn(true)} />}
        />
        <Route
          path="/*"
          element={
            demoLoggedIn ? (
              <AdminDashboard demoMode onDemoSignOut={() => setDemoLoggedIn(false)} />
            ) : (
              <RequireRole
                roles={['super_admin', 'content_manager', 'patient_records_manager', 'front_desk_officer', 'read_only_auditor']}
                redirectTo="/admin/login"
              >
                <AdminDashboard />
              </RequireRole>
            )
          }
        />
      </Routes>
    </AuthProvider>
  );
}
