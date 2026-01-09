
import React, { useState, useEffect, useMemo } from 'react';
import { DESTINATIONS } from '../constants';
import { DestinationCard } from '../components/DestinationCard';
import { Heart, Compass, ArrowRight, Trash2, ShieldCheck, Sparkles, Award, MapPin } from 'lucide-react';
import { Destination } from '../types';

export const Vault: React.FC = () => {
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('wanderluxe_vault');
    if (saved) setSavedIds(JSON.parse(saved));
  }, []);

  const savedDestinations = DESTINATIONS.filter(d => savedIds.includes(d.id));
  
  // Progress calculation: Based on top 11 Sri Lankan heritage nodes
  const localDests = DESTINATIONS.filter(d => d.category === 'Local');
  const visitedCount = savedDestinations.filter(d => d.category === 'Local').length;
  const progressPercent = Math.round((visitedCount / localDests.length) * 100);

  const clearVault = () => {
    if (window.confirm("Are you sure you want to clear your digital passport?")) {
      localStorage.setItem('wanderluxe_vault', JSON.stringify([]));
      setSavedIds([]);
    }
  };

  return (
    <div className="bg-transparent min-h-screen py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-20">
          <div className="inline-flex items-center space-x-3 px-6 py-2 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-[0.4em] mb-8 border border-emerald-100">
            <ShieldCheck size={16} />
            <span>Digital Travel Passport</span>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-end">
            <div className="lg:col-span-2">
              <h1 className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter leading-none">
                Travel <span className="text-indigo-600">Identity.</span>
              </h1>
              <p className="text-xl text-gray-500 dark:text-slate-400 font-medium mt-6">
                Your collected stamps and heritage credentials verified by Gemini AI.
              </p>
            </div>
            
            <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] shadow-xl border border-gray-100 dark:border-slate-800">
               <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Node Compliance</span>
                  <span className="text-xl font-black text-indigo-600">{progressPercent}%</span>
               </div>
               <div className="h-4 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden mb-4">
                  <div className="h-full bg-gradient-to-r from-indigo-600 to-sky-400 transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
               </div>
               <p className="text-[10px] font-bold text-gray-400">Level: {progressPercent > 50 ? 'Elite Pathfinder' : 'Initial Observer'}</p>
            </div>
          </div>
        </header>

        {savedDestinations.length > 0 ? (
          <div className="space-y-16">
            <div className="flex items-center justify-between pb-8 border-b border-gray-100 dark:border-slate-800">
               <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                    <Award size={24} />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Verified Stamps ({savedDestinations.length})</h3>
               </div>
               <button 
                  onClick={clearVault}
                  className="flex items-center space-x-3 px-8 py-4 bg-gray-100 hover:bg-rose-50 text-gray-400 hover:text-rose-600 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all"
                >
                  <Trash2 size={16} />
                  <span>Invalidate Credentials</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 animate-in fade-in slide-in-from-bottom-10 duration-700">
              {savedDestinations.map(dest => (
                <div key={dest.id} className="relative group">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-white dark:bg-slate-800 rounded-full border-4 border-emerald-500 shadow-2xl flex items-center justify-center z-20 transition-transform group-hover:scale-110">
                     <MapPin size={24} className="text-emerald-500" />
                  </div>
                  <DestinationCard destination={dest} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="py-40 text-center glass rounded-[4rem] border-4 border-dashed border-gray-100 dark:border-slate-800">
            <div className="w-24 h-24 bg-gray-50 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-8 text-gray-200 dark:text-slate-800">
              <Compass size={48} />
            </div>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-4">No stamps collected yet.</h3>
            <p className="text-gray-400 font-bold mb-10 max-w-sm mx-auto">Explore heritage sites and tap the heart icon on any destination to officially stamp your digital passport.</p>
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'destinations' }))}
              className="px-12 py-6 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-gray-900 transition-all shadow-2xl shadow-indigo-600/20 flex items-center space-x-4 mx-auto"
            >
              <span>Initialize Exploration</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
