
import React, { useState, useMemo } from 'react';
import { DESTINATIONS, getGalleryImagesForLocation } from '../constants';
import {
  Folder,
  FolderOpen,
  Image as ImageIcon,
  ArrowLeft,
  ChevronRight,
  Download,
  Lock,
  Globe,
  MapPin,
  Sparkles,
  Layers,
  ChevronDown,
  Search
} from 'lucide-react';
import { Destination } from '../types';

const FOLDERS_PER_PAGE = 20;

export const Gallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Local' | 'International'>('Local');
  const [selectedFolder, setSelectedFolder] = useState<Destination | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(FOLDERS_PER_PAGE);

  const folders = useMemo(() => {
    let result = DESTINATIONS.filter(d => d.category === activeTab);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(d =>
        d.name.toLowerCase().includes(q) ||
        (d.nameSi && d.nameSi.toLowerCase().includes(q))
      );
    }
    return result;
  }, [activeTab, searchQuery]);

  const displayedFolders = folders.slice(0, visibleCount);

  const counts = useMemo(() => ({
    local: DESTINATIONS.filter(d => d.category === 'Local').length,
    global: DESTINATIONS.filter(d => d.category === 'International').length
  }), []);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + FOLDERS_PER_PAGE);
  };

  return (
    <div className="bg-transparent min-h-screen pb-32">
      {/* Premium Header */}
      <section className="relative pt-32 md:pt-48 pb-12 md:pb-20 overflow-hidden bg-gray-950">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-slate-900 to-emerald-950 opacity-60"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-3 px-6 py-2 bg-white/5 backdrop-blur-3xl text-sky-400 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.5em] mb-6 md:mb-8 border border-white/10">
            <Layers size={14} md:size={16} />
            <span>1,000 Visual Assets Indexed</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter leading-none">
            The <span className="text-gradient">Gallery.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-medium si-text px-4">
            ගමනාන්ත 1,000ක ඡායාරූප සහ ඩිජිටල් උරුමයන් මෙහි ගොනු කර ඇත.
          </p>

          {!selectedFolder && (
            <div className="max-w-2xl mx-auto mt-8 md:mt-12 relative group px-4">
              <Search className="absolute left-10 md:left-6 top-1/2 -translate-y-1/2 text-gray-500 size-5 md:size-6" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setVisibleCount(FOLDERS_PER_PAGE); }}
                placeholder="Search gallery folders..."
                className="w-full pl-16 md:pl-16 pr-6 py-4 md:py-6 bg-white/5 backdrop-blur-md rounded-[2rem] border border-white/10 text-white font-bold outline-none focus:ring-4 focus:ring-sky-500/20 transition-all placeholder-gray-600 text-sm md:text-base"
              />
            </div>
          )}
        </div>
      </section>

      {/* Navigation & Stats */}
      {!selectedFolder && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 md:-mt-10 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-3xl mx-auto">
            <button
              onClick={() => { setActiveTab('Local'); setSearchQuery(''); setVisibleCount(FOLDERS_PER_PAGE); }}
              className={`flex items-center justify-between px-6 md:px-10 py-6 md:py-8 rounded-[2rem] md:rounded-[2.5rem] font-black text-[10px] md:text-[11px] uppercase tracking-widest transition-all ${activeTab === 'Local' ? 'bg-emerald-500 text-white shadow-2xl shadow-emerald-500/30' : 'bg-white text-gray-400 border border-gray-100 hover:border-emerald-200 shadow-xl'}`}
            >
              <div className="flex items-center space-x-3 md:space-x-4">
                <MapPin size={20} md:size={24} />
                <div className="text-left">
                  <p className="text-[8px] md:text-[9px] opacity-60">Sri Lanka Heritage</p>
                  <p className="text-lg md:text-xl font-black uppercase">Local (450)</p>
                </div>
              </div>
              <ChevronRight size={18} md:size={20} className={activeTab === 'Local' ? 'opacity-100' : 'opacity-20'} />
            </button>

            <button
              onClick={() => { setActiveTab('International'); setSearchQuery(''); setVisibleCount(FOLDERS_PER_PAGE); }}
              className={`flex items-center justify-between px-6 md:px-10 py-6 md:py-8 rounded-[2rem] md:rounded-[2.5rem] font-black text-[10px] md:text-[11px] uppercase tracking-widest transition-all ${activeTab === 'International' ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-600/30' : 'bg-white text-gray-400 border border-gray-100 hover:border-indigo-200 shadow-xl'}`}
            >
              <div className="flex items-center space-x-3 md:space-x-4">
                <Globe size={20} md:size={24} />
                <div className="text-left">
                  <p className="text-[8px] md:text-[9px] opacity-60">Global Strategic Nodes</p>
                  <p className="text-lg md:text-xl font-black uppercase">Global (550)</p>
                </div>
              </div>
              <ChevronRight size={18} md:size={20} className={activeTab === 'International' ? 'opacity-100' : 'opacity-20'} />
            </button>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {selectedFolder ? (
          /* Single Folder View */
          <div className="animate-in fade-in slide-in-from-left-8 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8 mb-12 md:mb-16">
              <div className="flex items-center space-x-4 md:space-x-8">
                <button
                  onClick={() => setSelectedFolder(null)}
                  className="p-4 md:p-5 bg-gray-900 text-white rounded-xl md:rounded-2xl hover:bg-indigo-600 transition-all shadow-xl active:scale-90"
                >
                  <ArrowLeft size={20} md:size={24} />
                </button>
                <div>
                  <div className={`flex items-center text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.4em] mb-1 md:mb-2 ${selectedFolder.category === 'Local' ? 'text-emerald-500' : 'text-indigo-600'}`}>
                    <Sparkles size={12} md:size={14} className="mr-2" />
                    <span>{selectedFolder.category} Node Vault</span>
                  </div>
                  <h2 className="text-2xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tighter">
                    {selectedFolder.name}
                  </h2>
                </div>
              </div>
              <div className="bg-gray-100 dark:bg-slate-900 px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl border border-gray-200 dark:border-slate-800 w-fit">
                <p className="text-[8px] md:text-[9px] font-black uppercase text-gray-400 mb-0.5 md:mb-1">Asset Status</p>
                <p className="text-[10px] md:text-sm font-black text-gray-900 dark:text-white">ENCRYPTED & VERIFIED</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
              {getGalleryImagesForLocation(selectedFolder.name).map((grad, i) => (
                <div key={i} className={`group relative aspect-[4/5] rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden border border-white dark:border-slate-800 shadow-xl bg-gradient-to-br ${grad} flex items-center justify-center`}>
                  <ImageIcon className="size-8 md:size-10 text-white/20 group-hover:scale-125 transition-transform" />
                  <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute bottom-3 md:bottom-5 left-3 md:left-5 right-3 md:right-5 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                    <button className="w-full py-2.5 md:py-4 bg-white text-gray-900 rounded-lg md:rounded-xl font-black text-[8px] md:text-[9px] uppercase tracking-widest flex items-center justify-center space-x-2 shadow-2xl">
                      <Download size={10} md:size={12} />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 md:mt-24 p-8 md:p-12 bg-gray-50 dark:bg-slate-900/50 rounded-[2rem] md:rounded-[3rem] border border-dashed border-gray-200 dark:border-slate-800 text-center">
              <Lock className="mx-auto text-gray-300 mb-4 md:mb-6 size-8 md:size-10" />
              <p className="text-gray-400 font-bold uppercase tracking-widest text-[8px] md:text-[10px]">End-to-End Encryption Enabled for Content Delivery</p>
            </div>
          </div>
        ) : (
          /* Folders Grid View */
          <>
            {displayedFolders.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {displayedFolders.map((folder) => (
                  <div
                    key={folder.id}
                    onClick={() => { setSelectedFolder(folder); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="group cursor-pointer bg-white dark:bg-slate-900 p-8 rounded-[3rem] border border-gray-100 dark:border-slate-800 hover:shadow-2xl transition-all hover:-translate-y-2 relative overflow-hidden"
                  >
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${folder.image} opacity-[0.03] group-hover:opacity-[0.07] transition-opacity`}></div>
                    <div className={`w-20 h-20 rounded-3xl mb-8 flex items-center justify-center transition-all group-hover:scale-110 group-hover:rotate-6 ${activeTab === 'Local' ? 'bg-emerald-50 text-emerald-600 shadow-emerald-100' : 'bg-indigo-50 text-indigo-600 shadow-indigo-100'}`}>
                      <Folder size={40} className="group-hover:hidden" />
                      <FolderOpen size={40} className="hidden group-hover:block" />
                    </div>
                    <h3 className="text-xl font-black text-gray-900 dark:text-white mb-2 line-clamp-1 leading-tight group-hover:text-indigo-600 transition-colors">
                      {folder.name}
                    </h3>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center mb-6 si-text">
                      {folder.nameSi || 'Verified Node'}
                    </p>
                    <div className="pt-6 border-t border-gray-50 dark:border-slate-800 flex items-center justify-between">
                      <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest">10 Assets</span>
                      <ChevronRight size={16} className="text-gray-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-40 bg-white/50 dark:bg-slate-900 rounded-[4rem] border-4 border-dashed border-gray-100 dark:border-slate-800">
                <Search className="mx-auto text-gray-200 mb-6" size={64} />
                <h3 className="text-2xl font-black text-gray-400">No folders matching your search</h3>
              </div>
            )}

            {visibleCount < folders.length && (
              <div className="mt-20 flex justify-center">
                <button
                  onClick={handleLoadMore}
                  className="px-12 py-6 bg-gray-900 text-white rounded-[2rem] font-black uppercase tracking-widest text-[10px] hover:bg-sky-500 transition-all shadow-2xl flex items-center space-x-4 group"
                >
                  <ChevronDown size={20} className="group-hover:translate-y-2 transition-transform" />
                  <span>Expand Visual Grid</span>
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};
