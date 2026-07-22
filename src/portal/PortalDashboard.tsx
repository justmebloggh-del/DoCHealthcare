import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  LogOut, FileText, CalendarClock, Download, Stethoscope, UserRound,
  Hash, Droplet, ClipboardList, FolderOpen, Sparkles,
} from 'lucide-react';
import { useAuth } from '../lib/AuthProvider';
import { supabase } from '../lib/supabaseClient';
import type { MedicalRecord, MedicalRecordType, PatientDocument, PatientRecord } from '../types';

const recordTypeLabels: Record<MedicalRecordType, string> = {
  note: 'Note',
  diagnosis: 'Diagnosis',
  prescription: 'Prescription',
  lab_result: 'Lab Result',
  vitals: 'Vitals',
};

const recordTypeStyles: Record<MedicalRecordType, { bar: string; badge: string }> = {
  diagnosis: { bar: 'bg-rose-500', badge: 'bg-rose-50 text-rose-700' },
  prescription: { bar: 'bg-blue-500', badge: 'bg-blue-50 text-blue-700' },
  lab_result: { bar: 'bg-purple-500', badge: 'bg-purple-50 text-purple-700' },
  vitals: { bar: 'bg-green-500', badge: 'bg-green-50 text-green-700' },
  note: { bar: 'bg-slate-300', badge: 'bg-slate-100 text-slate-600' },
};

export default function PortalDashboard() {
  const { profile, session, signOut } = useAuth();

  const [patient, setPatient] = useState<PatientRecord | null>(null);
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [documents, setDocuments] = useState<PatientDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [recordFilter, setRecordFilter] = useState<'All' | MedicalRecordType>('All');

  useEffect(() => {
    async function load() {
      if (!session) return;
      setLoading(true);

      const { data: patientRow } = await supabase
        .from('patients')
        .select('*, assigned_doctor:staff_profiles!patients_assigned_doctor_id_fkey(*, profile:profiles!staff_profiles_id_fkey(*))')
        .eq('profile_id', session.user.id)
        .maybeSingle();

      if (patientRow) {
        setPatient(patientRow as unknown as PatientRecord);
        const [recordsRes, docsRes] = await Promise.all([
          supabase.from('medical_records').select('*').eq('patient_id', patientRow.id).order('created_at', { ascending: false }),
          supabase.from('documents').select('*').eq('patient_id', patientRow.id).order('created_at', { ascending: false }),
        ]);
        if (!recordsRes.error) setRecords(recordsRes.data as unknown as MedicalRecord[]);
        if (!docsRes.error) setDocuments(docsRes.data as unknown as PatientDocument[]);
      }

      setLoading(false);
    }
    load();
  }, [session]);

  async function downloadDocument(path: string) {
    const { data, error } = await supabase.storage.from('patient-documents').createSignedUrl(path, 60);
    if (error || !data) {
      alert(`Could not generate download link: ${error?.message}`);
      return;
    }
    window.open(data.signedUrl, '_blank');
  }

  const filteredRecords = records.filter(r => recordFilter === 'All' || r.record_type === recordFilter);
  const displayName = profile?.full_name || profile?.email || 'Patient';
  const initials = displayName.trim().charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-100 px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <img src="/images/doc-logo.png" alt="DOC Healthcare" className="w-8 h-8 object-contain" />
          <div>
            <p className="font-black text-slate-900 text-sm leading-none">DOC Healthcare</p>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Patient Portal</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#D6001C]/10 text-[#D6001C] flex items-center justify-center text-xs font-black">
              {initials}
            </div>
            <span className="text-sm font-semibold text-slate-700">{displayName}</span>
          </div>
          <button
            onClick={signOut}
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#D6001C] border border-slate-200 hover:border-[#D6001C]/30 rounded-lg px-3 py-2 transition-colors"
          >
            <LogOut size={13} />
            Sign Out
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        {loading && (
          <div className="flex items-center justify-center py-24">
            <span className="w-6 h-6 border-2 border-[#D6001C]/20 border-t-[#D6001C] rounded-full animate-spin" />
          </div>
        )}

        {!loading && !patient && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl border border-slate-100 p-10 text-center shadow-sm max-w-lg mx-auto mt-12"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#D6001C]/10 text-[#D6001C] flex items-center justify-center mx-auto mb-4">
              <UserRound size={26} />
            </div>
            <h3 className="font-black text-slate-900 text-lg">No patient record linked yet</h3>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              Your portal account isn't linked to a patient record yet. Visit us in person or contact reception
              with your registered email so staff can link your account.
            </p>
          </motion.div>
        )}

        {!loading && patient && (
          <>
            {/* Welcome hero */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-[#3d0009] p-7 sm:p-8"
            >
              <div className="absolute inset-0 opacity-[0.06]">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute border border-white rounded-full"
                    style={{ width: (i + 1) * 110, height: (i + 1) * 110, top: '20%', right: '10%', transform: 'translate(50%, -50%)' }}
                  />
                ))}
              </div>

              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-[#ff5470] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                  <Sparkles size={11} /> Welcome back
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-white mt-3 tracking-tight">
                  Hi {displayName.split(' ')[0]},<br className="sm:hidden" /> here's your health summary
                </h1>
              </div>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
                <StatChip icon={Hash} label="Patient Number" value={patient.patient_number} />
                <StatChip icon={Stethoscope} label="Assigned Doctor" value={patient.assigned_doctor?.profile?.full_name ?? 'Not yet assigned'} />
                <StatChip icon={Droplet} label="Blood Group" value={patient.blood_group ?? '—'} />
              </div>
            </motion.div>

            {/* Medical records */}
            <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.05 }}>
              <div className="flex items-center justify-between mb-4">
                <SectionHeading icon={ClipboardList} label="Medical Records" />
                <select
                  value={recordFilter}
                  onChange={e => setRecordFilter(e.target.value as 'All' | MedicalRecordType)}
                  className="text-xs font-semibold border border-slate-200 rounded-lg px-3 py-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#D6001C]/20"
                >
                  <option value="All">All types</option>
                  {Object.entries(recordTypeLabels).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>

              <div className="space-y-2.5">
                {filteredRecords.map((r, i) => {
                  const style = recordTypeStyles[r.record_type];
                  return (
                    <motion.div
                      key={r.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: i * 0.03 }}
                      className="bg-white rounded-2xl border border-slate-100 shadow-xs hover:shadow-sm transition-shadow overflow-hidden flex"
                    >
                      <div className={`w-1.5 ${style.bar} shrink-0`} />
                      <div className="p-4 flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-slate-800">{r.title}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${style.badge}`}>
                            {recordTypeLabels[r.record_type]}
                          </span>
                        </div>
                        {r.content && <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{r.content}</p>}
                        <p className="text-[10px] text-slate-350 mt-2 font-medium">{new Date(r.created_at).toLocaleString()}</p>
                      </div>
                    </motion.div>
                  );
                })}
                {filteredRecords.length === 0 && <EmptyState icon={ClipboardList} text="No records yet." />}
              </div>
            </motion.section>

            {/* Documents */}
            <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
              <SectionHeading icon={FolderOpen} label="Documents" className="mb-4" />
              <div className="space-y-2.5">
                {documents.map((d, i) => (
                  <motion.div
                    key={d.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.03 }}
                    className="bg-white rounded-2xl border border-slate-100 shadow-xs hover:shadow-sm transition-shadow p-4 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-[#D6001C]/10 text-[#D6001C] flex items-center justify-center shrink-0">
                        <FileText size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-800 truncate">{d.file_name}</p>
                        <p className="text-[10px] text-slate-400 font-medium">{new Date(d.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => downloadDocument(d.storage_path)}
                      className="flex items-center gap-1.5 text-xs font-bold text-[#D6001C] hover:bg-red-50 px-3 py-2 rounded-xl transition-colors shrink-0"
                    >
                      <Download size={13} /> Download
                    </button>
                  </motion.div>
                ))}
                {documents.length === 0 && <EmptyState icon={FolderOpen} text="No documents yet." />}
              </div>
            </motion.section>

            {/* Appointments — not built yet */}
            <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.15 }}>
              <SectionHeading icon={CalendarClock} label="Appointments" className="mb-4" />
              <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-8 text-center">
                <CalendarClock size={22} className="text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-semibold text-slate-500">Coming soon</p>
                <p className="text-xs text-slate-400 mt-1">Online appointment booking and history will appear here.</p>
              </div>
            </motion.section>
          </>
        )}
      </main>
    </div>
  );
}

function StatChip({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 backdrop-blur-xs">
      <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider text-slate-400">
        <Icon size={11} />
        {label}
      </div>
      <p className="text-sm font-bold text-white mt-1 truncate">{value}</p>
    </div>
  );
}

function SectionHeading({ icon: Icon, label, className = '' }: { icon: React.ElementType; label: string; className?: string }) {
  return (
    <h2 className={`text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 ${className}`}>
      <Icon size={15} className="text-[#D6001C]" /> {label}
    </h2>
  );
}

function EmptyState({ icon: Icon, text }: { icon: React.ElementType; text: string }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center">
      <Icon size={22} className="text-slate-200 mx-auto mb-2" />
      <p className="text-sm text-slate-400 font-medium">{text}</p>
    </div>
  );
}
