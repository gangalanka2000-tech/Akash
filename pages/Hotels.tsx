
import React, { useState, useEffect } from 'react';
import { 
  Bed, Search, MapPin, Sparkles, Star, Wifi, 
  Coffee, ShieldCheck, ArrowRight, Loader2, 
  Zap, ExternalLink, Filter, Navigation, LayoutGrid, Info, 
  DollarSign, Waves, TreePine, History, Heart, Check, ChevronDown,
  Globe, Flag, MessageSquare
} from 'lucide-react';
import { getHotelIntel } from '../services/gemini';
import { AdUnit } from '../components/AdUnit';

export const Hotels: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [intel, setIntel] = useState<{text: string, sources: any[]} | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchCategory, setSearchCategory] = useState<'Local' | 'International'>('Local');
  
  const [vibe, setVibe] = useState('Luxury');
  const [priceTier, setPriceTier] = useState('Premium');
  const [rating, setRating] = useState('5 Stars');
  const [showFilters, setShowFilters] = useState(false);

  // SEO
  useEffect(() => {
    document.title = "Stay Luxe | Sri Lanka & Global Luxury Stays 2026";
  }, []);

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!searchQuery.trim()) return;
    setLoading(true);
    const filters = { vibe, price: priceTier, rating };
    const result = await getHotelIntel(searchQuery, filters, searchCategory, 'en');
    setIntel(result);
    setLoading(false);
  };

  return (
    <div className="bg-transparent min-h-screen py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4">
        <header className="text-center mb-16 md:mb-24">
          <div className="inline-flex items-center space-x-3 px-6 py-2 bg-amber-50 dark:bg-amber-950 text-amber-600 rounded-full text-[10px] font-black uppercase tracking-[0.5em] mb-10 border border-amber-100 dark:border-amber-900">
            <Bed size={16} /> <span>Elite Stay Intelligence Bureau</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter leading-none mb-8">
            Stay <span className="text-gradient">Luxe.</span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-500 dark:text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
            Surgical AI recommendations for the most exclusive accommodation nodes globally.
          </p>
        </header>

        <section className="max-w-4xl mx-auto mb-20 md:mb-32">
           <div className="flex justify-center mb-8">
              <div className="bg-gray-100 dark:bg-slate-900/50 p-1.5 rounded-2xl flex border border-gray-200 dark:border-white/5 shadow-inner">
                <button 
                  onClick={() => { setSearchCategory('Local'); setIntel(null); }}
                  className={`px-6 md:px-12 py-3 rounded-xl font-black text-[9px] md:text-[11px] uppercase tracking-widest transition-all ${searchCategory === 'Local' ? 'bg-emerald-500 text-white shadow-lg scale-105' : 'text-gray-400'}`}
                >
                  Sri Lanka
                </button>
                <button 
                  onClick={() => { setSearchCategory('International'); setIntel(null); }}
                  className={`px-6 md:px-12 py-3 rounded-xl font-black text-[9px] md:text-[11px] uppercase tracking-widest transition-all ${searchCategory === 'International' ? 'bg-indigo-600 text-white shadow-lg scale-105' : 'text-gray-400'}`}
                >
                  Global
                </button>
              </div>
           </div>

           <div className="bg-white dark:bg-slate-900/80 p-6 md:p-10 rounded-[3.5rem] shadow-6xl border border-gray-100 dark:border-slate-800 relative">
              <form onSubmit={handleSearch} className="space-y-8">
                 <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-grow flex items-center px-6 py-5 bg-gray-50 dark:bg-slate-800 rounded-2xl">
                       <MapPin className={`text-${searchCategory === 'Local' ? 'emerald' : 'indigo'}-500 mr-4`} size={24} />
                       <input 
                         type="text" 
                         value={searchQuery}
                         onChange={(e) => setSearchQuery(e.target.value)}
                         placeholder="Enter destination (e.g. Ella, Paris)..." 
                         className="w-full bg-transparent border-none focus:ring-0 text-gray-900 dark:text-white font-black text-xl placeholder-gray-300"
                       />
                    </div>
                    <button 
                      type="submit"
                      disabled={loading || !searchQuery}
                      className={`px-10 py-5 ${searchCategory === 'Local' ? 'bg-emerald-600' : 'bg-indigo-600'} text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl disabled:opacity-50 flex items-center justify-center space-x-3`}
                    >
                      {loading ? <Loader2 className="animate-spin" /> : <Search size={18} />}
                      <span>{loading ? 'Analyzing...' : 'Scan Grid'}</span>
                    </button>
                 </div>

                 <button type="button" onClick={() => setShowFilters(!showFilters)} className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center space-x-2">
                    <Filter size={14} /> <span>Adjust Intelligence Parameters</span>
                 </button>

                 {showFilters && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in">
                       <div className="space-y-2">
                          <p className="text-[9px] font-black uppercase text-gray-400">Architecture</p>
                          <select value={vibe} onChange={(e) => setVibe(e.target.value)} className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-xl border-none font-bold text-xs uppercase tracking-widest">
                             {['Luxury', 'Boutique', 'Heritage', 'Nature'].map(v => <option key={v} value={v}>{v}</option>)}
                          </select>
                       </div>
                       <div className="space-y-2">
                          <p className="text-[9px] font-black uppercase text-gray-400">Budget</p>
                          <select value={priceTier} onChange={(e) => setPriceTier(e.target.value)} className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-xl border-none font-bold text-xs uppercase tracking-widest">
                             {['Ultra-Luxe', 'Premium', 'Standard'].map(v => <option key={v} value={v}>{v}</option>)}
                          </select>
                       </div>
                       <div className="space-y-2">
                          <p className="text-[9px] font-black uppercase text-gray-400">Score</p>
                          <select value={rating} onChange={(e) => setRating(e.target.value)} className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-xl border-none font-bold text-xs uppercase tracking-widest">
                             {['5 Stars', '4.5+ Rating'].map(v => <option key={v} value={v}>{v}</option>)}
                          </select>
                       </div>
                    </div>
                 )}
              </form>
           </div>

           {intel && (
             <div className="mt-12 animate-in slide-in-from-bottom-6">
                <div className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[3.5rem] shadow-5xl border border-gray-100 dark:border-slate-800 relative">
                   <div className="flex items-center space-x-4 mb-10">
                      <div className="w-12 h-12 bg-amber-500 text-white rounded-xl flex items-center justify-center shadow-lg"><Zap size={24} /></div>
                      <h3 className="text-2xl md:text-3xl font-black">Stay Intelligence: {searchQuery}</h3>
                   </div>
                   <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-slate-300 whitespace-pre-line leading-relaxed mb-10 font-medium">
                      {intel.text}
                   </div>
                   <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest flex items-center italic">
                     <Info size={12} className="mr-2" /> Visual assets are illustrative. Rights belong to original owners.
                   </p>
                </div>
             </div>
           )}
        </section>
        <AdUnit type="Leaderboard" />
      </div>
    </div>
  );
};
