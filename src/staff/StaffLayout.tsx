import React from 'react';
import { LogOut } from 'lucide-react';
import { useAuth } from '../lib/AuthProvider';

const categoryLabels: Record<string, string> = {
  doctor: 'Doctor',
  nurse: 'Nurse',
  pharmacist: 'Pharmacist',
  lab_technician: 'Lab Technician',
  radiologist: 'Radiologist',
  receptionist: 'Receptionist',
  account_officer: 'Account Officer',
  hr_personnel: 'HR Personnel',
  management: 'Management',
  other: 'Staff',
};

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  const { profile, staffProfile, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="font-bold text-slate-900">DOC Healthcare Staff Portal</h1>
          <p className="text-xs text-slate-500">
            {profile?.full_name || profile?.email}
            {staffProfile && ` · ${categoryLabels[staffProfile.staff_category]}`}
          </p>
        </div>
        <button onClick={signOut} className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#D6001C] transition-colors">
          <LogOut size={16} />
          Sign Out
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">{children}</main>
    </div>
  );
}
