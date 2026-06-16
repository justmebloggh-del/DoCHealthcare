import { useState } from 'react';
import { Calendar, Check, X, RotateCcw, Filter, ChevronDown } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import BadgePill from '../../components/BadgePill';
import SearchBar from '../../components/SearchBar';
import { mockAppointments } from '../../data/mockData';

const statuses = ['All', 'confirmed', 'pending', 'cancelled'];
const doctors = ['All', 'Dr. Kwame Asante', 'Dr. Abena Mensah', 'Dr. Kofi Boateng', 'Dr. Ama Owusu'];

export default function AppointmentManagement() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [doctor, setDoctor] = useState('All');

  const filtered = mockAppointments.filter(a => {
    const matchSearch = a.patient.toLowerCase().includes(search.toLowerCase()) || a.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = status === 'All' || a.status === status;
    const matchDoctor = doctor === 'All' || a.doctor === doctor;
    return matchSearch && matchStatus && matchDoctor;
  });

  const counts = {
    total: mockAppointments.length,
    confirmed: mockAppointments.filter(a => a.status === 'confirmed').length,
    pending: mockAppointments.filter(a => a.status === 'pending').length,
    cancelled: mockAppointments.filter(a => a.status === 'cancelled').length,
  };

  return (
    <div className="max-w-[1200px]">
      <PageHeader
        title="Appointment Management"
        subtitle="View and manage all patient appointments"
        icon={Calendar}
        actions={
          <button className="flex items-center gap-2 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors shadow-sm">
            <Calendar size={16} />
            New Appointment
          </button>
        }
      />

      {/* Summary */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total', count: counts.total, cls: 'border-gray-200 bg-white', text: 'text-gray-900' },
          { label: 'Confirmed', count: counts.confirmed, cls: 'border-green-200 bg-green-50', text: 'text-green-700' },
          { label: 'Pending', count: counts.pending, cls: 'border-amber-200 bg-amber-50', text: 'text-amber-700' },
          { label: 'Cancelled', count: counts.cancelled, cls: 'border-red-200 bg-red-50', text: 'text-red-700' },
        ].map(s => (
          <div key={s.label} className={`border rounded-xl p-4 ${s.cls}`}>
            <p className={`text-2xl font-bold ${s.text}`}>{s.count}</p>
            <p className="text-xs text-gray-500 mt-0.5 font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <SearchBar value={search} onChange={setSearch} placeholder="Search patient or appointment ID…" className="w-72" />
        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 bg-white text-gray-700"
        >
          {statuses.map(s => <option key={s}>{s}</option>)}
        </select>
        <select
          value={doctor}
          onChange={e => setDoctor(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 bg-white text-gray-700"
        >
          {doctors.map(d => <option key={d}>{d}</option>)}
        </select>
        <button className="flex items-center gap-1.5 text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-600 hover:bg-gray-50 bg-white">
          <Filter size={14} />
          Date range
          <ChevronDown size={12} className="text-gray-400" />
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-[11px] text-gray-500 uppercase tracking-wider">
              <th className="text-left px-5 py-3 font-semibold">ID</th>
              <th className="text-left px-5 py-3 font-semibold">Patient</th>
              <th className="text-left px-5 py-3 font-semibold">Doctor</th>
              <th className="text-left px-5 py-3 font-semibold">Date & Time</th>
              <th className="text-left px-5 py-3 font-semibold">Type</th>
              <th className="text-left px-5 py-3 font-semibold">Status</th>
              <th className="text-right px-5 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(a => (
              <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3.5 text-[11px] text-gray-400 font-mono">{a.id}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-xs shrink-0">
                      {a.patient.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{a.patient}</p>
                      <p className="text-[10px] text-gray-400">{a.patientId}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm text-gray-700">{a.doctor}</td>
                <td className="px-5 py-3.5">
                  <p className="text-sm font-semibold text-gray-800">{a.date}</p>
                  <p className="text-[11px] text-gray-500 font-mono">{a.time}</p>
                </td>
                <td className="px-5 py-3.5 text-sm text-gray-600 max-w-[160px] truncate">{a.type}</td>
                <td className="px-5 py-3.5"><BadgePill status={a.status} /></td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    {a.status === 'pending' && (
                      <>
                        <button className="flex items-center gap-1 text-[11px] font-semibold text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-lg hover:bg-green-100 transition-colors">
                          <Check size={12} />Confirm
                        </button>
                        <button className="flex items-center gap-1 text-[11px] font-semibold text-red-600 bg-red-50 border border-red-200 px-2.5 py-1 rounded-lg hover:bg-red-100 transition-colors">
                          <X size={12} />Cancel
                        </button>
                      </>
                    )}
                    {a.status === 'confirmed' && (
                      <button className="flex items-center gap-1 text-[11px] font-semibold text-blue-600 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-lg hover:bg-blue-100 transition-colors">
                        <RotateCcw size={12} />Reschedule
                      </button>
                    )}
                    {a.status === 'cancelled' && (
                      <button className="flex items-center gap-1 text-[11px] font-semibold text-gray-500 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-lg hover:bg-gray-100 transition-colors">
                        <RotateCcw size={12} />Restore
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <Calendar size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-500">No appointments match your filters</p>
          </div>
        )}

        <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>Showing {filtered.length} of {mockAppointments.length} appointments</span>
          <span className="text-gray-400">All dates shown in local time (GMT)</span>
        </div>
      </div>
    </div>
  );
}
