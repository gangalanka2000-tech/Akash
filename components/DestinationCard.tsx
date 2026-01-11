
import React, { useState, useEffect } from 'react';
import { Star, MapPin, ArrowRight, Map, Heart, Sparkles, ShieldCheck } from 'lucide-react';
import { Destination } from '../types';

interface DestinationCardProps {
  destination: Destination;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
  const [isSaved, setIsSaved] = useState(false);
  const isLocal = destination.category === 'Local';

  useEffect(() => {
    const saved = localStorage.getItem('wanderluxe_vault');
    if (saved) {
      const ids = JSON.parse(saved);
      setIsSaved(ids.includes(destination.id));
    }
  }, [destination.id]);

  const toggleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    const saved = localStorage.getItem('wanderluxe_vault');
    let ids = saved ? JSON.parse(saved) : [];

    if (isSaved) {
      ids = ids.filter((id: string) => id !== destination.id);
    } else {
      ids.push(destination.id);
    }

    localStorage.setItem('wanderluxe_vault', JSON.stringify(ids));
    setIsSaved(!isSaved);
    window.dispatchEvent(new CustomEvent('vault-updated'));
  };

  const handleNavigate = () => {
    window.dispatchEvent(new CustomEvent('navigate', {
      detail: { page: 'destinations', sub: 'detail', id: destination.id }
    }));
  };

  return (
    <div
      onClick={handleNavigate}
      className="group relative bg-white dark:bg-slate-900 rounded-[5rem] overflow-hidden border border-gray-100 dark:border-white/5 transition-all duration-1000 hover:shadow-[0_80px_160px_-40px_rgba(99,102,241,0.3)] hover:-translate-y-8 flex flex-col h-full cursor-pointer"
    >
      {/* Floating Inner Border Effect */}
      <div className="absolute inset-0 border-[1px] border-white/10 dark:border-white/5 pointer-events-none rounded-[5rem] z-20 m-3 group-hover:border-indigo-500/30 transition-all duration-1000"></div>

      <div
        className={`relative h-80 overflow-hidden transition-all duration-[2000ms] group-hover:scale-110 flex items-center justify-center`}
        style={{
          backgroundImage: `url(${destination.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-1000"></div>
        <Map size={130} className="text-white/10 group-hover:scale-125 transition-transform duration-[2000ms] group-hover:rotate-12 relative z-10" />

        <div className="absolute top-12 left-12 right-12 flex justify-between items-center z-30">
          <div className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.5em] text-white shadow-3xl backdrop-blur-2xl border border-white/20 flex items-center space-x-3 ${isLocal ? 'bg-emerald-600/60' : 'bg-indigo-600/60'
            }`}>

            <Sparkles size={14} className="animate-pulse" />
            <span>{destination.category}</span>
          </div>
          <button
            onClick={toggleSave}
            className={`p-5 rounded-2xl shadow-3xl backdrop-blur-2xl border border-white/30 transition-all active:scale-90 ${isSaved ? 'bg-rose-500 text-white scale-110 rotate-12' : 'bg-white/70 text-gray-900 hover:bg-white transition-all'
              }`}
          >
            <Heart size={22} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Shimmer Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
      </div>

      <div className="p-16 flex flex-col flex-grow relative z-10 bg-white dark:bg-slate-900">
        <div className="mb-10">
          <div className="flex items-center text-indigo-500 dark:text-sky-400 font-black text-[12px] uppercase tracking-[0.6em] mb-6">
            <ShieldCheck size={18} className="mr-4" /> SECURE ASSET
          </div>
          <h3 className="text-5xl font-black text-gray-950 dark:text-white tracking-tighter mb-8 group-hover:text-indigo-600 dark:group-hover:text-sky-400 transition-colors leading-[0.9] h-[5.5rem] line-clamp-2">
            {destination.name}
          </h3>
          <p className="text-gray-500 dark:text-slate-400 text-xl leading-relaxed line-clamp-2 font-medium">
            {destination.description}
          </p>
        </div>

        <div className="mt-auto pt-12 border-t border-gray-100 dark:border-white/5 grid grid-cols-2 gap-10">
          <div className="flex flex-col">
            <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3">Prime Window</span>
            <span className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{destination.bestTime}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3">Neural Score</span>
            <div className="flex items-center space-x-4">
              <Star size={20} className="text-amber-400 fill-amber-400" />
              <span className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{destination.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>

        {/* Hover Signature */}
        <div className="absolute bottom-16 right-16 opacity-0 translate-x-12 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-700">
          <div className="w-16 h-16 bg-indigo-600 text-white rounded-3xl flex items-center justify-center shadow-4xl group-hover:rotate-[360deg] transition-all duration-1000">
            <ArrowRight size={28} />
          </div>
        </div>
      </div>
    </div>
  );
};
