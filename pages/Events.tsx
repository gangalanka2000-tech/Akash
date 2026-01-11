
import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Sparkles, Loader2, Info, ArrowRight, ExternalLink, Globe } from 'lucide-react';
import { getCulturalEvents } from '../services/gemini';
import { AdUnit } from '../components/AdUnit';

export const Events: React.FC = () => {
  const [month, setMonth] = useState(new Date().toLocaleString('en-US', { month: 'long' }));
  const [intel, setIntel] = useState<{ text: string, sources: any[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState<'en' | 'si'>('en');

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const fetchEvents = async (selectedMonth: string) => {
    setLoading(true);
    const result = await getCulturalEvents(selectedMonth, lang);
    setIntel(result);
    setLoading(false);
  };

  useEffect(() => {
    fetchEvents(month);
  }, [lang]);

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen py-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-24">
          <div className="inline-flex items-center space-x-3 px-8 py-3 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 rounded-full text-[11px] font-black uppercase tracking-[0.5em] mb-12 border border-indigo-100 dark:border-indigo-900 shadow-sm">
            <Calendar size={18} /> <span>Cultural Intelligence Bureau</span>
          </div>
          <h1 className="text-6xl md:text-[8rem] font-black text-gray-900 dark:text-white tracking-tighter leading-none mb-12">
            Heritage <span className="text-gradient">Events.</span>
          </h1>
          <p className="text-2xl text-gray-500 dark:text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
            ශ්‍රී ලාංකීය අනන්‍යතාවය සහ උත්සව සිරි සජීවීව අත්විඳීමට බුද්ධිමත් මගපෙන්වීමක්.
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-12 mb-20">
          <div className="lg:w-1/4 space-y-6">
            <div className="bg-gray-50 dark:bg-slate-900 p-8 rounded-[3rem] border border-gray-100 dark:border-slate-800">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6">Select Timeframe</p>
              <div className="space-y-2">
                {months.map(m => (
                  <button 
                    key={m}
                    onClick={() => { setMonth(m); fetchEvents(m); }}
                    className={`w-full text-left px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${month === m ? 'bg-indigo-600 text-white shadow-xl' : 'text-gray-500 hover:bg-white dark:hover:bg-slate-800'}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            
            <button 
              onClick={() => setLang(lang === 'en' ? 'si' : 'en')}
              className="w-full py-6 bg-white dark:bg-slate-800 text-indigo-600 rounded-[2rem] font-black uppercase tracking-widest text-[10px] border-2 border-indigo-50 dark:border-indigo-950 hover:bg-indigo-50 transition-all flex items-center justify-center space-x-3"
            >
              <Globe size={16} /> <span>{lang === 'en' ? 'සිංහල බසින්' : 'View in English'}</span>
            </button>
          </div>

          <div className="lg:w-3/4">
            {loading ? (
              <div className="h-[600px] flex flex-col items-center justify-center bg-gray-50 dark:bg-slate-900 rounded-[4rem] border-2 border-dashed border-gray-100 dark:border-slate-800">
                <Loader2 className="animate-spin text-indigo-600 mb-6" size={64} />
                <p className="text-indigo-600 font-black uppercase tracking-widest text-xs animate-pulse">Syncing Cultural Assets for {month}...</p>
              </div>
            ) : (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
                 <div className="bg-white dark:bg-slate-900 p-12 md:p-20 rounded-[4rem] shadow-5xl border border-gray-100 dark:border-slate-800 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-16 text-indigo-500/5 rotate-12"><Sparkles size={300} /></div>
                    <div className="flex items-center space-x-4 mb-10 relative z-10">
                       <Calendar className="text-indigo-600" size={32} />
                       <h2 className="text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">Report for {month}</h2>
                    </div>
                    <div className={`prose dark:prose-invert max-w-none whitespace-pre-line text-gray-600 dark:text-slate-300 leading-relaxed relative z-10 ${lang === 'si' ? 'si-text text-xl' : 'text-xl font-medium'}`}>
                      {intel?.text}
                    </div>

                    {intel?.sources && intel.sources.length > 0 && (
                      <div className="mt-16 pt-10 border-t border-gray-100 dark:border-slate-800">
                        <p className="text-[10px] font-black uppercase tracking-widest text-indigo-500 mb-6">Verification Nodes:</p>
                        <div className="flex flex-wrap gap-4">
                          {intel.sources.map((s, idx) => (
                            s.web && (
                              <a key={idx} href={s.web.uri} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 bg-gray-50 dark:bg-slate-800 px-6 py-3 rounded-2xl text-[10px] font-bold text-gray-500 hover:text-indigo-600 transition-all border border-gray-100 dark:border-slate-700">
                                <span>{s.web.title}</span>
                                <ExternalLink size={14} />
                              </a>
                            )
                          ))}
                        </div>
                      </div>
                    )}
                 </div>
                 
                 <AdUnit type="In-Article" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
