import { useState } from 'react';
import { Users, Plus, Edit2, Trash2, Phone, Mail, UserSquare2 } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import BadgePill from '../../components/BadgePill';
import SearchBar from '../../components/SearchBar';
import { mockStaff } from '../../data/mockData';

const departments = ['All', 'OPD', 'Cardiology', 'Maternity', 'Laboratory', 'ICU', 'Emergency'];
const tabs = ['All Staff', 'Doctors', 'Nurses', 'Team Display'];

export default function StaffManagement() {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [activeTab, setActiveTab] = useState('All Staff');

  const filtered = mockStaff.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.role.toLowerCase().includes(search.toLowerCase());
    const matchDept = department === 'All' || s.department === department;
    const matchTab = activeTab === 'All Staff'
      || (activeTab === 'Doctors' && s.role.startsWith('Dr.'))
      || (activeTab === 'Nurses' && s.role.toLowerCase().includes('nurse'));
    return matchSearch && matchDept && matchTab;
  });

  return (
    <div className="max-w-[1200px]">
      <PageHeader
        title="Staff Management"
        subtitle={`${mockStaff.length} staff members registered`}
        icon={Users}
        actions={
          <>
            <button className="flex items-center gap-2 text-sm border border-gray-200 text-gray-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-gray-50 bg-white transition-colors">
              <UserSquare2 size={16} />
              Manage Team Display
            </button>
            <button className="flex items-center gap-2 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors shadow-sm">
              <Plus size={16} />
              Add Staff
            </button>
          </>
        }
      />

      {/* Tabs */}
      <div className="flex gap-1 mb-5 border-b border-gray-200">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-semibold transition-colors border-b-2 -mb-px ${
              activeTab === tab
                ? 'border-[#D6001C] text-[#D6001C]'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <SearchBar value={search} onChange={setSearch} placeholder="Search name or role…" className="w-72" />
        <select
          value={department}
          onChange={e => setDepartment(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 bg-white text-gray-700"
        >
          {departments.map(d => <option key={d}>{d}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-[11px] text-gray-500 uppercase tracking-wider">
              <th className="text-left px-5 py-3 font-semibold">Staff Member</th>
              <th className="text-left px-5 py-3 font-semibold">Role</th>
              <th className="text-left px-5 py-3 font-semibold">Department</th>
              <th className="text-left px-5 py-3 font-semibold">Status</th>
              <th className="text-left px-5 py-3 font-semibold">Contact</th>
              <th className="text-left px-5 py-3 font-semibold">Joined</th>
              <th className="text-right px-5 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(s => (
              <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#D6001C]/10 flex items-center justify-center text-[#D6001C] font-bold text-sm shrink-0">
                      {s.name.split(' ').slice(-1)[0].charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{s.name}</p>
                      <p className="text-[11px] text-gray-400">{s.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm text-gray-700">{s.role}</td>
                <td className="px-5 py-3.5">
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full font-medium">{s.department}</span>
                </td>
                <td className="px-5 py-3.5"><BadgePill status={s.status} /></td>
                <td className="px-5 py-3.5">
                  <div className="flex flex-col gap-0.5">
                    <a href={`tel:${s.phone}`} className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-[#D6001C]">
                      <Phone size={11} />{s.phone}
                    </a>
                    <a href={`mailto:${s.email}`} className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-[#D6001C]">
                      <Mail size={11} />{s.email}
                    </a>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm text-gray-500">{s.joinDate}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#D6001C] hover:bg-red-50 transition-colors" title="Edit">
                      <Edit2 size={15} />
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors" title="Remove">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <Users size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-500">No staff members found</p>
          </div>
        )}

        <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>Showing {filtered.length} of {mockStaff.length} staff members</span>
          <span className="text-gray-400">Active: {mockStaff.filter(s => s.status === 'active').length} · On Leave: {mockStaff.filter(s => s.status === 'on_leave').length}</span>
        </div>
      </div>
    </div>
  );
}
