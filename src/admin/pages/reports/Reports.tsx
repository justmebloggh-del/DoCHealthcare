import { BarChart3, Download, TrendingUp, Users, Calendar, UserPlus, FileText } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import PageHeader from '../../components/PageHeader';
import { monthlyTrendData, revenueData, departmentLoadData } from '../../data/mockData';

const reports = [
  { id: 1, title: 'Monthly Patient Summary', desc: 'Total patients, new registrations, returning patients', icon: Users, period: 'June 2026' },
  { id: 2, title: 'Appointment Analytics', desc: 'Appointment volume, completion rate, cancellation analysis', icon: Calendar, period: 'June 2026' },
  { id: 3, title: 'Revenue Report', desc: 'Revenue by department, outstanding balances', icon: TrendingUp, period: 'June 2026' },
  { id: 4, title: 'Pre-Registration Report', desc: 'Approval rates, turnaround time, source analysis', icon: UserPlus, period: 'June 2026' },
  { id: 5, title: 'Staff Performance Summary', desc: 'Appointments handled per doctor, patient satisfaction', icon: Users, period: 'June 2026' },
  { id: 6, title: 'Full Audit Export', desc: 'Complete system activity log with timestamps', icon: FileText, period: 'All time' },
];

export default function Reports() {
  return (
    <div className="max-w-[1200px]">
      <PageHeader
        title="Reports & Analytics"
        subtitle="Generate, export, and schedule operational reports"
        icon={BarChart3}
        actions={
          <button className="flex items-center gap-2 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors shadow-sm">
            <Download size={16} />
            Export All
          </button>
        }
      />

      {/* Quick KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Patients (2026)', value: '1,247', change: '+18%' },
          { label: 'Appointments (2026)', value: '3,283', change: '+22%' },
          { label: 'Revenue (2026)', value: 'GHS 238K', change: '+11%' },
          { label: 'Pre-Regs Approved', value: '89%', change: '+5%' },
        ].map(kpi => (
          <div key={kpi.label} className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
            <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
            <p className="text-xs text-gray-500 mt-1">{kpi.label}</p>
            <p className="text-xs text-green-600 font-bold mt-0.5">{kpi.change} YTD</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs">
          <h3 className="font-bold text-gray-900 mb-1">Patient Volume Trend</h3>
          <p className="text-xs text-gray-500 mb-4">Monthly patients and appointments</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyTrendData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="rGradPat" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D6001C" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#D6001C" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb' }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="patients" name="Patients" stroke="#D6001C" strokeWidth={2} fill="url(#rGradPat)" dot={false} />
              <Area type="monotone" dataKey="appointments" name="Appointments" stroke="#3B82F6" strokeWidth={2} fill="none" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs">
          <h3 className="font-bold text-gray-900 mb-1">Revenue by Month (GHS)</h3>
          <p className="text-xs text-gray-500 mb-4">2026 revenue performance</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={revenueData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v: number) => [`GHS ${v.toLocaleString()}`, 'Revenue']} contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb' }} />
              <Bar dataKey="revenue" name="Revenue" fill="#D6001C" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Report cards */}
      <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">Available Reports</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {reports.map(r => {
          const Icon = r.icon;
          return (
            <div key={r.id} className="bg-white border border-gray-200 rounded-xl p-5 hover:border-[#D6001C]/30 hover:shadow-sm transition-all group">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-[#D6001C]/10 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-[#D6001C]" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-gray-900">{r.title}</h3>
                  <p className="text-xs text-gray-400 mt-0.5">{r.desc}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{r.period}</span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="text-xs font-semibold text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">PDF</button>
                  <button className="text-xs font-semibold text-[#D6001C] border border-[#D6001C]/30 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors">Excel</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
