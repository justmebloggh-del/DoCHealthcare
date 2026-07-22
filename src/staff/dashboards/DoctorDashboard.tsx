import { useEffect, useState } from 'react';
import { Users, ChevronRight } from 'lucide-react';
import { useAuth } from '../../lib/AuthProvider';
import { supabase } from '../../lib/supabaseClient';
import PatientRecordPanel from '../components/PatientRecordPanel';
import type { PatientRecord } from '../../types';

const allowedRecordTypes = ['diagnosis', 'note', 'prescription', 'lab_result', 'vitals'] as const;

export default function DoctorDashboard() {
  const { session } = useAuth();
  const [patients, setPatients] = useState<PatientRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<PatientRecord | null>(null);

  useEffect(() => {
    async function load() {
      if (!session) return;
      setLoading(true);
      const { data, error } = await supabase
        .from('patients')
        .select('*')
        .eq('assigned_doctor_id', session.user.id)
        .order('full_name');
      if (!error) setPatients(data as unknown as PatientRecord[]);
      setLoading(false);
    }
    load();
  }, [session]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
          <Users size={16} /> My Patients {!loading && `(${patients.length})`}
        </h2>
        <div className="space-y-2">
          {patients.map(p => (
            <button
              key={p.id}
              onClick={() => setSelected(p)}
              className={`w-full text-left bg-white rounded-xl border p-4 flex items-center justify-between transition-colors ${
                selected?.id === p.id ? 'border-[#D6001C] ring-1 ring-[#D6001C]/30' : 'border-slate-100 hover:border-slate-200'
              }`}
            >
              <div>
                <p className="text-sm font-semibold text-slate-800">{p.full_name}</p>
                <p className="text-[11px] text-slate-400">{p.patient_number}</p>
              </div>
              <ChevronRight size={16} className="text-slate-300" />
            </button>
          ))}
          {!loading && patients.length === 0 && (
            <div className="bg-white rounded-xl border border-slate-100 p-6 text-center text-sm text-slate-400">
              No patients assigned to you yet.
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-8">
        {selected ? (
          <div className="bg-white rounded-xl border border-slate-100 p-6">
            <div className="border-b border-slate-100 pb-4 mb-6">
              <h3 className="text-base font-bold text-slate-900">{selected.full_name}</h3>
              <p className="text-xs text-slate-400">{selected.patient_number} · {selected.blood_group ?? 'Blood group unknown'}</p>
            </div>
            <PatientRecordPanel patient={selected} allowedRecordTypes={[...allowedRecordTypes]} />
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-100 p-12 text-center text-sm text-slate-400">
            Select a patient to view their chart.
          </div>
        )}
      </div>
    </div>
  );
}
