
import React, { useState, useEffect } from 'react';
import { Search, MapPin, Sparkles, Compass, Star, Navigation, Globe, Zap, ShieldCheck, TrendingUp, Cpu, Activity, Radio } from 'lucide-react';

interface HeroProps {
  onSearch: (query: string) => void;
}

const PLACEHOLDERS = [
  "Identify Sigiriya's heritage nodes",
  "Scan Ella for luxury coordinates",
  "Curate spiritual paths in Kandy",
  "Analyze high-value coastal nodes",
  "Retrieve Galle Fort intelligence"
];

const QUICK_CHIPS = [
  { label: "Elite Safety", icon: <ShieldCheck size={14} /> },
  { label: "Heritage Grid", icon: <Globe size={14} /> },
  { label: "Budget Intel", icon: <Zap size={14} /> },
  { label: "Luxe Vibe", icon: <Sparkles size={14} /> }
];

export const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  const [inputValue, setInputValue] = useState('');
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const [systemStatus, setSystemStatus] = useState('Standby');

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIdx(prev => (prev + 1) % PLACEHOLDERS.length);
    }, 4500);
    
    // Simulate system scanning status
    const statusInterval = setInterval(() => {
      const statuses = ['Scanning Grid', 'Syncing Satellites', 'Retrieving Intel', 'Optimizing Node'];
      setSystemStatus(statuses[Math.floor(Math.random() * statuses.length)]);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearInterval(statusInterval);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    onSearch(inputValue);
  };

  return (
    <section className="relative h-[100vh] flex items-center justify-center overflow-hidden bg-gray-950">
      <div className="scanner-line"></div>
      
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/60 via-gray-950 to-slate-950 opacity-95"></div>
        <div className="absolute top-1/4 left-1/4 w-[70vw] h-[70vw] bg-indigo-600/5 blur-[250px] rounded-full animate-pulse transition-all duration-[5000ms]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[70vw] h-[70vw] bg-sky-600/5 blur-[250px] rounded-full animate-pulse delay-1000 transition-all duration-[5000ms]"></div>
        
        <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden opacity-[0.03]">
          <span className="text-[35vw] font-black text-white tracking-tighter uppercase leading-none transform -rotate-12 translate-y-20">
            INTELLIGENCE
          </span>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        {/* Floating Status Badge */}
        <div className="flex flex-col items-center mb-12">
          <div className="inline-flex items-center glass px-8 py-3 rounded-full shadow-6xl animate-in fade-in slide-in-from-top-12 duration-1000 border-white/10 group cursor-pointer hover:border-indigo-500/50 transition-all mb-4">
            <div className="w-6 h-6 bg-indigo-600 rounded-lg flex items-center justify-center mr-4 group-hover:rotate-90 transition-transform shadow-lg shadow-indigo-500/20">
               <Cpu size={12} className="text-white" />
            </div>
            <span className="text-[9px] font-black uppercase tracking-[0.6em] text-indigo-400 group-hover:text-white transition-colors">
              Gemini Pro Intelligence Grid
            </span>
          </div>
          
          <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-md px-5 py-2 rounded-2xl border border-white/5 animate-pulse">
             <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,1)]"></div>
             <span className="text-[9px] font-black uppercase tracking-widest text-emerald-500">{systemStatus}...</span>
          </div>
        </div>
        
        <h1 className="text-8xl md:text-[14rem] font-black text-white leading-[0.75] tracking-tighter mb-12 drop-shadow-4xl animate-in fade-in zoom-in duration-1000">
          Curating <br/> <span className="text-gradient">Secrets.</span>
        </h1>

        <p className="text-xl md:text-3xl text-white/30 mb-20 max-w-4xl mx-auto font-medium leading-[1.2] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 px-6">
          Synchronizing ancient sovereign wisdom with next-generation neural grids to redefine elite global travel.
        </p>

        {/* Cinematic Search Unit */}
        <form onSubmit={handleSubmit} className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-500 mb-16">
          <div className={`glass rounded-[6rem] p-6 flex flex-col md:flex-row gap-6 shadow-6xl border-white/5 transition-all duration-1000 ${isFocused ? 'ring-[30px] ring-indigo-500/5 scale-[1.03] border-indigo-500/30 bg-white/10' : 'hover:border-white/10'}`}>
            <div className="flex-grow flex items-center px-12 py-8">
              <div className={`p-5 rounded-2xl transition-all duration-700 ${isFocused ? 'bg-indigo-600 text-white shadow-[0_0_40px_rgba(99,102,241,0.5)] rotate-12 scale-110' : 'bg-white/5 text-sky-400'}`}>
                <Navigation size={38} />
              </div>
              <input 
                type="text" 
                value={inputValue}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={PLACEHOLDERS[placeholderIdx]}
                className="w-full bg-transparent border-none focus:ring-0 text-white placeholder-gray-700 font-black text-3xl md:text-5xl px-10 transition-all duration-700"
              />
            </div>
            <button 
              type="submit"
              className="shine-effect bg-indigo-600 hover:bg-sky-500 text-white px-24 py-10 md:py-12 rounded-[5rem] font-black transition-all shadow-4xl uppercase tracking-[0.5em] text-xs active:scale-95 flex items-center justify-center space-x-8 min-w-[340px]"
            >
              <span>Scan Grid</span>
              <Compass size={24} className={`transition-transform duration-[2000ms] ${isFocused ? 'animate-spin-slow' : ''}`} />
            </button>
          </div>
        </form>

        {/* Intelligence Chips */}
        <div className="flex flex-wrap items-center justify-center gap-5 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700">
           <span className="text-[11px] font-black text-white/10 uppercase tracking-[0.5em] mr-6 flex items-center">
             <Activity size={16} className="mr-3" /> Live Feed:
           </span>
           {QUICK_CHIPS.map((chip, i) => (
             <button 
                key={i}
                onClick={() => { setInputValue(chip.label); }}
                className="px-8 py-4 glass border-white/5 hover:border-indigo-500/40 hover:bg-white/10 text-[11px] font-black text-gray-500 hover:text-white uppercase tracking-widest rounded-[2rem] transition-all flex items-center space-x-4 active:scale-95 group"
             >
                <span className="text-indigo-500 group-hover:scale-125 transition-transform">{chip.icon}</span>
                <span>{chip.label}</span>
             </button>
           ))}
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-20 hover:opacity-100 transition-opacity cursor-pointer">
         <span className="text-[9px] font-black text-white uppercase tracking-[0.5em] mb-4">Initialize Descent</span>
         <div className="w-px h-16 bg-gradient-to-b from-indigo-500 to-transparent"></div>
      </div>
    </section>
  );
};
