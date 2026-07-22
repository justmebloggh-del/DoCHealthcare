import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './layout/AdminLayout';
import DashboardPage from './pages/DashboardPage';
import NewsManagement from './pages/news/NewsManagement';
import StaffManagement from './pages/staff/StaffManagement';
import PatientManagement from './pages/patients/PatientManagement';
import AppointmentManagement from './pages/appointments/AppointmentManagement';
import PreRegistrations from './pages/preregistrations/PreRegistrations';
import AmbulanceRequests from './pages/ambulance/AmbulanceRequests';
import TeamManagement from './pages/team/TeamManagement';
import CampusesManagement from './pages/campuses/CampusesManagement';
import WebsiteCMS from './pages/website/WebsiteCMS';
import Communications from './pages/communication/Communications';
import Reports from './pages/reports/Reports';
import Settings from './pages/settings/Settings';
import UserManagement from './pages/users/UserManagement';
import AuditLogs from './pages/audit/AuditLogs';

interface AdminDashboardProps {
  demoMode?: boolean;
  onDemoSignOut?: () => void;
}

export default function AdminDashboard({ demoMode, onDemoSignOut }: AdminDashboardProps) {
  return (
    <AdminLayout demoMode={demoMode} onDemoSignOut={onDemoSignOut}>
      <Routes>
        <Route index element={<DashboardPage />} />

        {/* Website CMS */}
        <Route path="website/*" element={<WebsiteCMS />} />

        {/* News & Publications */}
        <Route path="news/*" element={<NewsManagement />} />

        {/* Staff Management */}
        <Route path="staff/*" element={<StaffManagement />} />

        {/* Patient Management */}
        <Route path="patients/*" element={<PatientManagement />} />

        {/* Appointments */}
        <Route path="appointments/*" element={<AppointmentManagement />} />

        {/* Pre-Registration */}
        <Route path="preregistrations/*" element={<PreRegistrations />} />

        {/* Ambulance Requests */}
        <Route path="ambulance/*" element={<AmbulanceRequests />} />

        {/* Team Management */}
        <Route path="team/*" element={<TeamManagement />} />

        {/* Campuses */}
        <Route path="campuses/*" element={<CampusesManagement />} />

        {/* Communication */}
        <Route path="communication/*" element={<Communications />} />

        {/* Reports */}
        <Route path="reports/*" element={<Reports />} />

        {/* Settings */}
        <Route path="settings/*" element={<Settings />} />

        {/* User Management */}
        <Route path="users/*" element={<UserManagement />} />

        {/* Audit Logs */}
        <Route path="audit/*" element={<AuditLogs />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AdminLayout>
  );
}
