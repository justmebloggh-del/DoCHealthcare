import { useEffect, useState } from 'react';
import { MessageSquare, Mail, Reply, Eye, Trash2, Phone, X } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import BadgePill from '../../components/BadgePill';
import SearchBar from '../../components/SearchBar';
import { supabase } from '../../../lib/supabaseClient';
import type { EnquiryRow } from '../../../types';

const tabs = ['Contact Messages', 'Email Notifications', 'Newsletter'];

export default function Communications() {
  const [activeTab, setActiveTab] = useState('Contact Messages');
  const [search, setSearch] = useState('');
  const [messages, setMessages] = useState<EnquiryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [viewing, setViewing] = useState<EnquiryRow | null>(null);

  async function loadMessages() {
    setLoading(true);
    setLoadError(null);
    const { data, error } = await supabase.from('enquiries').select('*').order('created_at', { ascending: false });
    if (error) setLoadError(error.message);
    else setMessages(data as EnquiryRow[]);
    setLoading(false);
  }

  useEffect(() => {
    loadMessages();
  }, []);

  const filteredMessages = messages.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) || m.subject.toLowerCase().includes(search.toLowerCase())
  );

  const unreadCount = messages.filter(m => m.status === 'unread').length;

  async function updateStatus(msg: EnquiryRow, status: EnquiryRow['status']) {
    const { error } = await supabase.from('enquiries').update({ status }).eq('id', msg.id);
    if (error) {
      alert(`Could not update message: ${error.message}`);
      return;
    }
    loadMessages();
  }

  function openMessage(msg: EnquiryRow) {
    setViewing(msg);
    if (msg.status === 'unread') updateStatus(msg, 'read');
  }

  async function deleteMessage(msg: EnquiryRow) {
    if (!confirm(`Delete the message from ${msg.name}?`)) return;
    const { error } = await supabase.from('enquiries').delete().eq('id', msg.id);
    if (error) {
      alert(`Could not delete message: ${error.message}`);
      return;
    }
    loadMessages();
  }

  return (
    <div className="max-w-[1100px]">
      <PageHeader
        title="Communication"
        subtitle="Manage contact messages, email notifications, and newsletter subscribers"
        icon={MessageSquare}
      />

      {/* Tabs */}
      <div className="flex gap-1 mb-5 border-b border-gray-200">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold transition-colors border-b-2 -mb-px ${
              activeTab === tab ? 'border-[#D6001C] text-[#D6001C]' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
            {tab === 'Contact Messages' && unreadCount > 0 && (
              <span className="text-[11px] font-bold px-1.5 py-0.5 rounded-full bg-[#D6001C] text-white">{unreadCount}</span>
            )}
          </button>
        ))}
      </div>

      {activeTab === 'Contact Messages' && (
        <>
          {loadError && (
            <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
              Failed to load messages: {loadError}
            </div>
          )}

          <div className="mb-4">
            <SearchBar value={search} onChange={setSearch} placeholder="Search sender or subject…" className="w-72" />
          </div>

          <div className="space-y-3">
            {filteredMessages.map(msg => (
              <div key={msg.id} className={`bg-white border rounded-xl p-5 hover:border-gray-300 transition-colors ${msg.status === 'unread' ? 'border-l-4 border-l-[#D6001C]' : 'border-gray-200'}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-600 shrink-0">
                      {msg.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-bold text-gray-900">{msg.name}</p>
                        <BadgePill status={msg.status} />
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-3 flex-wrap">
                        {msg.email && <span className="flex items-center gap-1"><Mail size={11} />{msg.email}</span>}
                        {msg.phone && <span className="flex items-center gap-1"><Phone size={11} />{msg.phone}</span>}
                      </p>
                      <p className="text-sm font-semibold text-gray-800 mt-2">{msg.subject}</p>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">{msg.message}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="text-[10px] text-gray-400">{new Date(msg.created_at).toLocaleDateString('en-GH', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                    <div className="flex gap-1">
                      <button onClick={() => openMessage(msg)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors" title="View">
                        <Eye size={15} />
                      </button>
                      <button onClick={() => updateStatus(msg, 'replied')} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#D6001C] hover:bg-red-50 transition-colors" title="Mark as replied">
                        <Reply size={15} />
                      </button>
                      <button onClick={() => deleteMessage(msg)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors" title="Delete">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {!loading && filteredMessages.length === 0 && (
              <div className="bg-white border border-gray-200 rounded-xl py-12 text-center">
                <MessageSquare size={32} className="text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500">No messages found</p>
              </div>
            )}
          </div>
        </>
      )}

      {activeTab === 'Email Notifications' && (
        <div className="bg-white border border-gray-200 rounded-xl p-8 space-y-6">
          <h3 className="font-bold text-gray-900">Email Notification Templates</h3>
          <div className="space-y-3">
            {[
              { name: 'Appointment Confirmation', status: 'enabled', last: '2026-06-14' },
              { name: 'Pre-Registration Received', status: 'enabled', last: '2026-06-10' },
              { name: 'Pre-Registration Approved', status: 'enabled', last: '2026-06-10' },
              { name: 'Appointment Reminder (24hr)', status: 'disabled', last: '—' },
              { name: 'Patient Portal Welcome', status: 'enabled', last: '2026-06-01' },
            ].map(t => (
              <div key={t.name} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-gray-400" />
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{t.name}</p>
                    <p className="text-xs text-gray-400">Last edited: {t.last}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <BadgePill status={t.status} label={t.status === 'enabled' ? 'Enabled' : 'Disabled'} />
                  <button className="text-sm text-[#D6001C] font-semibold hover:underline">Edit</button>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400">Requires Supabase + SendGrid/Resend integration for live email delivery.</p>
        </div>
      )}

      {activeTab === 'Newsletter' && (
        <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">
          <Mail size={40} className="text-gray-200 mx-auto mb-4" />
          <h3 className="font-semibold text-gray-700 mb-2">Newsletter Management</h3>
          <p className="text-sm text-gray-400 mb-4">Manage subscriber lists, compose campaigns, and track open rates.<br />Requires Mailchimp / Resend API integration.</p>
          <button className="text-sm text-[#D6001C] font-semibold border border-[#D6001C]/30 px-5 py-2.5 rounded-xl hover:bg-red-50 transition-colors">
            Configure Integration
          </button>
        </div>
      )}

      {/* View message modal */}
      {viewing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div>
                <h3 className="text-base font-bold text-gray-900">{viewing.subject}</h3>
                <p className="text-xs text-gray-400 mt-0.5">{viewing.name} &bull; {new Date(viewing.created_at).toLocaleString()}</p>
              </div>
              <button onClick={() => setViewing(null)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4 text-xs text-gray-500">
                {viewing.email && <span className="flex items-center gap-1"><Mail size={12} />{viewing.email}</span>}
                {viewing.phone && <span className="flex items-center gap-1"><Phone size={12} />{viewing.phone}</span>}
              </div>
              <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">{viewing.message}</p>
              <div className="flex justify-end gap-2 pt-2">
                {viewing.email && (
                  <a href={`mailto:${viewing.email}`} className="px-4 py-2.5 text-sm font-bold text-white bg-[#D6001C] hover:bg-[#b91c1c] rounded-xl transition-colors">
                    Reply by Email
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
