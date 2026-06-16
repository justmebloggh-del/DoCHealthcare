import { useState } from 'react';
import { ScrollText, Download, Filter } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import SearchBar from '../../components/SearchBar';
import { mockAuditLogs } from '../../data/mockData';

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
const resources = ['All', 'profiles', 'patients', 'news_articles', 'pre_registrations', 'patient_documents'];

export default function AuditLogs() {
  const [search, setSearch] = useState('');
  const [action, setAction] = useState('All');
  const [resource, setResource] = useState('All');

  const filtered = mockAuditLogs.filter(log => {
    const matchSearch = log.user.toLowerCase().includes(search.toLowerCase()) || log.detail.toLowerCase().includes(search.toLowerCase());
    const matchAction = action === 'All' || log.action === action;
    const matchResource = resource === 'All' || log.resource === resource;
    return matchSearch && matchAction && matchResource;
  });

  function fmtTs(iso: string) {
    return new Date(iso).toLocaleDateString('en-GH', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' });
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
          <span className="font-bold">Audit logs are immutable.</span> All entries are append-only and cannot be deleted. Requires Supabase connection for real-time logging. Showing demo data.
        </p>
      </div>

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
              <th className="text-left px-5 py-3 font-semibold">IP Address</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(log => (
              <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3 text-[11px] text-gray-500 font-mono whitespace-nowrap">{fmtTs(log.timestamp)}</td>
                <td className="px-5 py-3 text-sm text-gray-700 max-w-[180px] truncate">{log.user}</td>
                <td className="px-5 py-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold border ${actionColors[log.action] ?? 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                    {log.action}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span className="text-[11px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium font-mono">{log.resource}</span>
                </td>
                <td className="px-5 py-3 text-xs text-gray-700 max-w-[240px] truncate" title={log.detail}>{log.detail}</td>
                <td className="px-5 py-3 text-[11px] text-gray-400 font-mono">{log.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <ScrollText size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-500">No audit entries match your filters</p>
          </div>
        )}

        <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>Showing {filtered.length} of {mockAuditLogs.length} log entries (demo)</span>
          <span className="text-gray-400">Logs retained for 12 months</span>
        </div>
      </div>
    </div>
  );
}
