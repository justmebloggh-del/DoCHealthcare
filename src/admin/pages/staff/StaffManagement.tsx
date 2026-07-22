import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Plus, Trash2, Phone, Mail, UserSquare2, X, Ban, CheckCircle2 } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import BadgePill from '../../components/BadgePill';
import SearchBar from '../../components/SearchBar';
import { supabase } from '../../../lib/supabaseClient';
import type { StaffCategory, StaffDepartment, StaffProfile, UserRole } from '../../../types';

const categoryLabels: Record<StaffCategory, string> = {
  doctor: 'Doctor',
  nurse: 'Nurse',
  pharmacist: 'Pharmacist',
  lab_technician: 'Lab Technician',
  radiologist: 'Radiologist',
  receptionist: 'Receptionist',
  account_officer: 'Account Officer',
  hr_personnel: 'HR Personnel',
  management: 'Management',
  other: 'Other',
};

const staffCategories = Object.keys(categoryLabels) as StaffCategory[];

const adminRoles: { value: UserRole; label: string }[] = [
  { value: 'patient', label: 'None (staff portal only, once built)' },
  { value: 'content_manager', label: 'Content Manager' },
  { value: 'patient_records_manager', label: 'Records Manager' },
  { value: 'front_desk_officer', label: 'Front Desk Officer' },
  { value: 'read_only_auditor', label: 'Auditor (read-only)' },
];

interface NewStaffForm {
  full_name: string;
  email: string;
  phone: string;
  employee_id: string;
  department_id: string;
  job_title: string;
  staff_category: StaffCategory;
  admin_role: UserRole;
}

const emptyForm: NewStaffForm = {
  full_name: '',
  email: '',
  phone: '',
  employee_id: '',
  department_id: '',
  job_title: '',
  staff_category: 'other',
  admin_role: 'patient',
};

export default function StaffManagement() {
  const navigate = useNavigate();
  const [staff, setStaff] = useState<StaffProfile[]>([]);
  const [departments, setDepartments] = useState<StaffDepartment[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [activeTab, setActiveTab] = useState<'All' | StaffCategory>('All');

  const [showAddModal, setShowAddModal] = useState(false);
  const [form, setForm] = useState<NewStaffForm>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  async function loadData() {
    setLoading(true);
    setLoadError(null);

    const [staffRes, deptRes] = await Promise.all([
      supabase
        .from('staff_profiles')
        .select('*, profile:profiles!staff_profiles_id_fkey(*), department:departments(*)')
        .order('created_at', { ascending: false }),
      supabase.from('departments').select('*').order('name'),
    ]);

    if (staffRes.error) setLoadError(staffRes.error.message);
    else setStaff(staffRes.data as unknown as StaffProfile[]);

    if (!deptRes.error) setDepartments(deptRes.data as StaffDepartment[]);

    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  const filtered = staff.filter(s => {
    const name = s.profile?.full_name ?? '';
    const matchSearch =
      name.toLowerCase().includes(search.toLowerCase()) ||
      s.job_title.toLowerCase().includes(search.toLowerCase());
    const matchDept = department === 'All' || s.department?.name === department;
    const matchTab = activeTab === 'All' || s.staff_category === activeTab;
    return matchSearch && matchDept && matchTab;
  });

  async function handleAddStaff(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);

    const { error } = await supabase.functions.invoke('admin-create-staff', {
      body: {
        full_name: form.full_name,
        email: form.email,
        phone: form.phone || undefined,
        employee_id: form.employee_id,
        department_id: form.department_id || undefined,
        job_title: form.job_title,
        staff_category: form.staff_category,
        admin_role: form.admin_role,
      },
    });

    setSubmitting(false);
    if (error) {
      setFormError(error.message);
      return;
    }

    setShowAddModal(false);
    setForm(emptyForm);
    loadData();
  }

  async function toggleStatus(s: StaffProfile) {
    const nextStatus = s.profile?.status === 'active' ? 'suspended' : 'active';
    const { error } = await supabase.from('profiles').update({ status: nextStatus }).eq('id', s.id);
    if (error) alert(`Could not update status: ${error.message}`);
    else loadData();
  }

  async function removeFromStaff(s: StaffProfile) {
    if (!confirm(`Remove ${s.profile?.full_name ?? 'this person'} from the staff directory? Their account is not deleted.`)) return;
    const { error } = await supabase.from('staff_profiles').delete().eq('id', s.id);
    if (error) alert(`Could not remove staff member: ${error.message}`);
    else loadData();
  }

  const departmentNames = ['All', ...departments.map(d => d.name)];
  const tabs: { id: 'All' | StaffCategory; label: string }[] = [
    { id: 'All', label: 'All Staff' },
    { id: 'doctor', label: 'Doctors' },
    { id: 'nurse', label: 'Nurses' },
  ];

  return (
    <div className="max-w-[1200px]">
      <PageHeader
        title="Staff Management"
        subtitle={loading ? 'Loading…' : `${staff.length} staff members registered`}
        icon={Users}
        actions={
          <>
            <button
              onClick={() => navigate('/admin/team')}
              className="flex items-center gap-2 text-sm border border-gray-200 text-gray-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-gray-50 bg-white transition-colors"
            >
              <UserSquare2 size={16} />
              Manage Team Display
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors shadow-sm"
            >
              <Plus size={16} />
              Add Staff
            </button>
          </>
        }
      />

      {loadError && (
        <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          Failed to load staff: {loadError}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 mb-5 border-b border-gray-200">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 text-sm font-semibold transition-colors border-b-2 -mb-px ${
              activeTab === tab.id
                ? 'border-[#D6001C] text-[#D6001C]'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <SearchBar value={search} onChange={setSearch} placeholder="Search name or job title…" className="w-72" />
        <select
          value={department}
          onChange={e => setDepartment(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 bg-white text-gray-700"
        >
          {departmentNames.map(d => <option key={d}>{d}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-[11px] text-gray-500 uppercase tracking-wider">
              <th className="text-left px-5 py-3 font-semibold">Staff Member</th>
              <th className="text-left px-5 py-3 font-semibold">Job Title</th>
              <th className="text-left px-5 py-3 font-semibold">Department</th>
              <th className="text-left px-5 py-3 font-semibold">Status</th>
              <th className="text-left px-5 py-3 font-semibold">Contact</th>
              <th className="text-right px-5 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(s => (
              <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#D6001C]/10 flex items-center justify-center text-[#D6001C] font-bold text-sm shrink-0">
                      {(s.profile?.full_name ?? '?').charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{s.profile?.full_name}</p>
                      <p className="text-[11px] text-gray-400">{s.employee_id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm text-gray-700">
                  {s.job_title}
                  <span className="block text-[10px] text-gray-400 uppercase tracking-wide">{categoryLabels[s.staff_category]}</span>
                </td>
                <td className="px-5 py-3.5">
                  {s.department?.name && (
                    <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full font-medium">{s.department.name}</span>
                  )}
                </td>
                <td className="px-5 py-3.5"><BadgePill status={s.profile?.status ?? 'active'} /></td>
                <td className="px-5 py-3.5">
                  <div className="flex flex-col gap-0.5">
                    {s.profile?.phone && (
                      <a href={`tel:${s.profile.phone}`} className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-[#D6001C]">
                        <Phone size={11} />{s.profile.phone}
                      </a>
                    )}
                    <a href={`mailto:${s.profile?.email}`} className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-[#D6001C]">
                      <Mail size={11} />{s.profile?.email}
                    </a>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => toggleStatus(s)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                      title={s.profile?.status === 'active' ? 'Suspend' : 'Activate'}
                    >
                      {s.profile?.status === 'active' ? <Ban size={15} /> : <CheckCircle2 size={15} />}
                    </button>
                    <button
                      onClick={() => removeFromStaff(s)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Remove from staff directory"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!loading && filtered.length === 0 && (
          <div className="py-12 text-center">
            <Users size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-500">No staff members found</p>
          </div>
        )}

        <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>Showing {filtered.length} of {staff.length} staff members</span>
          <span className="text-gray-400">
            Active: {staff.filter(s => s.profile?.status === 'active').length} · Suspended: {staff.filter(s => s.profile?.status === 'suspended').length}
          </span>
        </div>
      </div>

      {/* Add Staff Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-900">Add Staff Member</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddStaff} className="p-6 space-y-4">
              {formError && (
                <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{formError}</div>
              )}

              <p className="text-xs text-gray-500 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
                An invite email is sent to this address so the staff member can set their own password. No password is generated here.
              </p>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Full name" required>
                  <input required value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} className={inputCls} />
                </Field>
                <Field label="Employee ID" required>
                  <input required value={form.employee_id} onChange={e => setForm(f => ({ ...f, employee_id: e.target.value }))} className={inputCls} />
                </Field>
              </div>

              <Field label="Email" required>
                <input type="email" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className={inputCls} />
              </Field>

              <Field label="Phone">
                <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className={inputCls} />
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Job title" required>
                  <input required value={form.job_title} onChange={e => setForm(f => ({ ...f, job_title: e.target.value }))} className={inputCls} />
                </Field>
                <Field label="Staff category" required>
                  <select value={form.staff_category} onChange={e => setForm(f => ({ ...f, staff_category: e.target.value as StaffCategory }))} className={inputCls}>
                    {staffCategories.map(c => <option key={c} value={c}>{categoryLabels[c]}</option>)}
                  </select>
                </Field>
              </div>

              <Field label="Department">
                <select value={form.department_id} onChange={e => setForm(f => ({ ...f, department_id: e.target.value }))} className={inputCls}>
                  <option value="">— None —</option>
                  {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
              </Field>

              <Field label="Admin dashboard access">
                <select value={form.admin_role} onChange={e => setForm(f => ({ ...f, admin_role: e.target.value as UserRole }))} className={inputCls}>
                  {adminRoles.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                </select>
              </Field>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 rounded-xl">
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

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-semibold text-gray-600">{label}{required && <span className="text-[#D6001C]"> *</span>}</span>
      {children}
    </label>
  );
}
