import React, { useEffect, useState } from 'react';
import { Shield, UserPlus, UserX, CheckCircle2, Key, Clock, X } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import BadgePill from '../../components/BadgePill';
import SearchBar from '../../components/SearchBar';
import { supabase } from '../../../lib/supabaseClient';
import type { Profile, UserRole } from '../../../types';

const roleLabels: Record<string, string> = {
  super_admin: 'Super Admin',
  content_manager: 'Content Manager',
  patient_records_manager: 'Records Manager',
  front_desk_officer: 'Front Desk',
  read_only_auditor: 'Auditor',
};

const adminRoleOptions = Object.keys(roleLabels) as UserRole[];

interface InviteForm {
  full_name: string;
  email: string;
  phone: string;
  admin_role: UserRole;
}

const emptyForm: InviteForm = { full_name: '', email: '', phone: '', admin_role: 'front_desk_officer' };

export default function UserManagement() {
  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const [showInviteModal, setShowInviteModal] = useState(false);
  const [form, setForm] = useState<InviteForm>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  async function loadUsers() {
    setLoading(true);
    setLoadError(null);
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .in('role', adminRoleOptions)
      .order('created_at', { ascending: false });

    if (error) setLoadError(error.message);
    else setUsers(data as Profile[]);
    setLoading(false);
  }

  useEffect(() => {
    loadUsers();
  }, []);

  const filtered = users.filter(u =>
    u.full_name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  function fmtDate(iso: string) {
    return new Date(iso).toLocaleDateString('en-GH', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  async function handleInvite(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);

    const { error } = await supabase.functions.invoke('admin-create-staff', {
      body: {
        full_name: form.full_name,
        email: form.email,
        phone: form.phone || undefined,
        admin_role: form.admin_role,
      },
    });

    setSubmitting(false);
    if (error) {
      setFormError(error.message);
      return;
    }

    setShowInviteModal(false);
    setForm(emptyForm);
    loadUsers();
  }

  async function changeRole(u: Profile, role: UserRole) {
    const { error } = await supabase.from('profiles').update({ role }).eq('id', u.id);
    if (error) alert(`Could not change role: ${error.message}`);
    else loadUsers();
  }

  async function toggleSuspend(u: Profile) {
    const nextStatus = u.status === 'active' ? 'suspended' : 'active';
    const { error } = await supabase.from('profiles').update({ status: nextStatus }).eq('id', u.id);
    if (error) alert(`Could not update status: ${error.message}`);
    else loadUsers();
  }

  async function resetPassword(u: Profile) {
    const { error } = await supabase.auth.resetPasswordForEmail(u.email);
    if (error) alert(`Failed to send reset email: ${error.message}`);
    else alert(`Password reset email sent to ${u.email}`);
  }

  return (
    <div className="max-w-[1100px]">
      <PageHeader
        title="User Management"
        subtitle="Manage admin accounts and role-based access"
        icon={Shield}
        actions={
          <button
            onClick={() => setShowInviteModal(true)}
            className="flex items-center gap-2 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors shadow-sm"
          >
            <UserPlus size={16} />
            Invite User
          </button>
        }
      />

      {loadError && (
        <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          Failed to load users: {loadError}
        </div>
      )}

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
                      {u.full_name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{u.full_name}</p>
                      <p className="text-[11px] text-gray-400">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <select
                    value={u.role}
                    onChange={e => changeRole(u, e.target.value as UserRole)}
                    className="text-xs border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 bg-white text-gray-700"
                  >
                    {adminRoleOptions.map(r => <option key={r} value={r}>{roleLabels[r]}</option>)}
                  </select>
                </td>
                <td className="px-5 py-3.5"><BadgePill status={u.status} /></td>
                <td className="px-5 py-3.5 text-sm text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <Clock size={12} />
                    {fmtDate(u.created_at)}
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => resetPassword(u)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                      title="Send password reset email"
                    >
                      <Key size={15} />
                    </button>
                    <button
                      onClick={() => toggleSuspend(u)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title={u.status === 'active' ? 'Suspend user' : 'Reactivate user'}
                    >
                      {u.status === 'active' ? <UserX size={15} /> : <CheckCircle2 size={15} />}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!loading && filtered.length === 0 && (
          <div className="py-12 text-center">
            <Shield size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-500">No admin users found</p>
          </div>
        )}

        <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>{filtered.length} admin users registered</span>
          <span className="text-gray-400">
            Active: {users.filter(u => u.status === 'active').length} · Suspended: {users.filter(u => u.status === 'suspended').length}
          </span>
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-900">Invite Admin User</h3>
              <button onClick={() => setShowInviteModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleInvite} className="p-6 space-y-4">
              {formError && (
                <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{formError}</div>
              )}

              <p className="text-xs text-gray-500 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
                An invite email is sent to this address so the user can set their own password.
              </p>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-gray-600">Full name *</span>
                <input required value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} className={inputCls} />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-gray-600">Email *</span>
                <input type="email" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className={inputCls} />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-gray-600">Phone</span>
                <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className={inputCls} />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-gray-600">Role *</span>
                <select value={form.admin_role} onChange={e => setForm(f => ({ ...f, admin_role: e.target.value as UserRole }))} className={inputCls}>
                  {adminRoleOptions.map(r => <option key={r} value={r}>{roleLabels[r]}</option>)}
                </select>
              </label>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowInviteModal(false)} className="px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 rounded-xl">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2.5 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold rounded-xl transition-colors disabled:opacity-50"
                >
                  {submitting ? 'Sending invite…' : 'Send Invite'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const inputCls = 'w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 focus:border-[#D6001C] bg-white';
