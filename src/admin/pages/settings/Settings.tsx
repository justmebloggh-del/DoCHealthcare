import { useState } from 'react';
import { Settings as SettingsIcon, Globe, Mail, Bell, Database, Shield, Save } from 'lucide-react';
import PageHeader from '../../components/PageHeader';

const sections = ['General', 'Email & SMTP', 'Notifications', 'Backup & Storage', 'Security'];

export default function Settings() {
  const [activeSection, setActiveSection] = useState('General');

  return (
    <div className="max-w-[900px]">
      <PageHeader
        title="System Settings"
        subtitle="Configure your hospital management system"
        icon={SettingsIcon}
      />

      <div className="flex gap-6">
        {/* Sidebar nav */}
        <div className="w-48 shrink-0">
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xs">
            {[
              { label: 'General', icon: Globe },
              { label: 'Email & SMTP', icon: Mail },
              { label: 'Notifications', icon: Bell },
              { label: 'Backup & Storage', icon: Database },
              { label: 'Security', icon: Shield },
            ].map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => setActiveSection(label)}
                className={`w-full flex items-center gap-2.5 px-4 py-3 text-sm font-semibold transition-colors text-left border-b border-gray-100 last:border-0 ${
                  activeSection === label
                    ? 'bg-[#D6001C]/5 text-[#D6001C] border-l-2 border-l-[#D6001C]'
                    : 'text-gray-600 hover:bg-gray-50 border-l-2 border-l-transparent'
                }`}
              >
                <Icon size={15} className={activeSection === label ? 'text-[#D6001C]' : 'text-gray-400'} />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-xs">
            {activeSection === 'General' && (
              <div className="space-y-5">
                <h3 className="font-bold text-gray-900 border-b border-gray-100 pb-3">General Settings</h3>
                {[
                  { label: 'Hospital Name', value: 'DOC Healthcare' },
                  { label: 'Tagline', value: 'Your Health — Our Priority' },
                  { label: 'Primary Phone', value: '+233 24 123 4567' },
                  { label: 'Email Address', value: 'info@dochealthcare.com' },
                  { label: 'Main Location', value: 'Teshie Roman Junction, Accra, Ghana' },
                  { label: 'Emergency Phone', value: '+233 54 860 2855' },
                ].map(f => (
                  <div key={f.label} className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">{f.label}</label>
                    <input defaultValue={f.value} className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 focus:border-[#D6001C]" />
                  </div>
                ))}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Operating Hours</label>
                  <select className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 focus:border-[#D6001C]">
                    <option>24/7 — Fully Operational</option>
                    <option>Mon–Fri 8am–8pm</option>
                    <option>Mon–Sat 7am–9pm</option>
                  </select>
                </div>
              </div>
            )}

            {activeSection === 'Email & SMTP' && (
              <div className="space-y-5">
                <h3 className="font-bold text-gray-900 border-b border-gray-100 pb-3">Email & SMTP Configuration</h3>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800">
                  <p className="font-bold mb-1">Email not yet configured</p>
                  <p>Connect Supabase + a mail provider (SendGrid, Resend, or Mailgun) to enable transactional emails.</p>
                </div>
                {[
                  { label: 'SMTP Host', value: '' },
                  { label: 'SMTP Port', value: '587' },
                  { label: 'SMTP Username', value: '' },
                  { label: 'From Email', value: 'noreply@dochealthcare.com' },
                  { label: 'From Name', value: 'DOC Healthcare' },
                ].map(f => (
                  <div key={f.label} className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">{f.label}</label>
                    <input defaultValue={f.value} placeholder={f.value ? undefined : 'Not configured'} className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 focus:border-[#D6001C]" />
                  </div>
                ))}
                <button className="text-sm text-[#D6001C] border border-[#D6001C]/30 px-4 py-2 rounded-xl hover:bg-red-50 font-semibold">Test SMTP Connection</button>
              </div>
            )}

            {activeSection === 'Notifications' && (
              <div className="space-y-5">
                <h3 className="font-bold text-gray-900 border-b border-gray-100 pb-3">Notification Preferences</h3>
                {[
                  { label: 'New pre-registration received', enabled: true },
                  { label: 'Appointment confirmed', enabled: true },
                  { label: 'Appointment cancelled', enabled: true },
                  { label: 'New patient registered', enabled: false },
                  { label: 'Low bed availability (< 5)', enabled: true },
                  { label: 'Daily summary email', enabled: false },
                ].map(n => (
                  <div key={n.label} className="flex items-center justify-between py-2 border-b border-gray-50">
                    <p className="text-sm text-gray-700">{n.label}</p>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={n.enabled} className="sr-only peer" />
                      <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#D6001C]"></div>
                    </label>
                  </div>
                ))}
              </div>
            )}

            {activeSection === 'Backup & Storage' && (
              <div className="space-y-5">
                <h3 className="font-bold text-gray-900 border-b border-gray-100 pb-3">Backup & Storage</h3>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Database Size', value: '2.4 GB' },
                    { label: 'Storage Used', value: '14.8 GB' },
                    { label: 'Last Backup', value: '2026-06-16 03:00' },
                  ].map(s => (
                    <div key={s.label} className="border border-gray-200 rounded-xl p-4">
                      <p className="text-lg font-bold text-gray-900">{s.value}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Backup Schedule</label>
                  <select className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 focus:border-[#D6001C]">
                    <option>Daily at 3:00 AM</option>
                    <option>Every 6 hours</option>
                    <option>Weekly on Sunday</option>
                  </select>
                </div>
                <button className="flex items-center gap-2 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors">
                  <Database size={16} />
                  Trigger Manual Backup
                </button>
              </div>
            )}

            {activeSection === 'Security' && (
              <div className="space-y-5">
                <h3 className="font-bold text-gray-900 border-b border-gray-100 pb-3">Security Settings</h3>
                {[
                  { label: 'Force HTTPS', enabled: true },
                  { label: 'Require MFA for admin accounts', enabled: false },
                  { label: 'Session timeout (60 min)', enabled: true },
                  { label: 'IP allowlist for admin panel', enabled: false },
                  { label: 'Audit log all data access', enabled: true },
                  { label: 'Block failed login after 5 attempts', enabled: true },
                ].map(n => (
                  <div key={n.label} className="flex items-center justify-between py-2 border-b border-gray-50">
                    <p className="text-sm text-gray-700">{n.label}</p>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={n.enabled} className="sr-only peer" />
                      <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#D6001C]"></div>
                    </label>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-gray-100 flex justify-end">
              <button className="flex items-center gap-2 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-colors">
                <Save size={16} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
