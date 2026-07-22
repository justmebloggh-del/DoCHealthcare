import React, { useEffect, useState } from 'react';
import { User, Plus, Edit2, FileText, Eye, Phone, Mail, X, Link2, Upload, Download, Stethoscope } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import BadgePill from '../../components/BadgePill';
import SearchBar from '../../components/SearchBar';
import { supabase } from '../../../lib/supabaseClient';
import type { DocumentCategory, MedicalRecordType, PatientDocument, PatientRecord, MedicalRecord, StaffProfile, Profile } from '../../../types';

const statuses = ['All', 'active', 'inactive'];
const tabs = ['Patient Records', 'Portal Accounts', 'Medical Documents'] as const;
type Tab = typeof tabs[number];

const recordTypeLabels: Record<MedicalRecordType, string> = {
  note: 'Note',
  diagnosis: 'Diagnosis',
  prescription: 'Prescription',
  lab_result: 'Lab Result',
  vitals: 'Vitals',
};

const documentCategoryLabels: Record<DocumentCategory, string> = {
  lab_result: 'Lab Result',
  prescription: 'Prescription',
  scan: 'Scan',
  report: 'Report',
  general: 'General',
};

const inputCls = 'w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 focus:border-[#D6001C] bg-white';

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-semibold text-gray-600">{label}{required && <span className="text-[#D6001C]"> *</span>}</span>
      {children}
    </label>
  );
}

function age(dob: string | null) {
  if (!dob) return '—';
  return `${new Date().getFullYear() - new Date(dob).getFullYear()} yrs`;
}

const emptyPatientForm = {
  full_name: '', date_of_birth: '', gender: '', phone: '', email: '', address: '',
  emergency_contact_name: '', emergency_contact_phone: '', blood_group: '', assigned_doctor_id: '', assigned_nurse_id: '',
};

export default function PatientManagement() {
  const [patients, setPatients] = useState<PatientRecord[]>([]);
  const [doctors, setDoctors] = useState<StaffProfile[]>([]);
  const [nurses, setNurses] = useState<StaffProfile[]>([]);
  const [documents, setDocuments] = useState<(PatientDocument & { patient?: PatientRecord })[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [activeTab, setActiveTab] = useState<Tab>('Patient Records');

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingPatient, setEditingPatient] = useState<PatientRecord | null>(null);
  const [form, setForm] = useState(emptyPatientForm);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [viewingPatient, setViewingPatient] = useState<PatientRecord | null>(null);

  async function loadData() {
    setLoading(true);
    setLoadError(null);

    const [patientsRes, doctorsRes, nursesRes, documentsRes] = await Promise.all([
      supabase
        .from('patients')
        .select('*, assigned_doctor:staff_profiles!patients_assigned_doctor_id_fkey(*, profile:profiles!staff_profiles_id_fkey(*)), assigned_nurse:staff_profiles!patients_assigned_nurse_id_fkey(*, profile:profiles!staff_profiles_id_fkey(*))')
        .order('created_at', { ascending: false }),
      supabase
        .from('staff_profiles')
        .select('*, profile:profiles!staff_profiles_id_fkey(*)')
        .eq('staff_category', 'doctor'),
      supabase
        .from('staff_profiles')
        .select('*, profile:profiles!staff_profiles_id_fkey(*)')
        .eq('staff_category', 'nurse'),
      supabase
        .from('documents')
        .select('*, patient:patients(*)')
        .order('created_at', { ascending: false })
        .limit(200),
    ]);

    if (patientsRes.error) setLoadError(patientsRes.error.message);
    else setPatients(patientsRes.data as unknown as PatientRecord[]);

    if (!doctorsRes.error) setDoctors(doctorsRes.data as unknown as StaffProfile[]);
    if (!nursesRes.error) setNurses(nursesRes.data as unknown as StaffProfile[]);
    if (!documentsRes.error) setDocuments(documentsRes.data as unknown as (PatientDocument & { patient?: PatientRecord })[]);

    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  const filtered = patients.filter(p => {
    const matchSearch = p.full_name.toLowerCase().includes(search.toLowerCase()) || p.patient_number.toLowerCase().includes(search.toLowerCase());
    const matchStatus = status === 'All' || p.status === status;
    return matchSearch && matchStatus;
  });

  function openAdd() {
    setForm(emptyPatientForm);
    setEditingPatient(null);
    setFormError(null);
    setShowAddModal(true);
  }

  function openEdit(p: PatientRecord) {
    setForm({
      full_name: p.full_name,
      date_of_birth: p.date_of_birth ?? '',
      gender: p.gender ?? '',
      phone: p.phone ?? '',
      email: p.email ?? '',
      address: p.address ?? '',
      emergency_contact_name: p.emergency_contact_name ?? '',
      emergency_contact_phone: p.emergency_contact_phone ?? '',
      blood_group: p.blood_group ?? '',
      assigned_doctor_id: p.assigned_doctor_id ?? '',
      assigned_nurse_id: p.assigned_nurse_id ?? '',
    });
    setEditingPatient(p);
    setFormError(null);
    setShowAddModal(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);

    const payload = {
      full_name: form.full_name,
      date_of_birth: form.date_of_birth || null,
      gender: form.gender || null,
      phone: form.phone || null,
      email: form.email || null,
      address: form.address || null,
      emergency_contact_name: form.emergency_contact_name || null,
      emergency_contact_phone: form.emergency_contact_phone || null,
      blood_group: form.blood_group || null,
      assigned_doctor_id: form.assigned_doctor_id || null,
      assigned_nurse_id: form.assigned_nurse_id || null,
    };

    const { error } = editingPatient
      ? await supabase.from('patients').update(payload).eq('id', editingPatient.id)
      : await supabase.from('patients').insert(payload);

    setSubmitting(false);
    if (error) {
      setFormError(error.message);
      return;
    }
    setShowAddModal(false);
    loadData();
  }

  const unassignedCount = patients.filter(p => !p.assigned_doctor_id).length;
  const linkedCount = patients.filter(p => p.profile_id).length;

  return (
    <div className="max-w-[1200px]">
      <PageHeader
        title="Patient Management"
        subtitle={loading ? 'Loading…' : `${patients.length} patient records`}
        icon={User}
        actions={
          <button onClick={openAdd} className="flex items-center gap-2 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors shadow-sm">
            <Plus size={16} />
            Add Patient
          </button>
        }
      />

      {loadError && (
        <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          Failed to load patients: {loadError}
        </div>
      )}

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Patients', count: patients.length, cls: 'border-[#D6001C]/20 bg-red-50/30' },
          { label: 'Active', count: patients.filter(p => p.status === 'active').length, cls: 'border-green-200 bg-green-50' },
          { label: 'Unassigned Doctor', count: unassignedCount, cls: 'border-amber-200 bg-amber-50' },
        ].map(s => (
          <div key={s.label} className={`border rounded-xl p-4 ${s.cls}`}>
            <p className="text-2xl font-bold text-gray-900">{s.count}</p>
            <p className="text-xs text-gray-500 mt-0.5 font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 border-b border-gray-200">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-semibold transition-colors border-b-2 -mb-px ${
              activeTab === tab ? 'border-[#D6001C] text-[#D6001C]' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Patient Records' && (
        <>
          <div className="flex flex-wrap gap-3 mb-4">
            <SearchBar value={search} onChange={setSearch} placeholder="Search name or patient number…" className="w-72" />
            <select value={status} onChange={e => setStatus(e.target.value)} className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 bg-white text-gray-700">
              {statuses.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-[11px] text-gray-500 uppercase tracking-wider">
                  <th className="text-left px-5 py-3 font-semibold">Patient</th>
                  <th className="text-left px-5 py-3 font-semibold">Age</th>
                  <th className="text-left px-5 py-3 font-semibold">Contact</th>
                  <th className="text-left px-5 py-3 font-semibold">Assigned Doctor</th>
                  <th className="text-left px-5 py-3 font-semibold">Status</th>
                  <th className="text-right px-5 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-sm shrink-0">
                          {p.full_name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{p.full_name}</p>
                          <p className="text-[11px] text-gray-400">{p.patient_number}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-700">{age(p.date_of_birth)}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex flex-col gap-0.5">
                        {p.phone && <a href={`tel:${p.phone}`} className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-[#D6001C]"><Phone size={11} />{p.phone}</a>}
                        {p.email && <a href={`mailto:${p.email}`} className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-[#D6001C]"><Mail size={11} />{p.email}</a>}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-700">
                      {p.assigned_doctor?.profile?.full_name ?? <span className="text-gray-400">Unassigned</span>}
                    </td>
                    <td className="px-5 py-3.5"><BadgePill status={p.status} /></td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setViewingPatient(p)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors" title="View"><Eye size={15} /></button>
                        <button onClick={() => openEdit(p)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#D6001C] hover:bg-red-50 transition-colors" title="Edit"><Edit2 size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {!loading && filtered.length === 0 && (
              <div className="py-12 text-center">
                <User size={32} className="text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500">No patients found</p>
              </div>
            )}

            <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
              <span>Showing {filtered.length} of {patients.length} patients</span>
            </div>
          </div>
        </>
      )}

      {activeTab === 'Portal Accounts' && (
        <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 text-xs text-gray-500">
            {linkedCount} of {patients.length} patients have a linked portal login
          </div>
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-[11px] text-gray-500 uppercase tracking-wider">
                <th className="text-left px-5 py-3 font-semibold">Patient</th>
                <th className="text-left px-5 py-3 font-semibold">Email on File</th>
                <th className="text-left px-5 py-3 font-semibold">Portal Account</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {patients.map(p => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <p className="text-sm font-semibold text-gray-900">{p.full_name}</p>
                    <p className="text-[11px] text-gray-400">{p.patient_number}</p>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-gray-600">{p.email || '—'}</td>
                  <td className="px-5 py-3.5">
                    {p.profile_id ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full">
                        <Link2 size={11} /> Linked
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400">Not linked — patient registers at /portal/register, then link here once built</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'Medical Documents' && (
        <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-[11px] text-gray-500 uppercase tracking-wider">
                <th className="text-left px-5 py-3 font-semibold">File</th>
                <th className="text-left px-5 py-3 font-semibold">Patient</th>
                <th className="text-left px-5 py-3 font-semibold">Category</th>
                <th className="text-left px-5 py-3 font-semibold">Uploaded</th>
                <th className="text-right px-5 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {documents.map(d => (
                <tr key={d.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5 text-sm text-gray-800 flex items-center gap-2"><FileText size={14} className="text-gray-400" />{d.file_name}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-600">{d.patient?.full_name ?? '—'}</td>
                  <td className="px-5 py-3.5"><span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full font-medium">{documentCategoryLabels[d.category]}</span></td>
                  <td className="px-5 py-3.5 text-xs text-gray-500">{new Date(d.created_at).toLocaleDateString()}</td>
                  <td className="px-5 py-3.5 text-right">
                    <DownloadButton path={d.storage_path} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {documents.length === 0 && (
            <div className="py-12 text-center">
              <FileText size={32} className="text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-500">No documents uploaded yet</p>
            </div>
          )}
        </div>
      )}

      {/* Add/Edit Patient Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-900">{editingPatient ? 'Edit Patient' : 'Add Patient'}</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {formError && <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{formError}</div>}

              <Field label="Full name" required>
                <input required value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} className={inputCls} />
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Date of birth">
                  <input type="date" value={form.date_of_birth} onChange={e => setForm(f => ({ ...f, date_of_birth: e.target.value }))} className={inputCls} />
                </Field>
                <Field label="Gender">
                  <select value={form.gender} onChange={e => setForm(f => ({ ...f, gender: e.target.value }))} className={inputCls}>
                    <option value="">—</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Phone">
                  <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className={inputCls} />
                </Field>
                <Field label="Email">
                  <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className={inputCls} />
                </Field>
              </div>

              <Field label="Address">
                <input value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} className={inputCls} />
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Emergency contact name">
                  <input value={form.emergency_contact_name} onChange={e => setForm(f => ({ ...f, emergency_contact_name: e.target.value }))} className={inputCls} />
                </Field>
                <Field label="Emergency contact phone">
                  <input value={form.emergency_contact_phone} onChange={e => setForm(f => ({ ...f, emergency_contact_phone: e.target.value }))} className={inputCls} />
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Blood group">
                  <input value={form.blood_group} onChange={e => setForm(f => ({ ...f, blood_group: e.target.value }))} className={inputCls} placeholder="e.g. O+" />
                </Field>
                <Field label="Assigned doctor">
                  <select value={form.assigned_doctor_id} onChange={e => setForm(f => ({ ...f, assigned_doctor_id: e.target.value }))} className={inputCls}>
                    <option value="">— None —</option>
                    {doctors.map(d => <option key={d.id} value={d.id}>{d.profile?.full_name}</option>)}
                  </select>
                </Field>
              </div>

              <Field label="Assigned nurse">
                <select value={form.assigned_nurse_id} onChange={e => setForm(f => ({ ...f, assigned_nurse_id: e.target.value }))} className={inputCls}>
                  <option value="">— None —</option>
                  {nurses.map(n => <option key={n.id} value={n.id}>{n.profile?.full_name}</option>)}
                </select>
              </Field>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 rounded-xl">Cancel</button>
                <button type="submit" disabled={submitting} className="px-4 py-2.5 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold rounded-xl transition-colors disabled:opacity-50">
                  {submitting ? 'Saving…' : editingPatient ? 'Save Changes' : 'Add Patient'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Patient Drawer */}
      {viewingPatient && (
        <PatientDetailDrawer
          patient={viewingPatient}
          onClose={() => setViewingPatient(null)}
          onChanged={loadData}
        />
      )}
    </div>
  );
}

function DownloadButton({ path }: { path: string }) {
  const [loading, setLoading] = useState(false);

  async function handleDownload() {
    setLoading(true);
    const { data, error } = await supabase.storage.from('patient-documents').createSignedUrl(path, 60);
    setLoading(false);
    if (error || !data) {
      alert(`Could not generate download link: ${error?.message}`);
      return;
    }
    window.open(data.signedUrl, '_blank');
  }

  return (
    <button onClick={handleDownload} disabled={loading} className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors disabled:opacity-50" title="Download">
      <Download size={15} />
    </button>
  );
}

function PatientDetailDrawer({ patient, onClose, onChanged }: { patient: PatientRecord; onClose: () => void; onChanged: () => void }) {
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [docs, setDocs] = useState<PatientDocument[]>([]);
  const [loading, setLoading] = useState(true);

  const [noteType, setNoteType] = useState<MedicalRecordType>('note');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [savingNote, setSavingNote] = useState(false);

  const [uploadCategory, setUploadCategory] = useState<DocumentCategory>('general');
  const [uploading, setUploading] = useState(false);

  async function load() {
    setLoading(true);
    const [recordsRes, docsRes] = await Promise.all([
      supabase.from('medical_records').select('*, recorder:profiles!medical_records_recorded_by_fkey(*)').eq('patient_id', patient.id).order('created_at', { ascending: false }),
      supabase.from('documents').select('*').eq('patient_id', patient.id).order('created_at', { ascending: false }),
    ]);
    if (!recordsRes.error) setRecords(recordsRes.data as unknown as MedicalRecord[]);
    if (!docsRes.error) setDocs(docsRes.data as unknown as PatientDocument[]);
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [patient.id]);

  async function addNote(e: React.FormEvent) {
    e.preventDefault();
    if (!noteTitle.trim()) return;
    setSavingNote(true);
    const { error } = await supabase.from('medical_records').insert({
      patient_id: patient.id,
      record_type: noteType,
      title: noteTitle,
      content: noteContent || null,
    });
    setSavingNote(false);
    if (error) {
      alert(`Could not add record: ${error.message}`);
      return;
    }
    setNoteTitle('');
    setNoteContent('');
    load();
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);

    const path = `${patient.id}/${crypto.randomUUID()}-${file.name}`;
    const { error: uploadErr } = await supabase.storage.from('patient-documents').upload(path, file);
    if (uploadErr) {
      setUploading(false);
      alert(`Upload failed: ${uploadErr.message}`);
      return;
    }

    const { error: insertErr } = await supabase.from('documents').insert({
      patient_id: patient.id,
      file_name: file.name,
      storage_path: path,
      file_type: file.type || null,
      category: uploadCategory,
    });
    setUploading(false);
    if (insertErr) {
      alert(`Could not save document record: ${insertErr.message}`);
      return;
    }
    e.target.value = '';
    load();
    onChanged();
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white w-full max-w-xl h-full overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white flex items-center justify-between px-6 py-4 border-b border-gray-100 z-10">
          <div>
            <h3 className="text-base font-bold text-gray-900">{patient.full_name}</h3>
            <p className="text-xs text-gray-400">{patient.patient_number}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
        </div>

        <div className="p-6 space-y-8">
          {/* Demographics */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <Info label="Age" value={age(patient.date_of_birth)} />
            <Info label="Gender" value={patient.gender ?? '—'} />
            <Info label="Phone" value={patient.phone ?? '—'} />
            <Info label="Email" value={patient.email ?? '—'} />
            <Info label="Blood group" value={patient.blood_group ?? '—'} />
            <Info label="Assigned doctor" value={patient.assigned_doctor?.profile?.full_name ?? 'Unassigned'} />
            <Info label="Assigned nurse" value={patient.assigned_nurse?.profile?.full_name ?? 'Unassigned'} />
            <Info label="Emergency contact" value={patient.emergency_contact_name ?? '—'} />
            <Info label="Emergency phone" value={patient.emergency_contact_phone ?? '—'} />
          </div>

          {/* Medical records */}
          <div>
            <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3 flex items-center gap-2"><Stethoscope size={14} /> Medical Records</h4>

            <form onSubmit={addNote} className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3 mb-4">
              <div className="grid grid-cols-2 gap-3">
                <select value={noteType} onChange={e => setNoteType(e.target.value as MedicalRecordType)} className={inputCls}>
                  {Object.entries(recordTypeLabels).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
                <input required value={noteTitle} onChange={e => setNoteTitle(e.target.value)} placeholder="Title" className={inputCls} />
              </div>
              <textarea value={noteContent} onChange={e => setNoteContent(e.target.value)} placeholder="Details…" rows={2} className={inputCls} />
              <button type="submit" disabled={savingNote} className="text-xs font-bold text-white bg-[#D6001C] hover:bg-[#b91c1c] px-3 py-2 rounded-lg disabled:opacity-50">
                {savingNote ? 'Saving…' : 'Add Record'}
              </button>
            </form>

            <div className="space-y-2">
              {records.map(r => (
                <div key={r.id} className="border border-gray-100 rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-800">{r.title}</span>
                    <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">{recordTypeLabels[r.record_type]}</span>
                  </div>
                  {r.content && <p className="text-xs text-gray-600 mt-1">{r.content}</p>}
                  <p className="text-[10px] text-gray-400 mt-1">{new Date(r.created_at).toLocaleString()} · {r.recorder?.full_name ?? 'Unknown'}</p>
                </div>
              ))}
              {!loading && records.length === 0 && <p className="text-xs text-gray-400">No medical records yet.</p>}
            </div>
          </div>

          {/* Documents */}
          <div>
            <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3 flex items-center gap-2"><FileText size={14} /> Documents</h4>

            <div className="flex items-center gap-2 mb-4">
              <select value={uploadCategory} onChange={e => setUploadCategory(e.target.value as DocumentCategory)} className={inputCls + ' w-40'}>
                {Object.entries(documentCategoryLabels).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
              <label className="flex items-center gap-1.5 text-xs font-bold text-white bg-[#D6001C] hover:bg-[#b91c1c] px-3 py-2 rounded-lg cursor-pointer">
                <Upload size={13} />
                {uploading ? 'Uploading…' : 'Upload File'}
                <input type="file" className="hidden" onChange={handleUpload} disabled={uploading} />
              </label>
            </div>

            <div className="space-y-2">
              {docs.map(d => (
                <div key={d.id} className="flex items-center justify-between border border-gray-100 rounded-lg p-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText size={14} className="text-gray-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-gray-800 truncate">{d.file_name}</p>
                      <p className="text-[10px] text-gray-400">{documentCategoryLabels[d.category]} · {new Date(d.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <DownloadButton path={d.storage_path} />
                </div>
              ))}
              {!loading && docs.length === 0 && <p className="text-xs text-gray-400">No documents uploaded yet.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] uppercase font-bold text-gray-400">{label}</p>
      <p className="text-gray-800">{value}</p>
    </div>
  );
}
