import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../lib/AuthProvider';
import { useAuth } from '../lib/AuthProvider';
import StaffLogin from './StaffLogin';
import StaffLayout from './StaffLayout';
import DoctorDashboard from './dashboards/DoctorDashboard';
import NurseDashboard from './dashboards/NurseDashboard';
import LabDashboard from './dashboards/LabDashboard';
import PharmacyDashboard from './dashboards/PharmacyDashboard';

function StaffGate() {
  const { session, staffProfile, loading } = useAuth();

  if (loading) return null;
  if (!session) return <Navigate to="/staff/login" replace />;

  if (!staffProfile) {
    return (
      <StaffLayout>
        <div className="bg-white rounded-xl border border-slate-100 p-8 text-center max-w-lg mx-auto">
          <h3 className="font-semibold text-slate-800">No staff record found</h3>
          <p className="text-sm text-slate-500 mt-1">
            Your account can sign in but isn't set up as staff yet. Ask an administrator to add you via Staff
            Management.
          </p>
        </div>
      </StaffLayout>
    );
  }

  const dashboard = (() => {
    switch (staffProfile.staff_category) {
      case 'doctor': return <DoctorDashboard />;
      case 'nurse': return <NurseDashboard />;
      case 'lab_technician': return <LabDashboard />;
      case 'pharmacist': return <PharmacyDashboard />;
      default:
        return (
          <div className="bg-white rounded-xl border border-slate-100 p-8 text-center max-w-lg mx-auto">
            <h3 className="font-semibold text-slate-800">No dashboard for this role yet</h3>
            <p className="text-sm text-slate-500 mt-1">
              A staff dashboard for your role ({staffProfile.staff_category}) hasn't been built yet.
            </p>
          </div>
        );
    }
  })();

  return <StaffLayout>{dashboard}</StaffLayout>;
}

export default function StaffPortalApp() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<StaffLogin />} />
        <Route path="/*" element={<StaffGate />} />
      </Routes>
    </AuthProvider>
  );
}
