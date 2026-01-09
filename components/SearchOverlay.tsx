
import React, { useState, useMemo, useEffect } from 'react';
import { Search, X, MapPin, BookOpen, ArrowRight, Zap, TrendingUp, History, Globe, Sparkles, Filter } from 'lucide-react';
import { DESTINATIONS, BLOG_POSTS } from '../constants';

export const SearchOverlay: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Nodes' | 'Intelligence'>('All');

  const trendingSearches = [
    "Sigiriya Lion Rock History",
    "Ella 5-Day Wellness Plan",
    "Budget tips for Colombo",
    "Luxury Safaris in Yala"
  ];

  const results = useMemo(() => {
    if (!query.trim()) return { dests: [], blogs: [] };
    const q = query.toLowerCase();
    
    let dests = DESTINATIONS.filter(d => d.name.toLowerCase().includes(q) || d.nameSi?.includes(q));
    let blogs = BLOG_POSTS.filter(b => b.title.toLowerCase().includes(q));

    if (activeCategory === 'Nodes') blogs = [];
    if (activeCategory === 'Intelligence') dests = [];

    return {
      dests: dests.slice(0, 6),
      blogs: blogs.slice(0, 10)
    };
  }, [query, activeCategory]);

  const handleNavigate = (type: 'dest' | 'blog', id: string) => {
    const detail = type === 'dest' ? { page: 'destinations', sub: 'detail', id } : { page: 'blog-post', id };
    window.dispatchEvent(new CustomEvent('navigate', { detail }));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[200] bg-gray-950/95 backdrop-blur-3xl flex flex-col p-6 md:p-20 animate-in fade-in duration-500 overflow-y-auto custom-scrollbar">
      <div className="absolute top-10 right-10 flex items-center space-x-6">
        <div className="hidden md:flex items-center space-x-2 text-[10px] font-black text-white/30 uppercase tracking-widest border border-white/10 px-6 py-3 rounded-full">
           <Zap size={14} className="text-amber-500" />
           <span>ESC to Exit Grid</span>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white p-4 hover:rotate-90 transition-all">
          <X size={48} />
        </button>
      </div>
      
      <div className="max-w-6xl mx-auto w-full">
        <header className="mb-20 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-12">
            Intelligence <span className="text-gradient">Hub.</span>
          </h2>
          
          <div className="relative group mb-12">
            <Search size={44} className="absolute left-10 top-1/2 -translate-y-1/2 text-indigo-500 transition-transform group-focus-within:scale-125" />
            <input 
              autoFocus
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 1,000+ heritage assets..."
              className="w-full bg-white/5 border border-white/10 rounded-[4rem] pl-28 pr-12 py-10 text-3xl font-black text-white outline-none focus:ring-[15px] focus:ring-indigo-500/10 focus:border-indigo-500/30 transition-all"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-4">
             {['All', 'Nodes', 'Intelligence'].map((cat) => (
               <button 
                 key={cat}
                 onClick={() => setActiveCategory(cat as any)}
                 className={`px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] transition-all flex items-center space-x-3 ${activeCategory === cat ? 'bg-indigo-600 text-white shadow-3xl scale-110' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}
               >
                 <Filter size={14} />
                 <span>{cat}</span>
               </button>
             ))}
          </div>
        </header>

        {!query ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 animate-in slide-in-from-bottom-12 duration-700">
             <div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-500 mb-10 flex items-center">
                   <TrendingUp size={16} className="mr-4" /> Trending Searches
                </h3>
                <div className="space-y-6">
                   {trendingSearches.map((term, i) => (
                     <button 
                       key={i} 
                       onClick={() => setQuery(term)}
                       className="w-full text-left p-8 bg-white/5 rounded-[2.5rem] border border-white/5 hover:border-indigo-500/30 hover:bg-white/10 transition-all flex items-center justify-between group"
                     >
                        <span className="text-xl font-bold text-white/60 group-hover:text-white transition-colors">{term}</span>
                        <ArrowRight size={20} className="text-white/10 group-hover:translate-x-3 transition-transform" />
                     </button>
                   ))}
                </div>
             </div>
             
             <div className="bg-indigo-600/10 p-12 rounded-[4rem] border border-indigo-500/20">
                <div className="flex items-center space-x-6 mb-8 text-sky-400 font-black text-[12px] uppercase tracking-widest">
                   <Sparkles size={24} />
                   <span>AI Concierge Insight</span>
                </div>
                <h4 className="text-3xl font-black text-white mb-6 tracking-tight">Need a customized plan?</h4>
                <p className="text-indigo-200 text-lg leading-relaxed mb-10 font-medium">
                  Use the voice concierge or ask the concierge directly for surgical precision in your travel intelligence. Our grid is synchronized with real-world weather and safety nodes.
                </p>
                <div className="grid grid-cols-2 gap-4">
                   <div className="bg-white/5 p-6 rounded-3xl border border-white/10 text-center">
                      <p className="text-2xl font-black text-white">450</p>
                      <p className="text-[9px] font-black uppercase tracking-widest text-white/30">Local Nodes</p>
                   </div>
                   <div className="bg-white/5 p-6 rounded-3xl border border-white/10 text-center">
                      <p className="text-2xl font-black text-white">550</p>
                      <p className="text-[9px] font-black uppercase tracking-widest text-white/30">Global Nodes</p>
                   </div>
                </div>
             </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 animate-in slide-in-from-bottom-12 duration-700 pb-20">
            <section>
              <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-500 mb-10 flex items-center">
                <MapPin size={18} className="mr-4" /> Heritage Nodes ({results.dests.length})
              </h3>
              <div className="space-y-6">
                {results.dests.length > 0 ? results.dests.map(d => (
                  <button 
                    key={d.id}
                    onClick={() => handleNavigate('dest', d.id)}
                    className="w-full bg-white/5 hover:bg-white/10 p-10 rounded-[3rem] border border-white/5 flex items-center justify-between group transition-all"
                  >
                    <div>
                       <span className="text-2xl font-black text-white block mb-1">{d.name}</span>
                       <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">{d.category} Node • {d.rating} Rating</span>
                    </div>
                    <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all shadow-3xl">
                       <ArrowRight size={24} />
                    </div>
                  </button>
                )) : (
                  <p className="text-white/20 font-black italic">No nodes identified in the current grid sector.</p>
                )}
              </div>
            </section>

            <section>
              <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-rose-500 mb-10 flex items-center">
                <BookOpen size={18} className="mr-4" /> Strategic Briefings ({results.blogs.length})
              </h3>
              <div className="space-y-6">
                {results.blogs.length > 0 ? results.blogs.map(b => (
                  <button 
                    key={b.id}
                    onClick={() => handleNavigate('blog', b.id)}
                    className="w-full text-left bg-white/5 hover:bg-white/10 p-10 rounded-[3rem] border border-white/5 group transition-all"
                  >
                    <div className="flex items-center space-x-4 mb-4 text-[9px] font-black text-white/30 uppercase tracking-[0.3em]">
                       <History size={12} className="text-indigo-400" />
                       <span>{b.date} • Verified Intel</span>
                    </div>
                    <p className="text-xl font-black text-white line-clamp-2 leading-snug group-hover:text-indigo-400 transition-colors mb-4">{b.title}</p>
                    <div className="flex items-center text-[10px] font-black text-rose-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-3">
                       <span>Access Article</span> <ArrowRight size={14} className="ml-3" />
                    </div>
                  </button>
                )) : (
                  <p className="text-white/20 font-black italic">No intelligence briefs matching the query.</p>
                )}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
