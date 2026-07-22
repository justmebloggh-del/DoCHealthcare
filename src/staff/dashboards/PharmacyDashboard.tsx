import { useEffect, useState } from 'react';
import { Pill, ChevronDown, ChevronUp } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';
import type { MedicalRecord, MedicalRecordStatus, PatientRecord } from '../../types';

const statusLabels: Record<MedicalRecordStatus, string> = {
  pending: 'Pending',
  in_progress: 'Preparing',
  completed: 'Dispensed',
  cancelled: 'Cancelled',
};

const statusColors: Record<MedicalRecordStatus, string> = {
  pending: 'bg-amber-100 text-amber-700',
  in_progress: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-gray-100 text-gray-600',
};

const inputCls = 'w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 focus:border-[#D6001C] bg-white';

const tabs: { id: 'active' | MedicalRecordStatus; label: string }[] = [
  { id: 'active', label: 'Active Prescriptions' },
  { id: 'completed', label: 'Dispensed' },
  { id: 'cancelled', label: 'Cancelled' },
];

export default function PharmacyDashboard() {
  const [prescriptions, setPrescriptions] = useState<(MedicalRecord & { patient?: PatientRecord })[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'active' | MedicalRecordStatus>('active');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const { data, error } = await supabase
      .from('medical_records')
      .select('*, patient:patients(*)')
      .eq('record_type', 'prescription')
      .order('created_at', { ascending: false });
    if (!error) setPrescriptions(data as unknown as (MedicalRecord & { patient?: PatientRecord })[]);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = prescriptions.filter(r => {
    if (tab === 'active') return r.status === 'pending' || r.status === 'in_progress' || !r.status;
    return r.status === tab;
  });

  return (
    <div>
      <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
        <Pill size={16} /> Prescription Queue
      </h2>

      <div className="flex gap-1 mb-4 border-b border-slate-200">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 text-sm font-semibold transition-colors border-b-2 -mb-px ${
              tab === t.id ? 'border-[#D6001C] text-[#D6001C]' : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {filtered.map(r => (
          <PrescriptionRow
            key={r.id}
            record={r}
            expanded={expandedId === r.id}
            onToggle={() => setExpandedId(expandedId === r.id ? null : r.id)}
            onChanged={load}
          />
        ))}
        {!loading && filtered.length === 0 && (
          <div className="bg-white rounded-xl border border-slate-100 p-8 text-center text-sm text-slate-400">
            No prescriptions here.
          </div>
        )}
      </div>
    </div>
  );
}

function PrescriptionRow({
  record, expanded, onToggle, onChanged,
}: {
  record: MedicalRecord & { patient?: PatientRecord };
  expanded: boolean;
  onToggle: () => void;
  onChanged: () => void;
}) {
  const [status, setStatus] = useState<MedicalRecordStatus>(record.status ?? 'pending');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    const dispensingNote = notes.trim() ? `${record.content ?? ''}\n\n[Pharmacy note] ${notes.trim()}`.trim() : record.content;
    const { error } = await supabase.from('medical_records').update({ status, content: dispensingNote }).eq('id', record.id);
    setSaving(false);
    if (error) {
      alert(`Could not update: ${error.message}`);
      return;
    }
    setNotes('');
    onChanged();
  }

  return (
    <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
      <button onClick={onToggle} className="w-full flex items-center justify-between p-4 text-left">
        <div>
          <p className="text-sm font-semibold text-slate-800">{record.title}</p>
          <p className="text-[11px] text-slate-400">{record.patient?.full_name ?? 'Unknown patient'} · {record.patient?.patient_number}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${statusColors[record.status ?? 'pending']}`}>
            {statusLabels[record.status ?? 'pending']}
          </span>
          {expanded ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
        </div>
      </button>

      {expanded && (
        <div className="border-t border-slate-100 p-4 space-y-3 bg-slate-50">
          {record.content && <p className="text-xs text-slate-600 whitespace-pre-line bg-white border border-slate-100 rounded-lg p-3">{record.content}</p>}
          <div className="grid grid-cols-2 gap-3">
            <select value={status} onChange={e => setStatus(e.target.value as MedicalRecordStatus)} className={inputCls}>
              {Object.entries(statusLabels).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
            <button onClick={save} disabled={saving} className="text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 px-3 py-2 rounded-lg disabled:opacity-50">
              {saving ? 'Saving…' : 'Save'}
            </button>
          </div>
          <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Add a dispensing note (e.g. quantity given, counselling provided)…" rows={2} className={inputCls} />
        </div>
      )}
    </div>
  );
}
