import React, { useEffect, useState } from 'react';
import { Users, Plus, Edit2, Trash2, X, Upload, User, EyeOff } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import SearchBar from '../../components/SearchBar';
import { supabase } from '../../../lib/supabaseClient';
import type { Campus, TeamMember } from '../../../types';

const inputCls = 'w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 focus:border-[#D6001C] bg-white';
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const ACCEPTED_TYPES = ['image/jpeg', 'image/png'];

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-semibold text-gray-600">{label}{required && <span className="text-[#D6001C]"> *</span>}</span>
      {children}
    </label>
  );
}

function photoUrl(path: string | null) {
  if (!path) return null;
  return supabase.storage.from('team-photos').getPublicUrl(path).data.publicUrl;
}

const emptyForm = {
  id: '',
  full_name: '',
  specialty: '',
  qualification: '',
  bio: '',
  availability: [] as string[],
  time_slot: '',
  experience_years: '',
  campus_id: '',
  is_active: true,
  display_order: 0,
};

export default function TeamManagement() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [campuses, setCampuses] = useState<Campus[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  async function loadData() {
    setLoading(true);
    setLoadError(null);
    const [membersRes, campusesRes] = await Promise.all([
      supabase.from('team_members').select('*, campus:campuses(*)').order('display_order'),
      supabase.from('campuses').select('*').order('display_order'),
    ]);
    if (membersRes.error) setLoadError(membersRes.error.message);
    else setMembers(membersRes.data as unknown as TeamMember[]);
    if (!campusesRes.error) setCampuses(campusesRes.data as Campus[]);
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  const filtered = members.filter(m =>
    m.full_name.toLowerCase().includes(search.toLowerCase()) || m.specialty.toLowerCase().includes(search.toLowerCase())
  );

  function openAdd() {
    setForm({ ...emptyForm, id: crypto.randomUUID() });
    setEditing(null);
    setPhotoFile(null);
    setPhotoPreview(null);
    setFormError(null);
    setShowModal(true);
  }

  function openEdit(m: TeamMember) {
    setForm({
      id: m.id,
      full_name: m.full_name,
      specialty: m.specialty,
      qualification: m.qualification ?? '',
      bio: m.bio ?? '',
      availability: m.availability,
      time_slot: m.time_slot ?? '',
      experience_years: m.experience_years?.toString() ?? '',
      campus_id: m.campus_id ?? '',
      is_active: m.is_active,
      display_order: m.display_order,
    });
    setEditing(m);
    setPhotoFile(null);
    setPhotoPreview(photoUrl(m.photo_path));
    setFormError(null);
    setShowModal(true);
  }

  function handlePhotoSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setFormError('Only JPG and PNG images are allowed.');
      e.target.value = '';
      return;
    }
    setFormError(null);
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  }

  function toggleDay(day: string) {
    setForm(f => ({
      ...f,
      availability: f.availability.includes(day) ? f.availability.filter(d => d !== day) : [...f.availability, day],
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);

    let photo_path = editing?.photo_path ?? null;

    if (photoFile) {
      const path = `${form.id}/${crypto.randomUUID()}-${photoFile.name}`;
      const { error: uploadErr } = await supabase.storage.from('team-photos').upload(path, photoFile);
      if (uploadErr) {
        setSubmitting(false);
        setFormError(`Photo upload failed: ${uploadErr.message}`);
        return;
      }
      photo_path = path;
    }

    const payload = {
      id: form.id,
      full_name: form.full_name,
      specialty: form.specialty,
      qualification: form.qualification || null,
      bio: form.bio || null,
      availability: form.availability,
      time_slot: form.time_slot || null,
      experience_years: form.experience_years ? Number(form.experience_years) : null,
      campus_id: form.campus_id || null,
      is_active: form.is_active,
      display_order: form.display_order,
      photo_path,
    };

    const { error } = editing
      ? await supabase.from('team_members').update(payload).eq('id', editing.id)
      : await supabase.from('team_members').insert(payload);

    setSubmitting(false);
    if (error) {
      setFormError(error.message);
      return;
    }
    setShowModal(false);
    loadData();
  }

  async function deleteMember(m: TeamMember) {
    if (!confirm(`Remove ${m.full_name} from the team page?`)) return;
    const { error } = await supabase.from('team_members').delete().eq('id', m.id);
    if (error) {
      alert(`Could not delete: ${error.message}`);
      return;
    }
    loadData();
  }

  async function toggleActive(m: TeamMember) {
    const { error } = await supabase.from('team_members').update({ is_active: !m.is_active }).eq('id', m.id);
    if (error) {
      alert(`Could not update: ${error.message}`);
      return;
    }
    loadData();
  }

  return (
    <div className="max-w-[1200px]">
      <PageHeader
        title="Team Management"
        subtitle={loading ? 'Loading…' : `${members.length} team members on the public Team page`}
        icon={Users}
        actions={
          <button onClick={openAdd} className="flex items-center gap-2 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors shadow-sm">
            <Plus size={16} />
            Add Team Member
          </button>
        }
      />

      {loadError && (
        <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          Failed to load team members: {loadError}
        </div>
      )}

      <div className="mb-4">
        <SearchBar value={search} onChange={setSearch} placeholder="Search name or specialty…" className="w-72" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(m => {
          const url = photoUrl(m.photo_path);
          return (
            <div key={m.id} className={`bg-white border rounded-xl overflow-hidden shadow-xs ${m.is_active ? 'border-gray-200' : 'border-gray-200 opacity-60'}`}>
              <div className="h-40 bg-gray-100 flex items-center justify-center relative">
                {url ? (
                  <img src={url} alt={m.full_name} className="w-full h-full object-cover" />
                ) : (
                  <User size={40} className="text-gray-300" />
                )}
                {!m.is_active && (
                  <span className="absolute top-2 right-2 flex items-center gap-1 text-[10px] font-bold bg-gray-900/80 text-white px-2 py-1 rounded-full">
                    <EyeOff size={10} /> Hidden
                  </span>
                )}
              </div>
              <div className="p-4">
                <p className="text-sm font-bold text-gray-900">{m.full_name}</p>
                <p className="text-xs text-[#D6001C] font-semibold mt-0.5">{m.specialty}</p>
                <p className="text-[11px] text-gray-400 mt-1">{m.campus?.name ?? 'No campus assigned'}</p>
                <div className="flex items-center justify-end gap-1 mt-3 pt-3 border-t border-gray-100">
                  <button onClick={() => toggleActive(m)} className="text-[11px] font-semibold text-gray-500 hover:text-gray-800 px-2 py-1 rounded-lg hover:bg-gray-50" title={m.is_active ? 'Hide from public site' : 'Show on public site'}>
                    {m.is_active ? 'Hide' : 'Show'}
                  </button>
                  <button onClick={() => openEdit(m)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#D6001C] hover:bg-red-50 transition-colors" title="Edit">
                    <Edit2 size={15} />
                  </button>
                  <button onClick={() => deleteMember(m)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors" title="Delete">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {!loading && filtered.length === 0 && (
        <div className="bg-white border border-gray-200 rounded-xl py-12 text-center mt-4">
          <Users size={32} className="text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-gray-500">No team members found</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-900">{editing ? 'Edit Team Member' : 'Add Team Member'}</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {formError && <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{formError}</div>}

              {/* Photo */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden shrink-0">
                  {photoPreview ? <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" /> : <User size={24} className="text-gray-300" />}
                </div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-gray-700 border border-gray-200 hover:bg-gray-50 px-3 py-2 rounded-lg cursor-pointer">
                  <Upload size={13} />
                  Upload Photo (JPG/PNG)
                  <input type="file" accept="image/jpeg,image/png" className="hidden" onChange={handlePhotoSelect} />
                </label>
              </div>

              <Field label="Full name" required>
                <input required value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} className={inputCls} />
              </Field>

              <Field label="Specialty" required>
                <input required value={form.specialty} onChange={e => setForm(f => ({ ...f, specialty: e.target.value }))} className={inputCls} placeholder="e.g. Maternity, Gynecology & Obstetrics" />
              </Field>

              <Field label="Qualification">
                <input value={form.qualification} onChange={e => setForm(f => ({ ...f, qualification: e.target.value }))} className={inputCls} placeholder="e.g. MD, Board-Certified OB/GYN" />
              </Field>

              <Field label="Bio">
                <textarea value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))} rows={3} className={inputCls} />
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Time slot">
                  <input value={form.time_slot} onChange={e => setForm(f => ({ ...f, time_slot: e.target.value }))} className={inputCls} placeholder="e.g. 08:00 AM - 04:00 PM" />
                </Field>
                <Field label="Years of experience">
                  <input type="number" min={0} value={form.experience_years} onChange={e => setForm(f => ({ ...f, experience_years: e.target.value }))} className={inputCls} />
                </Field>
              </div>

              <Field label="Campus">
                <select value={form.campus_id} onChange={e => setForm(f => ({ ...f, campus_id: e.target.value }))} className={inputCls}>
                  <option value="">— None —</option>
                  {campuses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </Field>

              <Field label="Available days">
                <div className="flex flex-wrap gap-1.5">
                  {days.map(day => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={`text-[11px] font-semibold px-2.5 py-1.5 rounded-lg border transition-colors ${
                        form.availability.includes(day) ? 'bg-[#D6001C] border-[#D6001C] text-white' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {day.slice(0, 3)}
                    </button>
                  ))}
                </div>
              </Field>

              <label className="flex items-center gap-2">
                <input type="checkbox" checked={form.is_active} onChange={e => setForm(f => ({ ...f, is_active: e.target.checked }))} className="rounded" />
                <span className="text-xs font-semibold text-gray-600">Visible on public Team page</span>
              </label>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 rounded-xl">Cancel</button>
                <button type="submit" disabled={submitting} className="px-4 py-2.5 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold rounded-xl transition-colors disabled:opacity-50">
                  {submitting ? 'Saving…' : editing ? 'Save Changes' : 'Add Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
