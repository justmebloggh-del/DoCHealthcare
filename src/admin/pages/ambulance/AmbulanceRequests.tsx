import { useEffect, useState } from 'react';
import { Ambulance, Phone, MapPin, RefreshCw } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import BadgePill from '../../components/BadgePill';
import { supabase } from '../../../lib/supabaseClient';
import type { AmbulanceRequestRow } from '../../../types';

const statusFlow: Record<AmbulanceRequestRow['status'], AmbulanceRequestRow['status'] | null> = {
  pending: 'dispatched',
  dispatched: 'en_route',
  en_route: 'completed',
  completed: null,
};

const statusActionLabel: Record<AmbulanceRequestRow['status'], string> = {
  pending: 'Mark Dispatched',
  dispatched: 'Mark En Route',
  en_route: 'Mark Completed',
  completed: 'Completed',
};

export default function AmbulanceRequests() {
  const [requests, setRequests] = useState<AmbulanceRequestRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  async function loadData() {
    setLoading(true);
    setLoadError(null);
    const { data, error } = await supabase.from('ambulance_requests').select('*').order('created_at', { ascending: false });
    if (error) setLoadError(error.message);
    else setRequests(data as AmbulanceRequestRow[]);
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function advanceStatus(r: AmbulanceRequestRow) {
    const next = statusFlow[r.status];
    if (!next) return;
    const { error } = await supabase.from('ambulance_requests').update({ status: next }).eq('id', r.id);
    if (error) {
      alert(`Could not update request: ${error.message}`);
      return;
    }
    loadData();
  }

  const active = requests.filter(r => r.status !== 'completed');
  const completed = requests.filter(r => r.status === 'completed');

  return (
    <div className="max-w-[1100px]">
      <PageHeader
        title="Ambulance Requests"
        subtitle="Public emergency dispatch requests submitted from the website"
        icon={Ambulance}
        actions={
          <button onClick={loadData} className="flex items-center gap-2 text-sm border border-gray-200 text-gray-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-gray-50 bg-white transition-colors">
            <RefreshCw size={15} />
            Refresh
          </button>
        }
      />

      <div className="mb-6 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-800">
        <span className="font-bold">These are logged requests, not phone calls.</span> A submission here does not
        guarantee anyone has seen it yet — the public confirmation screen tells visitors to call the hotline
        directly for urgent cases. Check this page frequently during clinic hours.
      </div>

      {loadError && (
        <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          Failed to load requests: {loadError}
        </div>
      )}

      <div className="space-y-3 mb-8">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Active ({active.length})</h3>
        {active.map(r => (
          <div key={r.id} className={`bg-white border rounded-xl p-5 ${r.status === 'pending' ? 'border-l-4 border-l-red-500 border-gray-200' : 'border-gray-200'}`}>
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-bold text-gray-900">{r.full_name}</p>
                  <BadgePill status={r.status} />
                  <span className="text-[10px] text-gray-400">{new Date(r.created_at).toLocaleString('en-GH', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <p className="text-sm font-semibold text-gray-700 mt-1.5">{r.emergency_type}</p>
                <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                  <MapPin size={11} className="shrink-0" /> {r.location}{r.landmark ? ` — ${r.landmark}` : ''}
                </p>
                {r.notes && <p className="text-xs text-gray-500 mt-1.5 italic">"{r.notes}"</p>}
              </div>
              <div className="flex flex-col items-end gap-2 shrink-0">
                <a href={`tel:${r.phone}`} className="flex items-center gap-1.5 text-sm font-bold text-[#D6001C] hover:underline">
                  <Phone size={13} /> {r.phone}
                </a>
                <button
                  onClick={() => advanceStatus(r)}
                  className="text-xs font-bold text-white bg-[#D6001C] hover:bg-[#b91c1c] px-3 py-2 rounded-lg transition-colors"
                >
                  {statusActionLabel[r.status]}
                </button>
              </div>
            </div>
          </div>
        ))}
        {!loading && active.length === 0 && (
          <div className="bg-white border border-gray-200 rounded-xl py-10 text-center">
            <Ambulance size={28} className="text-gray-300 mx-auto mb-2" />
            <p className="text-sm text-gray-500">No active requests</p>
          </div>
        )}
      </div>

      {completed.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Completed ({completed.length})</h3>
          {completed.map(r => (
            <div key={r.id} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between gap-4 opacity-70">
              <div>
                <p className="text-sm font-semibold text-gray-800">{r.full_name} — {r.emergency_type}</p>
                <p className="text-xs text-gray-400">{r.location}</p>
              </div>
              <BadgePill status={r.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
