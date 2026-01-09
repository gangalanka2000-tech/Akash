
import React from 'react';

interface AdUnitProps {
  type: 'Leaderboard' | 'Sidebar' | 'In-Article' | 'Multiplex' | 'In-Feed';
  slotId?: string;
  className?: string;
}

export const AdUnit: React.FC<AdUnitProps> = ({ type, slotId = "0000000000", className = "" }) => {
  const styles = {
    'Leaderboard': 'w-full h-[90px] md:h-[280px] bg-indigo-50/30 dark:bg-slate-900 border border-indigo-100 dark:border-slate-800 flex items-center justify-center text-gray-400 text-[10px] overflow-hidden',
    'Sidebar': 'w-full min-h-[600px] bg-slate-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 flex items-center justify-center text-gray-400 text-[10px]',
    'In-Article': 'w-full min-h-[250px] bg-white dark:bg-slate-900 border-2 border-dashed border-gray-100 dark:border-slate-800 flex flex-col items-center justify-center text-gray-400 text-[10px] my-12',
    'Multiplex': 'w-full grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-[2rem] border border-gray-100',
    'In-Feed': 'w-full h-[120px] bg-gradient-to-r from-indigo-50 to-sky-50 dark:from-slate-900 dark:to-slate-800 border border-indigo-100 dark:border-slate-700 flex items-center px-8 justify-between'
  };

  if (type === 'Multiplex') {
    return (
      <div className={`${className} space-y-4`}>
        <span className="text-[8px] font-black uppercase tracking-widest text-gray-400 ml-4">Recommended Content</span>
        <div className={styles.Multiplex}>
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="aspect-square bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 flex flex-col p-3 animate-pulse">
              <div className="w-full h-2/3 bg-gray-100 dark:bg-slate-700 rounded-xl mb-2"></div>
              <div className="h-2 bg-gray-100 dark:bg-slate-700 rounded-full w-3/4 mb-1"></div>
              <div className="h-2 bg-gray-100 dark:bg-slate-700 rounded-full w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles[type]} ${className} relative rounded-[2.5rem] group overflow-hidden transition-all hover:border-indigo-300 dark:hover:border-indigo-800`}>
      <span className="absolute top-4 left-4 bg-white/90 dark:bg-slate-800/90 px-3 py-1 text-[8px] font-black uppercase tracking-widest text-indigo-500 rounded-lg shadow-sm z-10">Sponsored</span>
      
      <div className="text-center p-8 opacity-40 group-hover:opacity-60 transition-opacity">
        <p className="font-black mb-2 uppercase tracking-[0.2em] text-gray-500">{type} REVENUE UNIT</p>
        <p className="text-[9px] font-bold text-gray-400">OPTIMIZED FOR HIGH CPC & SMART BIDDING</p>
        <div className="mt-6 flex justify-center space-x-2">
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-100"></div>
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-200"></div>
        </div>
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent pointer-events-none"></div>
    </div>
  );
};
