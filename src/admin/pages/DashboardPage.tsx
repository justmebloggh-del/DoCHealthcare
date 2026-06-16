import { ReactNode, ElementType } from 'react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
  Users, Calendar, UserPlus, TrendingUp, BedDouble, Newspaper,
  Clock, AlertCircle, CheckCircle2, Activity
} from 'lucide-react';
import StatCard from '../components/StatCard';
import BadgePill from '../components/BadgePill';
import {
  mockStats, monthlyTrendData, departmentLoadData,
  appointmentTypeData, revenueData, recentActivity,
  mockPreRegistrations, mockAppointments
} from '../data/mockData';

const BRAND_RED = '#D6001C';

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">{children}</h2>;
}

function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`bg-white rounded-xl border border-gray-200 p-5 shadow-xs ${className}`}>{children}</div>;
}

const activityIcons: Record<string, ElementType> = {
  appointment: Calendar,
  registration: UserPlus,
  patient: Users,
  news: Newspaper,
  staff: Users,
  system: Activity,
};

export default function DashboardPage() {
  const pendingPreregs = mockPreRegistrations.filter(p => p.status === 'pending');
  const todayAppointments = mockAppointments.filter(a => a.date === '2026-06-16');

  return (
    <div className="space-y-6 max-w-[1400px]">
      {/* Welcome bar */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Good morning, Demo Admin 👋</h1>
          <p className="text-sm text-gray-500 mt-0.5">Monday, 16 June 2026 — DOC Healthcare Teshie</p>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-2 rounded-xl text-xs font-semibold">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          All Systems Operational
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          label="Total Patients"
          value={mockStats.totalPatients}
          icon={Users}
          iconBg="bg-blue-50"
          change={8.2}
        />
        <StatCard
          label="Today's Appointments"
          value={mockStats.todayAppointments}
          icon={Calendar}
          iconBg="bg-indigo-50"
          change={12.5}
        />
        <StatCard
          label="Active Staff"
          value={mockStats.activeStaff}
          icon={Users}
          iconBg="bg-emerald-50"
          change={2.1}
        />
        <StatCard
          label="Pre-Regs (Month)"
          value={mockStats.preRegistrationsThisMonth}
          icon={UserPlus}
          iconBg="bg-orange-50"
          change={21.4}
          accent
        />
        <StatCard
          label="Monthly Revenue"
          value={`GHS ${mockStats.monthlyRevenue.toLocaleString()}`}
          icon={TrendingUp}
          iconBg="bg-green-50"
          change={6.3}
        />
        <StatCard
          label="Pending Pre-Regs"
          value={mockStats.pendingPreRegistrations}
          icon={AlertCircle}
          iconBg="bg-red-50"
          change={-3.7}
          changeLabel="vs yesterday"
        />
      </div>

      {/* Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
          <AlertCircle size={18} className="text-amber-600 shrink-0" />
          <p className="text-sm text-amber-800"><span className="font-bold">14 pre-registrations</span> awaiting review</p>
        </div>
        <div className="flex items-center gap-3 bg-blue-50 border border-blue-200 rounded-xl px-4 py-3">
          <Clock size={18} className="text-blue-600 shrink-0" />
          <p className="text-sm text-blue-800"><span className="font-bold">4 appointments</span> pending confirmation</p>
        </div>
        <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
          <CheckCircle2 size={18} className="text-green-600 shrink-0" />
          <p className="text-sm text-green-800"><span className="font-bold">2 articles</span> ready to publish</p>
        </div>
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Monthly trend — 2/3 width */}
        <Card className="xl:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-bold text-gray-900">Patient & Appointment Trends</h3>
              <p className="text-xs text-gray-500 mt-0.5">6-month rolling overview</p>
            </div>
            <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full font-medium">Jan – Jun 2026</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyTrendData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="gradPatients" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={BRAND_RED} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={BRAND_RED} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradAppointments" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb' }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="patients" name="Patients" stroke={BRAND_RED} strokeWidth={2} fill="url(#gradPatients)" dot={false} />
              <Area type="monotone" dataKey="appointments" name="Appointments" stroke="#3B82F6" strokeWidth={2} fill="url(#gradAppointments)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Recent activity — 1/3 width */}
        <Card>
          <h3 className="font-bold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map(item => {
              const Icon = activityIcons[item.type] ?? Activity;
              return (
                <div key={item.id} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon size={13} className="text-gray-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-800 leading-snug">{item.message}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{item.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <button className="mt-4 w-full text-xs text-[#D6001C] font-semibold hover:underline">View full audit log →</button>
        </Card>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Department load */}
        <Card>
          <div className="mb-4">
            <h3 className="font-bold text-gray-900">Department Load</h3>
            <p className="text-xs text-gray-500 mt-0.5">Patients per department (this month)</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={departmentLoadData} layout="vertical" margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="department" type="category" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} width={80} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb' }} />
              <Bar dataKey="patients" name="Patients" fill={BRAND_RED} radius={[0, 4, 4, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Appointment types */}
        <Card>
          <div className="mb-4">
            <h3 className="font-bold text-gray-900">Appointment Types</h3>
            <p className="text-xs text-gray-500 mt-0.5">Distribution by category</p>
          </div>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={appointmentTypeData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                  {appointmentTypeData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-1.5 mt-2">
            {appointmentTypeData.map(d => (
              <div key={d.name} className="flex items-center gap-1.5 text-[11px] text-gray-600">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: d.color }} />
                {d.name} ({d.value}%)
              </div>
            ))}
          </div>
        </Card>

        {/* Revenue trend */}
        <Card>
          <div className="mb-4">
            <h3 className="font-bold text-gray-900">Revenue Trend</h3>
            <p className="text-xs text-gray-500 mt-0.5">Monthly revenue (GHS)</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={revenueData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v: number) => [`GHS ${v.toLocaleString()}`, 'Revenue']} contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb' }} />
              <Area type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} fill="url(#gradRevenue)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="text-gray-500">Jun 2026</span>
            <span className="font-bold text-green-600">GHS 45,280 ↑6.3%</span>
          </div>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Today's appointments */}
        <Card className="xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900">Today's Appointments</h3>
            <button className="text-xs text-[#D6001C] font-semibold hover:underline">View all →</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-gray-400 uppercase tracking-wider text-[10px]">
                  <th className="text-left pb-3 font-semibold">Patient</th>
                  <th className="text-left pb-3 font-semibold">Doctor</th>
                  <th className="text-left pb-3 font-semibold">Time</th>
                  <th className="text-left pb-3 font-semibold">Type</th>
                  <th className="text-left pb-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {todayAppointments.map(apt => (
                  <tr key={apt.id} className="hover:bg-gray-50">
                    <td className="py-2.5 font-semibold text-gray-800">{apt.patient}</td>
                    <td className="py-2.5 text-gray-600">{apt.doctor}</td>
                    <td className="py-2.5 text-gray-600 font-mono">{apt.time}</td>
                    <td className="py-2.5 text-gray-600 max-w-[140px] truncate">{apt.type}</td>
                    <td className="py-2.5"><BadgePill status={apt.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Pending pre-registrations */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900">Pending Pre-Regs</h3>
            <span className="text-xs bg-amber-100 text-amber-700 font-bold px-2 py-0.5 rounded-full border border-amber-200">{pendingPreregs.length}</span>
          </div>
          <div className="space-y-3">
            {pendingPreregs.slice(0, 5).map(reg => (
              <div key={reg.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="w-7 h-7 rounded-full bg-[#D6001C]/10 flex items-center justify-center shrink-0 text-[#D6001C] font-bold text-xs">
                  {reg.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-800 truncate">{reg.name}</p>
                  <p className="text-[10px] text-gray-500 truncate mt-0.5">{reg.reason}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">Requested: {reg.requestedDate}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-3 w-full text-xs text-[#D6001C] font-semibold hover:underline text-center">Review all →</button>
        </Card>
      </div>

      {/* Beds + quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Available Beds', value: mockStats.availableBeds, icon: BedDouble, color: 'text-blue-600 bg-blue-50' },
          { label: 'New Patients (Week)', value: mockStats.newPatientsThisWeek, icon: UserPlus, color: 'text-green-600 bg-green-50' },
          { label: 'Staff On Duty', value: 32, icon: Users, color: 'text-indigo-600 bg-indigo-50' },
          { label: 'Lab Tests Pending', value: 7, icon: Activity, color: 'text-orange-600 bg-orange-50' },
        ].map(item => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3 shadow-xs">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                <Icon size={18} />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">{item.value}</p>
                <p className="text-[11px] text-gray-500 leading-tight">{item.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
