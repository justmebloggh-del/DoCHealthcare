import { useEffect, useState } from 'react';
import { ScrollText, Download, Filter } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import SearchBar from '../../components/SearchBar';
import { supabase } from '../../../lib/supabaseClient';

const actionColors: Record<string, string> = {
  CREATE:  'bg-green-100 text-green-700 border-green-200',
  UPDATE:  'bg-blue-100 text-blue-700 border-blue-200',
  DELETE:  'bg-red-100 text-red-700 border-red-200',
  VIEW:    'bg-gray-100 text-gray-600 border-gray-200',
  PUBLISH: 'bg-purple-100 text-purple-700 border-purple-200',
  APPROVE: 'bg-teal-100 text-teal-700 border-teal-200',
  REJECT:  'bg-orange-100 text-orange-700 border-orange-200',
  SUSPEND: 'bg-red-100 text-red-700 border-red-200',
};

const actions = ['All', 'CREATE', 'UPDATE', 'DELETE', 'VIEW', 'PUBLISH', 'APPROVE', 'SUSPEND'];
const resources = ['All', 'profiles', 'staff_profiles', 'departments', 'patients', 'medical_records', 'documents', 'enquiries', 'pre_registrations', 'ambulance_requests'];

interface AuditRow {
  id: string;
  actor_id: string | null;
  action: string;
  table_name: string;
  record_id: string | null;
  old_data: unknown;
  new_data: unknown;
  created_at: string;
  actor_name: string;
}

export default function AuditLogs() {
  const [logs, setLogs] = useState<AuditRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [action, setAction] = useState('All');
  const [resource, setResource] = useState('All');

  useEffect(() => {
    async function load() {
      setLoading(true);
      setLoadError(null);

      const { data: rows, error } = await supabase
        .from('audit_log')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(200);

      if (error) {
        setLoadError(error.message);
        setLoading(false);
        return;
      }

      const actorIds = [...new Set((rows ?? []).map(r => r.actor_id).filter(Boolean))] as string[];
      let namesById: Record<string, string> = {};
      if (actorIds.length > 0) {
        const { data: actors } = await supabase.from('profiles').select('id, full_name, email').in('id', actorIds);
        namesById = Object.fromEntries((actors ?? []).map(a => [a.id, a.full_name || a.email]));
      }

      setLogs(
        (rows ?? []).map(r => ({
          ...r,
          actor_name: r.actor_id ? (namesById[r.actor_id] ?? 'Unknown user') : 'System',
        }))
      );
      setLoading(false);
    }
    load();
  }, []);

  const filtered = logs.filter(log => {
    const detail = summarize(log);
    const matchSearch = log.actor_name.toLowerCase().includes(search.toLowerCase()) || detail.toLowerCase().includes(search.toLowerCase());
    const matchAction = action === 'All' || log.action === action;
    const matchResource = resource === 'All' || log.table_name === resource;
    return matchSearch && matchAction && matchResource;
  });

  function fmtTs(iso: string) {
    return new Date(iso).toLocaleDateString('en-GH', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  function summarize(log: AuditRow) {
    if (log.new_data && typeof log.new_data === 'object') {
      const entries = Object.entries(log.new_data as Record<string, unknown>).slice(0, 3);
      return entries.map(([k, v]) => `${k}: ${v}`).join(', ');
    }
    return log.record_id ? `record ${log.record_id}` : '';
  }

  return (
    <div className="max-w-[1200px]">
      <PageHeader
        title="Audit Logs"
        subtitle="Full system activity trail — all admin actions are logged"
        icon={ScrollText}
        actions={
          <button className="flex items-center gap-2 text-sm border border-gray-200 text-gray-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-gray-50 bg-white transition-colors">
            <Download size={16} />
            Export Logs
          </button>
        }
      />

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
        <ScrollText size={18} className="text-amber-600 shrink-0 mt-0.5" />
        <p className="text-xs text-amber-800">
          <span className="font-bold">Audit logs are immutable.</span> Entries are written server-side by database
          triggers on <code>staff_profiles</code> and role/status changes on <code>profiles</code> — nothing can
          delete them via the client. Coverage is limited to what's wired to real tables so far (Phase 1); more
          modules will log here as they move off mock data.
        </p>
      </div>

      {loadError && (
        <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          Failed to load audit log: {loadError}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <SearchBar value={search} onChange={setSearch} placeholder="Search user or action detail…" className="w-72" />
        <select
          value={action}
          onChange={e => setAction(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 bg-white text-gray-700"
        >
          {actions.map(a => <option key={a}>{a}</option>)}
        </select>
        <select
          value={resource}
          onChange={e => setResource(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 bg-white text-gray-700"
        >
          {resources.map(r => <option key={r}>{r}</option>)}
        </select>
        <button className="flex items-center gap-1.5 text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-600 hover:bg-gray-50 bg-white">
          <Filter size={14} />
          Date range
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-[11px] text-gray-500 uppercase tracking-wider">
              <th className="text-left px-5 py-3 font-semibold">Timestamp</th>
              <th className="text-left px-5 py-3 font-semibold">User</th>
              <th className="text-left px-5 py-3 font-semibold">Action</th>
              <th className="text-left px-5 py-3 font-semibold">Resource</th>
              <th className="text-left px-5 py-3 font-semibold">Detail</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(log => (
              <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3 text-[11px] text-gray-500 font-mono whitespace-nowrap">{fmtTs(log.created_at)}</td>
                <td className="px-5 py-3 text-sm text-gray-700 max-w-[180px] truncate">{log.actor_name}</td>
                <td className="px-5 py-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold border ${actionColors[log.action] ?? 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                    {log.action}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span className="text-[11px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium font-mono">{log.table_name}</span>
                </td>
                <td className="px-5 py-3 text-xs text-gray-700 max-w-[320px] truncate" title={summarize(log)}>{summarize(log)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {!loading && filtered.length === 0 && (
          <div className="py-12 text-center">
            <ScrollText size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-500">No audit entries match your filters</p>
          </div>
        )}

        <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>Showing {filtered.length} of {logs.length} log entries</span>
          <span className="text-gray-400">Most recent 200 entries</span>
        </div>
      </div>
    </div>
  );
}
