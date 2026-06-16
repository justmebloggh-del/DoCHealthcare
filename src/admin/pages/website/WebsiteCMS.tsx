import { Globe, Home, Info, Stethoscope, Building2, Image as ImageIcon, Star, HelpCircle, Edit2, Eye, Clock } from 'lucide-react';
import PageHeader from '../../components/PageHeader';

const pages = [
  { id: 'homepage', label: 'Homepage', icon: Home, lastEdited: '2026-06-14', status: 'live', desc: 'Hero section, quick stats, call-to-action banners' },
  { id: 'about', label: 'About Us', icon: Info, lastEdited: '2026-06-01', status: 'live', desc: 'Mission, vision, leadership team profiles' },
  { id: 'services', label: 'Services & Departments', icon: Stethoscope, lastEdited: '2026-05-28', status: 'live', desc: 'All clinical departments and diagnostic services' },
  { id: 'departments', label: 'Departments', icon: Building2, lastEdited: '2026-05-20', status: 'live', desc: 'Individual department pages with staff listings' },
  { id: 'gallery', label: 'Photo Gallery', icon: ImageIcon, lastEdited: '2026-04-15', status: 'live', desc: 'Clinic facility images and event photos' },
  { id: 'testimonials', label: 'Testimonials', icon: Star, lastEdited: '2026-06-10', status: 'live', desc: 'Patient success stories and reviews' },
  { id: 'faqs', label: 'FAQs', icon: HelpCircle, lastEdited: '2026-03-22', status: 'live', desc: 'Frequently asked questions about services' },
];

export default function WebsiteCMS() {
  return (
    <div className="max-w-[1000px]">
      <PageHeader
        title="Website CMS"
        subtitle="Manage your public-facing website content and pages"
        icon={Globe}
        actions={
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm border border-gray-200 text-gray-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-gray-50 bg-white transition-colors"
          >
            <Eye size={16} />
            View Live Site
          </a>
        }
      />

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-start gap-3">
        <Globe size={18} className="text-blue-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-blue-800">Website Integration</p>
          <p className="text-xs text-blue-600 mt-0.5">Content changes made here will be reflected on the live website after the next deployment. The current site is statically rendered — connect Supabase CMS for real-time updates.</p>
        </div>
      </div>

      {/* Page cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {pages.map(page => {
          const Icon = page.icon;
          return (
            <div key={page.id} className="bg-white border border-gray-200 rounded-xl p-5 hover:border-[#D6001C]/30 hover:shadow-sm transition-all group">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#D6001C]/10 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-[#D6001C]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">{page.label}</h3>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                      <span className="text-[10px] text-green-600 font-semibold uppercase tracking-wider">Live</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors" title="Preview">
                    <Eye size={15} />
                  </button>
                  <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#D6001C] hover:bg-red-50 transition-colors" title="Edit">
                    <Edit2 size={15} />
                  </button>
                </div>
              </div>

              <p className="text-xs text-gray-500 mb-3">{page.desc}</p>

              <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
                <Clock size={11} />
                <span>Last edited: {page.lastEdited}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* SEO Panel */}
      <div className="mt-6 bg-white border border-gray-200 rounded-xl p-6">
        <h3 className="font-bold text-gray-900 mb-4">Global SEO Settings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Site Title</label>
            <input defaultValue="DOC Healthcare — Diagnostic & Clinical Centre, Teshie Accra" className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 focus:border-[#D6001C]" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Meta Keywords</label>
            <input defaultValue="hospital ghana, accra clinic, ECG, lab test, OPD, Teshie" className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 focus:border-[#D6001C]" />
          </div>
          <div className="md:col-span-2 space-y-1.5">
            <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Meta Description</label>
            <textarea defaultValue="DOC Healthcare provides accredited diagnostics, Ambulatory ECG monitoring, hormonal screenings, and 24/7 pharmacy deliveries in Teshie, Accra, Ghana." rows={2} className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 focus:border-[#D6001C] resize-none" />
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <button className="bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-colors">Save SEO Settings</button>
        </div>
      </div>
    </div>
  );
}
