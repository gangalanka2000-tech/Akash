
import React, { useState, useMemo, useEffect } from 'react';
import { Map as MapIcon, MapPin, Sparkles, Navigation, Info, ArrowRight, Heart, Star, ShieldCheck, Zap } from 'lucide-react';
import { DESTINATIONS } from '../constants';
import { Destination } from '../types';

export const InteractiveMap: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [lang, setLang] = useState<'en' | 'si'>('en');
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('wanderluxe_vault');
    if (saved) setSavedIds(JSON.parse(saved));
    const currentLang = localStorage.getItem('wanderluxe_lang') as 'en' | 'si';
    if (currentLang) setLang(currentLang);
  }, []);

  const regions = [
    { id: 'central', name: lang === 'en' ? 'Central' : 'මධ්‍යම', color: 'fill-emerald-500', icon: '⛰️' },
    { id: 'coastal', name: lang === 'en' ? 'Southern' : 'දකුණු', color: 'fill-sky-500', icon: '🌊' },
    { id: 'cultural', name: lang === 'en' ? 'Cultural' : 'සංස්කෘතික', color: 'fill-amber-500', icon: '🏛️' },
    { id: 'north', name: lang === 'en' ? 'Northern' : 'උතුරු', color: 'fill-rose-500', icon: '☀️' }
  ];

  const filteredDestinations = useMemo(() => {
    if (!selectedRegion) return [];
    const regionKeywords: Record<string, string[]> = {
      central: ['Ella', 'Kandy', 'Nuwara Eliya', 'Badulla', 'Ratnapura'],
      coastal: ['Galle', 'Hambantota', 'Matara', 'Kalutara', 'Trincomalee'],
      cultural: ['Sigiriya', 'Anuradhapura', 'Polonnaruwa', 'Kurunegala'],
      north: ['Jaffna']
    };
    return DESTINATIONS.filter(d => 
      d.category === 'Local' && 
      regionKeywords[selectedRegion]?.some(k => d.name.includes(k))
    ).slice(0, 10);
  }, [selectedRegion]);

  const toggleSave = (id: string) => {
    let updated = [...savedIds];
    if (updated.includes(id)) {
      updated = updated.filter(i => i !== id);
    } else {
      updated.push(id);
    }
    setSavedIds(updated);
    localStorage.setItem('wanderluxe_vault', JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('vault-updated'));
  };

  return (
    <div className="bg-transparent min-h-screen py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-16">
          <div className="inline-flex items-center space-x-3 px-6 py-2 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-[0.4em] mb-8 border border-indigo-100">
            <MapIcon size={16} />
            <span>{lang === 'en' ? 'Geospatial Grid' : 'භූගෝලීය සිතියම'}</span>
          </div>
          <h1 className="text-4xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter leading-none mb-6">
            Interactive <span className="text-gradient">Ceylon.</span>
          </h1>
          <p className="text-lg text-gray-500 dark:text-slate-400 font-medium">
            {lang === 'en' ? 'Tap a region to discover heritage nodes.' : 'සිතියමේ ප්‍රදේශයක් තෝරා එම ස්ථානයට අදාළ තොරතුරු ලබා ගන්න.'}
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-12 md:gap-20 items-center lg:items-start">
          {/* SVG Map (Mobile Friendly Scaling) */}
          <div className="w-full lg:w-1/2 glass p-8 md:p-12 rounded-[4rem] md:rounded-[5rem] shadow-6xl border-white/40 flex flex-col items-center justify-center min-h-[450px] md:min-h-[600px]">
            <svg viewBox="0 0 200 400" className="w-full h-full max-w-[280px] md:max-w-[320px] drop-shadow-3xl">
              <path onClick={() => setSelectedRegion('north')} className={`cursor-pointer transition-all duration-500 ${selectedRegion === 'north' ? 'fill-rose-500 scale-105' : 'fill-gray-200 dark:fill-slate-800'}`} d="M100 20 L130 50 L110 80 L80 70 Z" />
              <path onClick={() => setSelectedRegion('cultural')} className={`cursor-pointer transition-all duration-500 ${selectedRegion === 'cultural' ? 'fill-amber-500 scale-105' : 'fill-gray-300 dark:fill-slate-700'}`} d="M80 70 L110 80 L140 150 L60 140 Z" />
              <path onClick={() => setSelectedRegion('central')} className={`cursor-pointer transition-all duration-500 ${selectedRegion === 'central' ? 'fill-emerald-500 scale-105' : 'fill-gray-400 dark:fill-slate-600'}`} d="M60 140 L140 150 L120 250 L70 240 Z" />
              <path onClick={() => setSelectedRegion('coastal')} className={`cursor-pointer transition-all duration-500 ${selectedRegion === 'coastal' ? 'fill-sky-500 scale-105' : 'fill-gray-500 dark:fill-slate-500'}`} d="M70 240 L120 250 L110 350 L50 340 Z" />
            </svg>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-12 w-full">
              {regions.map(r => (
                <button 
                  key={r.id} 
                  onClick={() => setSelectedRegion(r.id)}
                  className={`px-4 py-3 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all ${selectedRegion === r.id ? 'bg-gray-900 text-white scale-105 shadow-xl' : 'bg-white/50 dark:bg-slate-800 text-gray-500'}`}
                >
                  {r.icon} {r.name}
                </button>
              ))}
            </div>
          </div>

          {/* Results Area */}
          <div className="w-full lg:w-1/2 space-y-8">
            {!selectedRegion ? (
              <div className="h-[400px] flex flex-col items-center justify-center text-center p-8 bg-gray-50 dark:bg-slate-900/50 rounded-[4rem] border-dashed border-2 border-gray-200 dark:border-slate-800">
                <Navigation className="text-gray-300 mb-6 animate-bounce" size={48} />
                <h3 className="text-xl font-black text-gray-400">Please select a region...</h3>
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-right-8 duration-500 space-y-6">
                <div className="flex items-center justify-between mb-8 px-4">
                  <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter">
                    {regions.find(r => r.id === selectedRegion)?.name} {lang === 'en' ? 'Nodes' : 'ස්ථාන'}
                  </h3>
                  <span className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest">{filteredDestinations.length} Points</span>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {filteredDestinations.map(dest => (
                    <div key={dest.id} className="bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] shadow-lg border border-gray-100 dark:border-slate-800 flex items-center justify-between hover:shadow-2xl transition-all">
                       <div className="flex items-center space-x-4">
                          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${dest.image} flex items-center justify-center text-white/20 shadow-md`}>
                            <MapPin size={28} />
                          </div>
                          <div>
                             <h4 className="text-lg font-black text-gray-900 dark:text-white tracking-tight">{lang === 'si' && dest.nameSi ? dest.nameSi : dest.name}</h4>
                             <div className="flex items-center space-x-3 mt-1">
                                <span className="flex items-center text-[8px] font-black text-amber-500 uppercase tracking-widest"><Star size={10} className="mr-1 fill-amber-500" /> {dest.rating}</span>
                             </div>
                          </div>
                       </div>
                       <div className="flex items-center space-x-3">
                          <button 
                            onClick={() => toggleSave(dest.id)}
                            className={`p-4 rounded-2xl transition-all ${savedIds.includes(dest.id) ? 'bg-rose-500 text-white' : 'bg-gray-50 dark:bg-slate-800 text-gray-400'}`}
                          >
                             <Heart size={18} fill={savedIds.includes(dest.id) ? 'currentColor' : 'none'} />
                          </button>
                          <button 
                            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'destinations', sub: 'detail', id: dest.id } }))}
                            className="w-10 h-10 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition-all"
                          >
                             <ArrowRight size={18} />
                          </button>
                       </div>
                    </div>
                  ))}
                </div>

                <div className="bg-gray-900 text-white p-8 md:p-12 rounded-[3.5rem] shadow-4xl relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-8 text-white/5 group-hover:scale-110 transition-transform duration-1000"><Zap size={100} /></div>
                   <h4 className="text-xl font-black mb-4 flex items-center relative z-10"><Sparkles className="mr-3 text-sky-400" /> {lang === 'en' ? 'AI Itinerary' : 'AI ගමන් සැලසුම'}</h4>
                   <p className="text-gray-400 text-sm mb-8 relative z-10 font-medium">Get a strategic travel plan for this region using our neural grid.</p>
                   <button 
                    onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'tools' }))}
                    className="relative z-10 w-full py-4 bg-white text-gray-900 rounded-[2rem] font-black uppercase tracking-widest text-[9px] shadow-2xl hover:bg-sky-400 hover:text-white transition-all"
                   >
                     {lang === 'en' ? 'Build My Plan' : 'ගමන් සැලසුම සාදන්න'}
                   </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
