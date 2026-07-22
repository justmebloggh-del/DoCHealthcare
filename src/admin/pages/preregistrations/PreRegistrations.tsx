import { useEffect, useState } from 'react';
import { UserPlus, Check, X, Eye, Download, Phone, Mail } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import BadgePill from '../../components/BadgePill';
import SearchBar from '../../components/SearchBar';
import { supabase } from '../../../lib/supabaseClient';
import type { PreRegistrationRow } from '../../../types';

type TabKey = 'all' | 'pending' | 'approved' | 'rejected';

export default function PreRegistrations() {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<TabKey>('all');
  const [registrations, setRegistrations] = useState<PreRegistrationRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [viewing, setViewing] = useState<PreRegistrationRow | null>(null);

  async function loadData() {
    setLoading(true);
    setLoadError(null);
    const { data, error } = await supabase.from('pre_registrations').select('*').order('created_at', { ascending: false });
    if (error) setLoadError(error.message);
    else setRegistrations(data as PreRegistrationRow[]);
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  const counts = {
    all: registrations.length,
    pending: registrations.filter(r => r.status === 'pending').length,
    approved: registrations.filter(r => r.status === 'approved').length,
    rejected: registrations.filter(r => r.status === 'rejected').length,
  };

  const filtered = registrations.filter(r => {
    const matchSearch = r.full_name.toLowerCase().includes(search.toLowerCase()) || r.phone.includes(search);
    const matchTab = tab === 'all' || r.status === tab;
    return matchSearch && matchTab;
  });

  const tabs: { key: TabKey; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: counts.all },
    { key: 'pending', label: 'Pending', count: counts.pending },
    { key: 'approved', label: 'Approved', count: counts.approved },
    { key: 'rejected', label: 'Rejected', count: counts.rejected },
  ];

  function fmtDate(iso: string) {
    return new Date(iso).toLocaleDateString('en-GH', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  async function setStatus(r: PreRegistrationRow, status: 'approved' | 'rejected') {
    const { error } = await supabase.from('pre_registrations').update({ status }).eq('id', r.id);
    if (error) {
      alert(`Could not update request: ${error.message}`);
      return;
    }
    loadData();
  }

  return (
    <div className="max-w-[1200px]">
      <PageHeader
        title="Pre-Registration"
        subtitle="Review and process patient pre-registration requests"
        icon={UserPlus}
        actions={
          <button className="flex items-center gap-2 text-sm border border-gray-200 text-gray-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-gray-50 bg-white transition-colors">
            <Download size={16} />
            Export CSV
          </button>
        }
      />

      {loadError && (
        <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          Failed to load pre-registrations: {loadError}
        </div>
      )}

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total', count: counts.all, cls: 'border-gray-200 bg-white text-gray-900' },
          { label: 'Pending Review', count: counts.pending, cls: 'border-amber-200 bg-amber-50 text-amber-700' },
          { label: 'Approved', count: counts.approved, cls: 'border-green-200 bg-green-50 text-green-700' },
          { label: 'Rejected', count: counts.rejected, cls: 'border-red-200 bg-red-50 text-red-700' },
        ].map(s => {
          const [border, bg, text] = s.cls.split(' ');
          return (
            <div key={s.label} className={`border rounded-xl p-4 ${border} ${bg}`}>
              <p className={`text-2xl font-bold ${text}`}>{s.count}</p>
              <p className="text-xs text-gray-500 mt-0.5 font-medium">{s.label}</p>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-4 border-b border-gray-200">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold transition-colors border-b-2 -mb-px ${
              tab === t.key ? 'border-[#D6001C] text-[#D6001C]' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {t.label}
            <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full ${tab === t.key ? 'bg-[#D6001C] text-white' : 'bg-gray-100 text-gray-600'}`}>
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="mb-4">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name or phone…" className="w-72" />
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-[11px] text-gray-500 uppercase tracking-wider">
              <th className="text-left px-5 py-3 font-semibold">Patient</th>
              <th className="text-left px-5 py-3 font-semibold">Contact</th>
              <th className="text-left px-5 py-3 font-semibold">Department / Doctor</th>
              <th className="text-left px-5 py-3 font-semibold">Requested Date</th>
              <th className="text-left px-5 py-3 font-semibold">Submitted</th>
              <th className="text-left px-5 py-3 font-semibold">Status</th>
              <th className="text-right px-5 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(r => (
              <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#D6001C]/10 flex items-center justify-center text-[#D6001C] font-bold text-sm shrink-0">
                      {r.full_name.charAt(0)}
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{r.full_name}</p>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex flex-col gap-0.5">
                    <a href={`tel:${r.phone}`} className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-[#D6001C]"><Phone size={11} />{r.phone}</a>
                    {r.email && <a href={`mailto:${r.email}`} className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-[#D6001C]"><Mail size={11} />{r.email}</a>}
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <p className="text-sm text-gray-700">{r.department ?? '—'}</p>
                  {r.doctor && <p className="text-[11px] text-gray-400">{r.doctor}</p>}
                </td>
                <td className="px-5 py-3.5 text-sm font-semibold text-gray-800">
                  {r.requested_date ?? '—'}
                  {r.time_slot && <span className="block text-[11px] text-gray-400 font-normal">{r.time_slot}</span>}
                </td>
                <td className="px-5 py-3.5 text-xs text-gray-500">{fmtDate(r.created_at)}</td>
                <td className="px-5 py-3.5"><BadgePill status={r.status} /></td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => setViewing(r)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors" title="View details">
                      <Eye size={15} />
                    </button>
                    {r.status === 'pending' && (
                      <>
                        <button onClick={() => setStatus(r, 'approved')} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-green-600 hover:bg-green-50 transition-colors" title="Approve">
                          <Check size={15} />
                        </button>
                        <button onClick={() => setStatus(r, 'rejected')} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors" title="Reject">
                          <X size={15} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!loading && filtered.length === 0 && (
          <div className="py-12 text-center">
            <UserPlus size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-500">No pre-registrations found</p>
          </div>
        )}

        <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>Showing {filtered.length} results</span>
        </div>
      </div>

      {viewing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-900">{viewing.full_name}</h3>
              <button onClick={() => setViewing(null)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
            </div>
            <div className="p-6 space-y-3 text-sm">
              <Row label="Phone" value={viewing.phone} />
              <Row label="Email" value={viewing.email ?? '—'} />
              <Row label="Department" value={viewing.department ?? '—'} />
              <Row label="Doctor" value={viewing.doctor ?? '—'} />
              <Row label="Requested Date" value={viewing.requested_date ?? '—'} />
              <Row label="Time Slot" value={viewing.time_slot ?? '—'} />
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Reason / Symptoms</p>
                <p className="text-sm text-gray-700 whitespace-pre-line">{viewing.reason ?? '—'}</p>
              </div>
              {viewing.status === 'pending' && (
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => { setStatus(viewing, 'approved'); setViewing(null); }}
                    className="flex-1 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded-xl"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => { setStatus(viewing, 'rejected'); setViewing(null); }}
                    className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-bold rounded-xl"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{label}</span>
      <span className="text-gray-800 font-medium">{value}</span>
    </div>
  );
}
