import { useState } from 'react';
import { User, Plus, Edit2, FileText, Eye, Phone, Mail } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import BadgePill from '../../components/BadgePill';
import SearchBar from '../../components/SearchBar';
import { mockPatients } from '../../data/mockData';

const statuses = ['All', 'active', 'inactive'];
const tabs = ['Patient Records', 'Portal Accounts', 'Medical Documents'];

function age(dob: string) {
  return new Date().getFullYear() - new Date(dob).getFullYear();
}

export default function PatientManagement() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [activeTab, setActiveTab] = useState('Patient Records');

  const filtered = mockPatients.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = status === 'All' || p.status === status;
    return matchSearch && matchStatus;
  });

  return (
    <div className="max-w-[1200px]">
      <PageHeader
        title="Patient Management"
        subtitle={`${mockPatients.length} patient records`}
        icon={User}
        actions={
          <button className="flex items-center gap-2 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors shadow-sm">
            <Plus size={16} />
            Add Patient
          </button>
        }
      />

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Patients', count: mockPatients.length, cls: 'border-[#D6001C]/20 bg-red-50/30' },
          { label: 'Active', count: mockPatients.filter(p => p.status === 'active').length, cls: 'border-green-200 bg-green-50' },
          { label: 'Outstanding Balance', count: `GHS ${mockPatients.reduce((s, p) => s + p.balance, 0).toLocaleString()}`, cls: 'border-amber-200 bg-amber-50' },
        ].map(s => (
          <div key={s.label} className={`border rounded-xl p-4 ${s.cls}`}>
            <p className="text-2xl font-bold text-gray-900">{s.count}</p>
            <p className="text-xs text-gray-500 mt-0.5 font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 border-b border-gray-200">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-semibold transition-colors border-b-2 -mb-px ${
              activeTab === tab ? 'border-[#D6001C] text-[#D6001C]' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Patient Records' && (
        <>
          <div className="flex flex-wrap gap-3 mb-4">
            <SearchBar value={search} onChange={setSearch} placeholder="Search name or patient ID…" className="w-72" />
            <select
              value={status}
              onChange={e => setStatus(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 bg-white text-gray-700"
            >
              {statuses.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-[11px] text-gray-500 uppercase tracking-wider">
                  <th className="text-left px-5 py-3 font-semibold">Patient</th>
                  <th className="text-left px-5 py-3 font-semibold">Age</th>
                  <th className="text-left px-5 py-3 font-semibold">Contact</th>
                  <th className="text-left px-5 py-3 font-semibold">Last Visit</th>
                  <th className="text-left px-5 py-3 font-semibold">Status</th>
                  <th className="text-right px-5 py-3 font-semibold">Balance</th>
                  <th className="text-right px-5 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-sm shrink-0">
                          {p.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{p.name}</p>
                          <p className="text-[11px] text-gray-400">{p.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-700">{age(p.dob)} yrs</td>
                    <td className="px-5 py-3.5">
                      <div className="flex flex-col gap-0.5">
                        <a href={`tel:${p.phone}`} className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-[#D6001C]"><Phone size={11} />{p.phone}</a>
                        {p.email && <a href={`mailto:${p.email}`} className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-[#D6001C]"><Mail size={11} />{p.email}</a>}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-500">{p.lastVisit}</td>
                    <td className="px-5 py-3.5"><BadgePill status={p.status} /></td>
                    <td className="px-5 py-3.5 text-right">
                      {p.balance > 0 ? (
                        <span className="text-sm font-bold text-amber-600">GHS {p.balance}</span>
                      ) : (
                        <span className="text-sm text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors" title="View"><Eye size={15} /></button>
                        <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#D6001C] hover:bg-red-50 transition-colors" title="Edit"><Edit2 size={15} /></button>
                        <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-green-600 hover:bg-green-50 transition-colors" title="Documents"><FileText size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
              <span>Showing {filtered.length} of {mockPatients.length} patients</span>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40" disabled>Previous</button>
                <span className="px-3 py-1 bg-[#D6001C] text-white rounded-lg font-bold">1</span>
                <button className="px-3 py-1 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40" disabled>Next</button>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab !== 'Patient Records' && (
        <div className="bg-white border border-gray-200 rounded-xl shadow-xs p-12 text-center">
          <FileText size={40} className="text-gray-200 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-700">{activeTab}</h3>
          <p className="text-sm text-gray-400 mt-1">This module requires Supabase Storage connection to manage patient documents securely.</p>
          <button className="mt-4 text-sm text-[#D6001C] font-semibold border border-[#D6001C]/30 px-4 py-2 rounded-xl hover:bg-red-50 transition-colors">
            Connect Supabase to Enable
          </button>
        </div>
      )}
    </div>
  );
}
