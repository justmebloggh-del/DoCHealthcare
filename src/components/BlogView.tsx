import React, { useState } from 'react';
import { BLOG_ARTICLES, HOSPITAL_INFO } from '../data';
import { BlogArticle } from '../types';
import { 
  Search, 
  Clock, 
  User, 
  ArrowLeft, 
  Activity, 
  Share2, 
  HeartPulse, 
  ShieldCheck, 
  BookOpen, 
  ChevronRight,
  Sparkles,
  PhoneCall
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BlogViewProps {
  setCurrentPage?: (page: any) => void;
}

export default function BlogView({ setCurrentPage }: BlogViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedArticleId, setExpandedArticleId] = useState<string | null>(null);

  // Categories extracted from data
  const categories = ['All', 'Cardiovascular Health', 'Maternity & Obstetrics', 'Preventive Care'];

  // Filter logic
  const filteredArticles = BLOG_ARTICLES.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const expandedArticle = BLOG_ARTICLES.find(art => art.id === expandedArticleId);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Cardiovascular Health': return <Activity className="w-4 h-4 text-red-500" />;
      case 'Maternity & Obstetrics': return <HeartPulse className="w-4 h-4 text-rose-500" />;
      case 'Preventive Care': return <ShieldCheck className="w-4 h-4 text-emerald-500" />;
      default: return <BookOpen className="w-4 h-4 text-red-550" />;
    }
  };

  const getCategoryImage = (imgKey: string) => {
    // Elegant fallback picsum seeds
    switch (imgKey) {
      case 'blog_cardio': return 'https://picsum.photos/seed/cardiocare/800/450';
      case 'blog_maternity': return 'https://picsum.photos/seed/infantmaternity/800/450';
      case 'blog_labs': return 'https://picsum.photos/seed/pathologylab/800/450';
      default: return 'https://picsum.photos/seed/healthcheck/800/450';
    }
  };

  return (
    <div className="bg-white dark:bg-slate-950 min-h-[700px] py-12 font-sans text-slate-800 dark:text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <AnimatePresence mode="wait">
          {!expandedArticleId ? (
            /* ================= ARTICLE LIST VIEWS ================= */
            <motion.div
              key="list-mode"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
              id="blog-list-view"
            >
              
              {/* Blog Top Header */}
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="text-xs font-extrabold text-red-650 uppercase tracking-widest bg-red-50 dark:bg-red-950/40 px-3.5 py-1 rounded-full border border-red-100/30">
                  News &amp; Clinical Counsel
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  DOC HEALTHCARE Updates Hub
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-normal">
                  Read clinical tips written directly by our medical directors and certified doctors to secure your family wellness.
                </p>
              </div>

              {/* Filters & search line */}
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-50 dark:bg-slate-900 p-4.5 rounded-3xl border border-slate-100 dark:border-slate-805">
                
                {/* Category tab buttons */}
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 text-xs font-bold rounded-xl cursor-pointer transition-all ${
                        selectedCategory === cat
                          ? 'bg-red-600 text-white shadow-md'
                          : 'bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-350 hover:bg-slate-100 border border-slate-150'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Search Box input */}
                <div className="relative w-full md:w-80">
                  <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-400 pointer-events-none">
                    <Search size={14} />
                  </span>
                  <input
                    type="text"
                    placeholder="Search health topics..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs outline-none focus:ring-2 focus:ring-red-500"
                    id="blog-search-field"
                  />
                </div>

              </div>

              {/* Articles Grid layout */}
              {filteredArticles.length === 0 ? (
                <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-3xl p-6">
                  <span className="text-4xl">📚</span>
                  <h3 className="font-bold text-slate-700 dark:text-slate-300 mt-4">No matching articles found</h3>
                  <p className="text-xs text-slate-450 mt-1">Try searching another phrase or resetting the category tabs.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredArticles.map(article => (
                    <article 
                      key={article.id}
                      className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-805 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group hover:border-red-100"
                    >
                      <div>
                        {/* Aspect Ratio 16:9 Thumbnail Image */}
                        <div className="relative aspect-[16/9] overflow-hidden bg-slate-100 shrink-0">
                          <img 
                            src={getCategoryImage(article.image)} 
                            alt={article.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                          />
                          <span className="absolute top-3 left-3 bg-white/95 dark:bg-slate-900/95 shadow text-slate-800 dark:text-white px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5 border border-red-50">
                            {getCategoryIcon(article.category)}
                            <span>{article.category}</span>
                          </span>
                        </div>

                        {/* Article Texts */}
                        <div className="p-6 space-y-3.5">
                          <div className="flex gap-4 text-[10px] text-slate-400 font-bold font-mono">
                            <span>📅 {article.date}</span>
                            <span>⏱ {article.readTime}</span>
                          </div>

                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug group-hover:text-red-650 transition-colors">
                            {article.title}
                          </h3>

                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                            {article.excerpt}
                          </p>
                        </div>
                      </div>

                      {/* Read More button trigger */}
                      <div className="p-6 pt-0 border-t border-slate-50 dark:border-slate-800 mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-red-50 dark:bg-red-950 text-[10px] text-red-600 font-black flex items-center justify-center border border-red-100/20">
                            {article.author.split(' ')[1] ? article.author.split(' ')[1][0] : 'Dr'}
                          </div>
                          <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400">{article.author.split(',')[0]}</span>
                        </div>

                        <button
                          onClick={() => {
                            setExpandedArticleId(article.id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="font-extrabold text-[10px] text-red-650 hover:text-red-700 flex items-center gap-1 uppercase tracking-wider cursor-pointer"
                        >
                          <span>Full Article</span>
                          <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      </div>

                    </article>
                  ))}
                </div>
              )}

            </motion.div>
          ) : (
            /* ================= FULL EXPANDED VIEW ================= */
            <motion.div
              key="expanded-mode"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-3xl mx-auto space-y-8"
              id="article-details-container"
            >
              
              {/* Back navigation button */}
              <button
                onClick={() => setExpandedArticleId(null)}
                className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-red-650 transition-colors uppercase tracking-widest cursor-pointer"
                id="blog-back-to-list"
              >
                <ArrowLeft size={14} />
                <span>Back to Health Hub</span>
              </button>

              {expandedArticle && (
                <div className="space-y-6">
                  
                  {/* Article Label and Meta info */}
                  <div className="space-y-3.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 dark:bg-red-950/40 border border-red-100/20 text-red-650 rounded-xl text-xs font-black uppercase tracking-wider">
                      {getCategoryIcon(expandedArticle.category)}
                      <span>{expandedArticle.category}</span>
                    </span>
                    
                    <h2 className="text-2xl sm:text-3xl md:text-4.5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight font-sans">
                      {expandedArticle.title}
                    </h2>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-medium">
                      <span>By <strong>{expandedArticle.author}</strong></span>
                      <span>&bull;</span>
                      <span>Published {expandedArticle.date}</span>
                      <span>&bull;</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={12} />
                        {expandedArticle.readTime}
                      </span>
                    </div>
                  </div>

                  {/* Expansive Hero Picture Aspect bounds */}
                  <div className="relative aspect-[21/9] w-full rounded-2.5xl overflow-hidden shadow bg-slate-50 border border-slate-100 dark:border-slate-800">
                    <img 
                      src={getCategoryImage(expandedArticle.image)} 
                      alt={expandedArticle.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Body Content of the Medical update */}
                  <div className="prose prose-slate dark:prose-invert max-w-none text-slate-705 dark:text-slate-300 text-sm leading-relaxed space-y-4 font-normal">
                    <p className="font-bold text-slate-900 dark:text-white text-base">
                      {expandedArticle.excerpt}
                    </p>
                    <p className="whitespace-pre-line text-xs sm:text-sm">
                      {expandedArticle.content}
                    </p>
                    <p className="pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 italic">
                      Disclaimer: This article provides general health updates for educational purposes only. For specific physical symptoms, please schedule an appointment or contact our emergency triage lines.
                    </p>
                  </div>

                  {/* Call to action boxes */}
                  <div className="p-6 bg-red-50/50 dark:bg-red-950/20 rounded-2.5xl border border-red-100/30 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="space-y-1 text-center sm:text-left max-w-lg">
                      <h4 className="font-extrabold text-sm text-slate-950 dark:text-white flex items-center justify-center sm:justify-start gap-1.5">
                        <Sparkles size={14} className="text-red-555" />
                        <span>Doubtful about your symptoms?</span>
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Discuss your lab tests or chronic ailments directly with our medical officers. Next-day consulting slots are active.
                      </p>
                    </div>

                    <div className="flex gap-2 shrink-0">
                      {setCurrentPage && (
                        <button
                          onClick={() => {
                            setCurrentPage('booking');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-[10px] tracking-wider uppercase rounded-xl transition-all cursor-pointer shadow-sm hover:shadow"
                        >
                          Book consultation
                        </button>
                      )}
                      <a 
                        href={`tel:${HOSPITAL_INFO.locations[0].phone}`}
                        className="px-4 py-2.5 bg-white dark:bg-slate-900 text-slate-705 border border-slate-200 hover:bg-slate-50 dark:text-white font-extrabold text-[10px] tracking-wider uppercase rounded-xl flex items-center gap-1 cursor-pointer"
                      >
                        <PhoneCall size={12} />
                        <span>Call doctor</span>
                      </a>
                    </div>
                  </div>

                </div>
              )}

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
