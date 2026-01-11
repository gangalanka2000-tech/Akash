
import React, { useState, useMemo } from 'react';
import { BLOG_POSTS, DESTINATIONS } from '../constants';
import { AdUnit } from '../components/AdUnit';
import {
  Calendar,
  ArrowRight,
  Search,
  TrendingUp,
  ChevronDown,
  Bookmark,
  Map,
  Globe,
  LayoutGrid,
  X,
  Sparkles,
  MapPin,
  Compass
} from 'lucide-react';

const POSTS_PER_PAGE = 10;

export const Blog: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'All' | 'Local' | 'International'>('All');
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(POSTS_PER_PAGE);

  const localLocations = useMemo(() => {
    return DESTINATIONS
      .filter(d => d.category === 'Local')
      .map(d => d.name)
      .sort();
  }, []);

  const counts = useMemo(() => {
    const localPosts = BLOG_POSTS.filter(post => post.location !== undefined);
    const intPosts = BLOG_POSTS.filter(post => post.location === undefined);
    return {
      total: BLOG_POSTS.length,
      local: localPosts.length,
      international: intPosts.length
    };
  }, []);

  const filteredPosts = useMemo(() => {
    let result = BLOG_POSTS;

    if (activeFilter === 'Local') {
      result = result.filter(post => post.location !== undefined);
      if (selectedLocation) {
        result = result.filter(post => post.location === selectedLocation);
      }
    } else if (activeFilter === 'International') {
      result = result.filter(post => post.location === undefined);
    }

    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(post =>
        post.title.toLowerCase().includes(lowerQuery) ||
        post.excerpt.toLowerCase().includes(lowerQuery) ||
        (post.location && post.location.toLowerCase().includes(lowerQuery))
      );
    }

    return result;
  }, [searchQuery, activeFilter, selectedLocation]);

  const displayedPosts = filteredPosts.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + POSTS_PER_PAGE);
  };

  const navigateToPost = (id: string) => {
    window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'blog-post', id: id } }));
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      <section className="bg-slate-50 pt-24 pb-20 border-b border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/5 blur-[100px] -z-10 rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 blur-[100px] -z-10 rounded-full"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 px-5 py-2 bg-white text-sky-600 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-8 border border-sky-100 shadow-sm">
            <Bookmark size={14} className="fill-current" />
            <span>Premium Travel Intelligence</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-gray-900 mb-8 tracking-tighter leading-none">
            Travel <span className="text-gradient-sky">Insights.</span>
          </h1>

          <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed mb-12 font-medium">
            Deep dives into <span className="text-gray-900 font-bold">{counts.total.toLocaleString()}</span> strategic travel articles.
            Split: <span className="text-emerald-600 font-bold">450 Local</span> & <span className="text-rose-600 font-bold">550 International</span> reports.
          </p>

          <div className="max-w-4xl mx-auto relative group">
            <div className="absolute inset-y-0 left-8 flex items-center pointer-events-none">
              <Search size={26} className="text-sky-500 transition-transform group-focus-within:scale-110" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(POSTS_PER_PAGE);
              }}
              placeholder="Search by topic, keyword or specific location..."
              className="w-full pl-20 pr-20 py-8 bg-white border-2 border-transparent rounded-[3rem] shadow-2xl shadow-gray-200 focus:border-sky-500/20 focus:ring-0 outline-none font-bold text-xl md:text-2xl transition-all placeholder-gray-300"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-8 flex items-center text-gray-400 hover:text-rose-500 transition-colors"
              >
                <X size={26} />
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          <button
            onClick={() => { setActiveFilter('All'); setSelectedLocation(null); setVisibleCount(POSTS_PER_PAGE); }}
            className={`flex items-center justify-between p-8 rounded-[2.5rem] border-2 transition-all duration-500 ${activeFilter === 'All' ? 'bg-gray-900 border-gray-900 text-white shadow-2xl shadow-gray-900/20' : 'bg-white border-gray-100 text-gray-500 hover:border-sky-200'}`}
          >
            <div className="flex items-center space-x-5">
              <div className={`p-4 rounded-2xl ${activeFilter === 'All' ? 'bg-white/10' : 'bg-gray-50'}`}><LayoutGrid size={28} /></div>
              <div className="text-left">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Total Articles</p>
                <p className="text-2xl font-black">මුළු ලිපි</p>
              </div>
            </div>
            <span className="text-3xl font-black opacity-30">{counts.total}</span>
          </button>

          <button
            onClick={() => { setActiveFilter('Local'); setVisibleCount(POSTS_PER_PAGE); }}
            className={`flex items-center justify-between p-8 rounded-[2.5rem] border-2 transition-all duration-500 ${activeFilter === 'Local' ? 'bg-emerald-500 border-emerald-500 text-white shadow-2xl shadow-emerald-500/20' : 'bg-white border-gray-100 text-gray-500 hover:border-emerald-200'}`}
          >
            <div className="flex items-center space-x-5">
              <div className={`p-4 rounded-2xl ${activeFilter === 'Local' ? 'bg-white/20' : 'bg-gray-50'}`}><Map size={28} /></div>
              <div className="text-left">
                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-100">Local Articles</p>
                <p className="text-2xl font-black">දේශීය</p>
              </div>
            </div>
            <span className="text-3xl font-black opacity-30">{counts.local}</span>
          </button>

          <button
            onClick={() => { setActiveFilter('International'); setSelectedLocation(null); setVisibleCount(POSTS_PER_PAGE); }}
            className={`flex items-center justify-between p-8 rounded-[2.5rem] border-2 transition-all duration-500 ${activeFilter === 'International' ? 'bg-rose-500 border-rose-500 text-white shadow-2xl shadow-rose-500/20' : 'bg-white border-gray-100 text-gray-500 hover:border-rose-200'}`}
          >
            <div className="flex items-center space-x-5">
              <div className={`p-4 rounded-2xl ${activeFilter === 'International' ? 'bg-white/20' : 'bg-gray-50'}`}><Globe size={28} /></div>
              <div className="text-left">
                <p className="text-[10px] font-black uppercase tracking-widest text-rose-100">Global Articles</p>
                <p className="text-2xl font-black">ජාත්‍යන්තර</p>
              </div>
            </div>
            <span className="text-3xl font-black opacity-30">{counts.international}</span>
          </button>
        </div>

        {activeFilter === 'Local' && (
          <div className="mb-20 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="flex items-center space-x-3 mb-6 px-4">
              <Compass size={20} className="text-emerald-500 animate-spin-slow" />
              <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.3em]">Browse Local Contexts ({localLocations.length})</h3>
            </div>
            <div className="flex flex-wrap gap-3 overflow-x-auto pb-4 max-h-64 scrollbar-hide">
              <button
                onClick={() => setSelectedLocation(null)}
                className={`px-8 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all shrink-0 ${!selectedLocation ? 'bg-gray-900 text-white shadow-lg' : 'bg-white text-gray-400 border border-gray-100 hover:border-emerald-200 hover:text-emerald-600'}`}
              >
                All Regions
              </button>
              {localLocations.map(loc => (
                <button
                  key={loc}
                  onClick={() => setSelectedLocation(loc)}
                  className={`px-8 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all shrink-0 ${selectedLocation === loc ? 'bg-emerald-500 text-white shadow-lg' : 'bg-white text-gray-400 border border-gray-100 hover:border-emerald-200 hover:text-emerald-600'}`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>
        )}

        <AdUnit type="Leaderboard" className="mb-24" />

        <div className="flex flex-col lg:flex-row gap-20">
          <main className="lg:w-2/3">
            <div className="space-y-16">
              {displayedPosts.map((post) => {
                const isLocal = post.location !== undefined;
                return (
                  <article
                    key={post.id}
                    onClick={() => navigateToPost(post.id)}
                    className="group cursor-pointer bg-white p-10 md:p-14 rounded-[3.5rem] border border-gray-100 shadow-sm hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] transition-all duration-700 relative overflow-hidden flex flex-col md:flex-row gap-10"
                  >
                    <div
                      className="w-full md:w-64 h-64 shrink-0 rounded-[2.5rem] overflow-hidden"
                      style={{
                        backgroundImage: `url(${post.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }}
                    >
                      <div className="w-full h-full bg-black/10 group-hover:bg-transparent transition-colors duration-700"></div>
                    </div>

                    <div className="flex-grow">
                      <div className="flex flex-wrap items-center gap-5 mb-8">

                        <div className={`px-4 py-1.5 rounded-xl text-[10px] font-black text-white shadow-lg border border-white/20 ${isLocal ? 'bg-gradient-to-r from-emerald-500 to-teal-500 shadow-emerald-500/20' : 'bg-gradient-to-r from-rose-500 to-indigo-500 shadow-rose-500/20'}`}>
                          {isLocal ? 'LOCAL REPORT' : 'GLOBAL ANALYSIS'}
                        </div>

                        {isLocal && post.location && (
                          <div className="flex items-center px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-xl text-[10px] font-black border border-emerald-100 shadow-sm">
                            <MapPin size={12} className="mr-2" />
                            <span>{post.location.toUpperCase()}</span>
                          </div>
                        )}

                        <div className="flex items-center text-xs text-gray-400 font-bold uppercase tracking-widest">
                          <Calendar size={14} className="mr-2 text-amber-400" /> {post.date}
                        </div>
                      </div>

                      <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-8 group-hover:text-sky-600 transition-colors leading-tight tracking-tight">
                        {post.title}
                      </h2>

                      <p className="text-gray-500 text-lg leading-relaxed mb-10 line-clamp-3 font-medium">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between pt-8 border-t border-gray-50">
                        <div className="flex items-center text-sky-600 font-black group-hover:translate-x-3 transition-transform">
                          <span className="uppercase tracking-[0.3em] text-[10px]">Access Strategic Intel</span>
                          <ArrowRight size={20} className="ml-3" />
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {visibleCount < filteredPosts.length && (
              <div className="mt-24 flex flex-col items-center">
                <button
                  onClick={handleLoadMore}
                  className="flex items-center space-x-4 px-16 py-7 bg-gray-900 text-white rounded-[2rem] font-black hover:bg-sky-500 transition-all shadow-2xl shadow-gray-900/10 active:scale-95 group uppercase tracking-[0.2em] text-xs"
                >
                  <ChevronDown size={20} className="group-hover:translate-y-1 transition-transform" />
                  <span>Reveal More Articles</span>
                </button>
              </div>
            )}
          </main>

          <aside className="lg:w-1/3 space-y-16">
            <div className="sticky top-28 space-y-16">
              <AdUnit type="Sidebar" />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
