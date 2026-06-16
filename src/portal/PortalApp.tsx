import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../lib/AuthProvider';
import { RequireRole } from '../lib/RequireRole';
import PortalLogin from './PortalLogin';
import PortalRegister from './PortalRegister';
import PortalDashboard from './PortalDashboard';

export default function PortalApp() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<PortalLogin />} />
        <Route path="register" element={<PortalRegister />} />
        <Route
          path="/"
          element={
            <RequireRole
              roles={['super_admin', 'content_manager', 'patient_records_manager', 'patient']}
              redirectTo="/portal/login"
            >
              <PortalDashboard />
            </RequireRole>
          }
        />
      </Routes>
    </AuthProvider>
  );
}
