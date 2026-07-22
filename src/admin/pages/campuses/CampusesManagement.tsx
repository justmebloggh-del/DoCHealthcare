import React, { useEffect, useState } from 'react';
import { MapPin, Plus, Edit2, Trash2, X, Phone } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import { supabase } from '../../../lib/supabaseClient';
import type { Campus } from '../../../types';

const inputCls = 'w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 focus:border-[#D6001C] bg-white';

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-semibold text-gray-600">{label}{required && <span className="text-[#D6001C]"> *</span>}</span>
      {children}
    </label>
  );
}

const emptyForm = { name: '', address: '', phone: '', display_order: 0 };

export default function CampusesManagement() {
  const [campuses, setCampuses] = useState<Campus[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Campus | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  async function loadData() {
    setLoading(true);
    setLoadError(null);
    const { data, error } = await supabase.from('campuses').select('*').order('display_order');
    if (error) setLoadError(error.message);
    else setCampuses(data as Campus[]);
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  function openAdd() {
    setForm({ ...emptyForm, display_order: campuses.length + 1 });
    setEditing(null);
    setFormError(null);
    setShowModal(true);
  }

  function openEdit(c: Campus) {
    setForm({ name: c.name, address: c.address ?? '', phone: c.phone ?? '', display_order: c.display_order });
    setEditing(c);
    setFormError(null);
    setShowModal(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);

    const payload = {
      name: form.name,
      address: form.address || null,
      phone: form.phone || null,
      display_order: form.display_order,
    };

    const { error } = editing
      ? await supabase.from('campuses').update(payload).eq('id', editing.id)
      : await supabase.from('campuses').insert(payload);

    setSubmitting(false);
    if (error) {
      setFormError(error.message);
      return;
    }
    setShowModal(false);
    loadData();
  }

  async function deleteCampus(c: Campus) {
    if (!confirm(`Delete "${c.name}"? Team members assigned to it will become unassigned.`)) return;
    const { error } = await supabase.from('campuses').delete().eq('id', c.id);
    if (error) {
      alert(`Could not delete: ${error.message}`);
      return;
    }
    loadData();
  }

  return (
    <div className="max-w-[900px]">
      <PageHeader
        title="Campuses"
        subtitle={loading ? 'Loading…' : `${campuses.length} campus locations`}
        icon={MapPin}
        actions={
          <button onClick={openAdd} className="flex items-center gap-2 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors shadow-sm">
            <Plus size={16} />
            Add Campus
          </button>
        }
      />

      {loadError && (
        <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          Failed to load campuses: {loadError}
        </div>
      )}

      <div className="space-y-3">
        {campuses.map(c => (
          <div key={c.id} className="bg-white border border-gray-200 rounded-xl p-5 flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-gray-900">{c.name}</p>
              {c.address && <p className="text-xs text-gray-500 mt-1 flex items-center gap-1"><MapPin size={11} />{c.address}</p>}
              {c.phone && <p className="text-xs text-gray-500 mt-1 flex items-center gap-1"><Phone size={11} />{c.phone}</p>}
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button onClick={() => openEdit(c)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#D6001C] hover:bg-red-50 transition-colors" title="Edit">
                <Edit2 size={15} />
              </button>
              <button onClick={() => deleteCampus(c)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors" title="Delete">
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
        {!loading && campuses.length === 0 && (
          <div className="bg-white border border-gray-200 rounded-xl py-12 text-center">
            <MapPin size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-500">No campuses added yet</p>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-900">{editing ? 'Edit Campus' : 'Add Campus'}</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {formError && <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{formError}</div>}

              <Field label="Name" required>
                <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className={inputCls} />
              </Field>
              <Field label="Address">
                <input value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} className={inputCls} />
              </Field>
              <Field label="Phone">
                <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className={inputCls} />
              </Field>
              <Field label="Display order">
                <input type="number" value={form.display_order} onChange={e => setForm(f => ({ ...f, display_order: Number(e.target.value) }))} className={inputCls} />
              </Field>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 rounded-xl">Cancel</button>
                <button type="submit" disabled={submitting} className="px-4 py-2.5 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold rounded-xl transition-colors disabled:opacity-50">
                  {submitting ? 'Saving…' : editing ? 'Save Changes' : 'Add Campus'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
