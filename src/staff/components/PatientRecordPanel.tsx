import React, { useEffect, useState } from 'react';
import { FileText, Stethoscope, Upload, Download } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';
import type { DocumentCategory, MedicalRecord, MedicalRecordType, PatientDocument, PatientRecord } from '../../types';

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

interface PatientRecordPanelProps {
  patient: PatientRecord;
  allowedRecordTypes: MedicalRecordType[];
  canUploadDocuments?: boolean;
}

export default function PatientRecordPanel({ patient, allowedRecordTypes, canUploadDocuments = true }: PatientRecordPanelProps) {
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [docs, setDocs] = useState<PatientDocument[]>([]);
  const [loading, setLoading] = useState(true);

  const [noteType, setNoteType] = useState<MedicalRecordType>(allowedRecordTypes[0] ?? 'note');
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
      status: noteType === 'lab_result' || noteType === 'prescription' ? 'pending' : null,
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
  }

  async function downloadDocument(path: string) {
    const { data, error } = await supabase.storage.from('patient-documents').createSignedUrl(path, 60);
    if (error || !data) {
      alert(`Could not generate download link: ${error?.message}`);
      return;
    }
    window.open(data.signedUrl, '_blank');
  }

  return (
    <div className="space-y-8">
      {/* Medical records */}
      <div>
        <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3 flex items-center gap-2">
          <Stethoscope size={14} /> Medical Records
        </h4>

        {allowedRecordTypes.length > 0 && (
          <form onSubmit={addNote} className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3 mb-4">
            <div className="grid grid-cols-2 gap-3">
              <select value={noteType} onChange={e => setNoteType(e.target.value as MedicalRecordType)} className={inputCls}>
                {allowedRecordTypes.map(t => <option key={t} value={t}>{recordTypeLabels[t]}</option>)}
              </select>
              <input required value={noteTitle} onChange={e => setNoteTitle(e.target.value)} placeholder="Title" className={inputCls} />
            </div>
            <textarea value={noteContent} onChange={e => setNoteContent(e.target.value)} placeholder="Details…" rows={2} className={inputCls} />
            <button type="submit" disabled={savingNote} className="text-xs font-bold text-white bg-[#D6001C] hover:bg-[#b91c1c] px-3 py-2 rounded-lg disabled:opacity-50">
              {savingNote ? 'Saving…' : 'Add Record'}
            </button>
          </form>
        )}

        <div className="space-y-2">
          {records.map(r => (
            <div key={r.id} className="border border-gray-100 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-800">{r.title}</span>
                <div className="flex items-center gap-1.5">
                  {r.status && <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">{r.status}</span>}
                  <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">{recordTypeLabels[r.record_type]}</span>
                </div>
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
        <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3 flex items-center gap-2">
          <FileText size={14} /> Documents
        </h4>

        {canUploadDocuments && (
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
        )}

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
              <button onClick={() => downloadDocument(d.storage_path)} className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors shrink-0" title="Download">
                <Download size={15} />
              </button>
            </div>
          ))}
          {!loading && docs.length === 0 && <p className="text-xs text-gray-400">No documents uploaded yet.</p>}
        </div>
      </div>
    </div>
  );
}
