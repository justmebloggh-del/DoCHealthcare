import { useState } from 'react';
import { Shield, UserPlus, Edit2, UserX, Key, Clock } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import BadgePill from '../../components/BadgePill';
import SearchBar from '../../components/SearchBar';
import { mockAdminUsers } from '../../data/mockData';

const roleLabels: Record<string, string> = {
  super_admin: 'Super Admin',
  content_manager: 'Content Manager',
  patient_records_manager: 'Records Manager',
  front_desk_officer: 'Front Desk',
  read_only_auditor: 'Auditor',
};

export default function UserManagement() {
  const [search, setSearch] = useState('');

  const filtered = mockAdminUsers.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  function fmtLogin(iso: string) {
    return new Date(iso).toLocaleDateString('en-GH', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  return (
    <div className="max-w-[1100px]">
      <PageHeader
        title="User Management"
        subtitle="Manage admin accounts and role-based access"
        icon={Shield}
        actions={
          <button className="flex items-center gap-2 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors shadow-sm">
            <UserPlus size={16} />
            Invite User
          </button>
        }
      />

      {/* Role key */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6 shadow-xs">
        <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">Role Permission Matrix</p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { role: 'super_admin', perms: 'Full access — all modules' },
            { role: 'content_manager', perms: 'Website CMS + News only' },
            { role: 'patient_records_manager', perms: 'Patients + Documents' },
            { role: 'front_desk_officer', perms: 'Pre-Regs + Appointments' },
            { role: 'read_only_auditor', perms: 'View-only across all modules' },
          ].map(r => (
            <div key={r.role} className="space-y-1">
              <BadgePill status={r.role} />
              <p className="text-[10px] text-gray-500 leading-snug">{r.perms}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="mb-4">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name or email…" className="w-72" />
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-[11px] text-gray-500 uppercase tracking-wider">
              <th className="text-left px-5 py-3 font-semibold">User</th>
              <th className="text-left px-5 py-3 font-semibold">Role</th>
              <th className="text-left px-5 py-3 font-semibold">Status</th>
              <th className="text-left px-5 py-3 font-semibold">Last Login</th>
              <th className="text-left px-5 py-3 font-semibold">Created</th>
              <th className="text-right px-5 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(u => (
              <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 font-bold text-sm shrink-0">
                      {u.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{u.name}</p>
                      <p className="text-[11px] text-gray-400">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <BadgePill status={u.role} label={roleLabels[u.role]} />
                </td>
                <td className="px-5 py-3.5"><BadgePill status={u.status} /></td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <Clock size={12} />
                    {fmtLogin(u.lastLogin)}
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm text-gray-500">{u.createdAt}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#D6001C] hover:bg-red-50 transition-colors" title="Edit role">
                      <Edit2 size={15} />
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-amber-600 hover:bg-amber-50 transition-colors" title="Reset password">
                      <Key size={15} />
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors" title="Suspend user">
                      <UserX size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>{filtered.length} admin users registered</span>
          <span className="text-gray-400">Active: {mockAdminUsers.filter(u => u.status === 'active').length} · Suspended: {mockAdminUsers.filter(u => u.status === 'suspended').length}</span>
        </div>
      </div>
    </div>
  );
}
