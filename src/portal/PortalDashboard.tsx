import { LogOut, FileText, Pill, FlaskConical, CalendarClock } from 'lucide-react';
import { useAuth } from '../lib/AuthProvider';

const modules = [
  { label: 'Documents', icon: FileText },
  { label: 'Prescriptions', icon: Pill },
  { label: 'Lab Results', icon: FlaskConical },
  { label: 'Appointments', icon: CalendarClock },
];

export default function PortalDashboard() {
  const { profile, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="font-bold text-slate-900">DOC Healthcare Patient Portal</h1>
          <p className="text-xs text-slate-500">{profile?.full_name || profile?.email}</p>
        </div>
        <button
          onClick={signOut}
          className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#D6001C] transition-colors"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Your Records</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {modules.map(({ label, icon: Icon }) => (
            <div key={label} className="bg-white rounded-xl border border-slate-100 p-5 opacity-60">
              <Icon size={22} className="text-[#D6001C] mb-3" />
              <p className="font-semibold text-slate-800 text-sm">{label}</p>
              <p className="text-xs text-slate-400 mt-1">Coming soon</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
