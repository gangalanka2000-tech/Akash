
import React, { useState, useMemo } from 'react';
import { DestinationCard } from '../components/DestinationCard';
import { DESTINATIONS } from '../constants';
import { DestinationDetail } from '../components/DestinationDetail';
import {
  Map,
  Globe,
  Search,
  Navigation,
  Sparkles,
  ArrowRight,
  History,
  Clock,
  Compass,
  Zap,
  Filter
} from 'lucide-react';
import { Destination } from '../types';

export const Destinations: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'Local' | 'International'>('Local');
  const [selectedLetter, setSelectedLetter] = useState<string>('All');
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const filteredDestinations = useMemo(() => {
    let result = DESTINATIONS.filter(d => d.category === activeTab);

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(d =>
        d.name.toLowerCase().includes(q) ||
        (d.nameSi && d.nameSi.includes(q))
      );
    } else if (selectedLetter !== 'All') {
      result = result.filter(d => d.name.toUpperCase().startsWith(selectedLetter));
    }

    return result.sort((a, b) => a.name.localeCompare(b.name));
  }, [activeTab, searchQuery, selectedLetter]);

  if (selectedDest) {
    return <DestinationDetail destination={selectedDest} onBack={() => setSelectedDest(null)} />;
  }

  return (
    <div className="bg-transparent min-h-screen pb-32">
      {/* Header Section */}
      <section className="relative pt-32 md:pt-64 pb-16 md:pb-32 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-gray-900 to-emerald-950 opacity-50"></div>

        {/* Animated Background Orbs */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-emerald-500/10 blur-[150px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 blur-[150px] rounded-full animate-pulse delay-1000"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-3 px-6 md:px-10 py-3 md:py-4 bg-white/5 backdrop-blur-3xl text-emerald-400 rounded-full text-[9px] md:text-[12px] font-black uppercase tracking-[0.4em] md:tracking-[0.8em] mb-8 md:mb-12 border border-white/10 shadow-4xl group cursor-default">
            <Navigation size={16} md:size={20} className="group-hover:rotate-45 transition-transform duration-500" />
            <span>{activeTab === 'Local' ? 'Sovereign Heritage Archive' : 'Global Intelligence Grid'}</span>
          </div>
          <h1 className="text-5xl sm:text-7xl md:text-[11rem] font-black text-white mb-6 md:mb-10 tracking-tighter leading-[0.85] animate-in fade-in zoom-in duration-1000">
            {activeTab === 'Local' ? 'Heritage.' : 'Global.'}
          </h1>
          <p className="text-lg md:text-2xl text-gray-400 max-w-4xl mx-auto font-medium mb-12 md:mb-20 leading-tight px-4">
            Comprehensive intelligence across <span className="text-white font-black">{activeTab === 'Local' ? '450 Local Nodes' : '550 Global Nodes'}</span>, indexed for strategic travel planning.
          </p>

          <div className="max-w-5xl mx-auto relative group px-4">
            <div className="absolute left-10 md:left-10 top-1/2 -translate-y-1/2 text-emerald-500 flex items-center space-x-4 md:space-x-6 z-10 pointer-events-none">
              <Search className="size-6 md:size-10 group-focus-within:scale-125 transition-transform" />
              <div className="h-6 md:h-10 w-px bg-white/10 hidden sm:block"></div>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Identify coordinates...`}
              className="w-full pl-16 md:pl-36 pr-8 md:pr-12 py-6 md:py-10 bg-white/5 backdrop-blur-3xl rounded-[2.5rem] md:rounded-[4rem] border border-white/10 focus:bg-white focus:text-gray-900 outline-none font-black text-xl md:text-4xl transition-all placeholder-gray-600 text-white shadow-5xl focus:ring-[10px] md:focus:ring-[20px] focus:ring-emerald-500/10"
            />
          </div>
        </div>
      </section>

      {/* Filter Toolbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 md:-mt-16 relative z-20">
        <div className="glass p-6 md:p-10 rounded-[2.5rem] md:rounded-[4.5rem] shadow-5xl flex flex-col xl:flex-row items-center gap-8 md:gap-12 border-white/80">
          <div className="flex bg-gray-100 dark:bg-slate-900/50 p-1.5 md:p-2 rounded-[2rem] md:rounded-[2.5rem] shrink-0 border border-gray-200 dark:border-white/5 w-full sm:w-auto">
            <button
              onClick={() => { setActiveTab('Local'); setSelectedLetter('All'); }}
              className={`flex-1 sm:flex-none px-6 md:px-12 py-4 md:py-5 rounded-[1.5rem] md:rounded-[2rem] font-black text-[9px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.4em] transition-all flex items-center justify-center space-x-2 md:space-x-4 ${activeTab === 'Local' ? 'bg-emerald-500 text-white shadow-2xl scale-105' : 'text-gray-400 hover:text-emerald-500'}`}
            >
              <Zap size={14} />
              <span>Local</span>
            </button>
            <button
              onClick={() => { setActiveTab('International'); setSelectedLetter('All'); }}
              className={`flex-1 sm:flex-none px-6 md:px-12 py-4 md:py-5 rounded-[1.5rem] md:rounded-[2rem] font-black text-[9px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.4em] transition-all flex items-center justify-center space-x-2 md:space-x-4 ${activeTab === 'International' ? 'bg-indigo-600 text-white shadow-2xl scale-105' : 'text-gray-400 hover:text-indigo-600'}`}
            >
              <Globe size={14} />
              <span>Global</span>
            </button>
          </div>

          <div className="flex-grow flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setSelectedLetter('All')}
              className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl font-black text-[10px] md:text-xs uppercase transition-all flex items-center justify-center border-2 ${selectedLetter === 'All' ? 'bg-gray-900 border-gray-900 text-white shadow-xl scale-110' : 'bg-white border-gray-100 text-gray-400 hover:text-indigo-600'}`}
            >
              <Filter size={12} md:size={14} />
            </button>
            {alphabet.map((letter) => {
              const hasMatches = DESTINATIONS.some(d => d.category === activeTab && d.name.toUpperCase().startsWith(letter));
              return (
                <button
                  key={letter}
                  disabled={!hasMatches}
                  onClick={() => setSelectedLetter(letter)}
                  className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl font-black text-xs md:text-sm transition-all border-2 flex items-center justify-center ${selectedLetter === letter
                      ? (activeTab === 'Local' ? 'bg-emerald-500 border-emerald-500 text-white shadow-xl scale-110' : 'bg-indigo-600 border-indigo-600 text-white shadow-xl scale-110')
                      : hasMatches ? 'bg-white border-gray-100 text-gray-400 hover:text-indigo-600 hover:border-indigo-100' : 'opacity-10 grayscale pointer-events-none'
                    }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-40">
        {filteredDestinations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
            {filteredDestinations.map(dest => (
              <div key={dest.id} onClick={() => setSelectedDest(dest)} className="animate-in fade-in zoom-in duration-700">
                <DestinationCard destination={dest} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-40 glass rounded-[5rem] border-4 border-dashed border-gray-100 dark:border-slate-800">
            <div className="w-28 h-28 bg-gray-50 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-10 text-gray-200 dark:text-slate-800 shadow-inner">
              <Map size={56} />
            </div>
            <h3 className="text-4xl font-black text-gray-900 dark:text-white mb-6 tracking-tight">Grid Sector Unidentified.</h3>
            <p className="text-gray-500 dark:text-gray-400 font-bold mb-12 max-w-md mx-auto leading-relaxed">The current intelligence filters yielded no results. Recalibrate your search parameters or explore the global archive.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedLetter('All'); }}
              className="px-16 py-6 bg-gray-900 dark:bg-white dark:text-gray-900 text-white rounded-3xl font-black uppercase tracking-[0.4em] text-[10px] shadow-3xl hover:bg-emerald-500 hover:text-white transition-all active:scale-95"
            >
              Reset Intelligence Grid
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
