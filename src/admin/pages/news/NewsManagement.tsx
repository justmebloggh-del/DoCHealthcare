import { useState } from 'react';
import { Newspaper, Plus, Edit2, Eye, Trash2, Filter } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import BadgePill from '../../components/BadgePill';
import SearchBar from '../../components/SearchBar';
import { mockNewsArticles } from '../../data/mockData';

const categories = ['All', 'Clinic Updates', 'Health Education', 'Community Events'];
const statuses = ['All', 'published', 'draft', 'scheduled'];

export default function NewsManagement() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');

  const filtered = mockNewsArticles.filter(a => {
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) || a.author.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || a.category === category;
    const matchStatus = status === 'All' || a.status === status;
    return matchSearch && matchCat && matchStatus;
  });

  return (
    <div className="max-w-[1200px]">
      <PageHeader
        title="News & Publications"
        subtitle={`${mockNewsArticles.length} articles total`}
        icon={Newspaper}
        actions={
          <button className="flex items-center gap-2 bg-[#D6001C] hover:bg-[#b91c1c] text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors shadow-sm">
            <Plus size={16} />
            New Article
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Published', count: mockNewsArticles.filter(a => a.status === 'published').length, color: 'text-green-600 bg-green-50 border-green-200' },
          { label: 'Drafts', count: mockNewsArticles.filter(a => a.status === 'draft').length, color: 'text-gray-600 bg-gray-50 border-gray-200' },
          { label: 'Scheduled', count: mockNewsArticles.filter(a => a.status === 'scheduled').length, color: 'text-blue-600 bg-blue-50 border-blue-200' },
          { label: 'Total Views', count: mockNewsArticles.reduce((s, a) => s + a.views, 0).toLocaleString(), color: 'text-[#D6001C] bg-red-50 border-red-200' },
        ].map(s => (
          <div key={s.label} className={`border rounded-xl p-4 ${s.color.split(' ').slice(1).join(' ')}`}>
            <p className={`text-2xl font-bold ${s.color.split(' ')[0]}`}>{s.count}</p>
            <p className="text-xs text-gray-500 mt-0.5 font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <SearchBar value={search} onChange={setSearch} placeholder="Search articles or authors…" className="w-72" />
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 bg-white text-gray-700"
        >
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D6001C]/25 bg-white text-gray-700"
        >
          {statuses.map(s => <option key={s}>{s}</option>)}
        </select>
        <button className="flex items-center gap-1.5 text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-600 hover:bg-gray-50 bg-white">
          <Filter size={14} />
          More filters
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-[11px] text-gray-500 uppercase tracking-wider">
              <th className="text-left px-5 py-3 font-semibold">Title</th>
              <th className="text-left px-5 py-3 font-semibold">Category</th>
              <th className="text-left px-5 py-3 font-semibold">Author</th>
              <th className="text-left px-5 py-3 font-semibold">Status</th>
              <th className="text-left px-5 py-3 font-semibold">Published</th>
              <th className="text-right px-5 py-3 font-semibold">Views</th>
              <th className="text-right px-5 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(article => (
              <tr key={article.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3.5">
                  <p className="text-sm font-semibold text-gray-900 max-w-[280px] truncate">{article.title}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{article.id}</p>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full font-medium">{article.category}</span>
                </td>
                <td className="px-5 py-3.5 text-sm text-gray-600">{article.author}</td>
                <td className="px-5 py-3.5"><BadgePill status={article.status} /></td>
                <td className="px-5 py-3.5 text-sm text-gray-500">{article.publishDate ?? '—'}</td>
                <td className="px-5 py-3.5 text-right text-sm text-gray-600 font-mono">{article.views.toLocaleString()}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors" title="Preview">
                      <Eye size={15} />
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#D6001C] hover:bg-red-50 transition-colors" title="Edit">
                      <Edit2 size={15} />
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors" title="Delete">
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
            <Newspaper size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-500">No articles match your filters</p>
          </div>
        )}

        <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>Showing {filtered.length} of {mockNewsArticles.length} articles</span>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40" disabled>Previous</button>
            <span className="px-3 py-1 bg-[#D6001C] text-white rounded-lg font-bold">1</span>
            <button className="px-3 py-1 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40" disabled>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
