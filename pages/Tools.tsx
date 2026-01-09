
import React, { useState } from 'react';
import { CreditCard, Map, Wand2, Calculator, Luggage, Loader2, Languages, CheckSquare, Sparkles, CloudSun, Search, MessageSquareCode, BookOpen, HeartPulse, Coins, ArrowRight, ShieldCheck, Globe, Image as ImageIcon, Download, Zap, ExternalLink, ListChecks, MessageSquare, Scale } from 'lucide-react';
import { generateItinerary, getRealTimeWeather, visualizeDestination, getHealthAdvice, getCurrencyIntel, translatePhrase, getStrategicComparison, getPackingList } from '../services/gemini';
import { AdUnit } from '../components/AdUnit';

export const Tools: React.FC = () => {
  const [budgetData, setBudgetData] = useState({ days: 7, flights: 500, daily: 100 });
  const [itineraryInput, setItineraryInput] = useState({ dest: '', days: 3, interest: 'adventure', language: 'en' as 'en' | 'si' });
  const [genericInput, setGenericInput] = useState('');
  const [compInput, setCompInput] = useState({ d1: '', d2: '' });
  const [translateInput, setTranslateInput] = useState('');
  const [packingInput, setPackingInput] = useState({ dest: '', days: 5, vibe: 'beach' });
  const [visualResult, setVisualResult] = useState<string | null>(null);
  const [results, setResults] = useState<{
    weather?: any, health?: string, currency?: { text: string, sources: any[] },
    itinerary?: { text: string, sources: any[] }, packing?: string, translation?: string, comparison?: string
  }>({});

  const [loading, setLoading] = useState<Record<string, boolean>>({});

  const triggerAI = async (key: string, fn: Function, ...args: any[]) => {
    setLoading(prev => ({ ...prev, [key]: true }));
    const result = await fn(...args);
    setResults(prev => ({ ...prev, [key]: result }));
    setLoading(prev => ({ ...prev, [key]: false }));
  };

  const handleTranslate = async () => {
    if (!translateInput) return;
    setLoading(prev => ({ ...prev, 'translation': true }));
    const res = await translatePhrase(translateInput, 'si');
    setResults(prev => ({ ...prev, translation: res }));
    setLoading(prev => ({ ...prev, 'translation': false }));
  };

  const handleVisualize = async () => {
    if (!genericInput) return;
    setLoading(prev => ({ ...prev, 'visualize': true }));
    const img = await visualizeDestination(genericInput);
    setVisualResult(img);
    setLoading(prev => ({ ...prev, 'visualize': false }));
  };

  const handleCompare = async () => {
    if (!compInput.d1 || !compInput.d2) return;
    setLoading(prev => ({ ...prev, 'comparison': true }));
    const res = await getStrategicComparison(compInput.d1, compInput.d2, 'en');
    setResults(prev => ({ ...prev, comparison: res }));
    setLoading(prev => ({ ...prev, 'comparison': false }));
  };

  const handlePacking = async () => {
    if (!packingInput.dest) return;
    setLoading(prev => ({ ...prev, 'packing': true }));
    const res = await getPackingList(packingInput.dest, packingInput.days, packingInput.vibe, 'en');
    setResults(prev => ({ ...prev, packing: res }));
    setLoading(prev => ({ ...prev, 'packing': false }));
  };

  return (
    <div className="bg-transparent min-h-screen py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-24 text-center">
          <div className="inline-flex items-center space-x-2 text-indigo-600 font-bold text-[10px] uppercase tracking-[0.4em] mb-4 bg-indigo-50 px-6 py-2 rounded-full">
             <Sparkles size={16} /> <span>Strategic AI Ecosystem</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white mb-6 tracking-tighter">The <span className="text-gradient">Toolkit.</span></h1>
          <p className="text-xl text-gray-500 dark:text-slate-400 max-w-2xl mx-auto font-medium">
            Next-generation decision intelligence for the elite traveler.
          </p>
        </header>

        {/* AI Packing Assistant - NEW Strategic Feature */}
        <section className="bg-white dark:bg-slate-900 p-12 rounded-[4rem] shadow-5xl border border-gray-100 dark:border-slate-800 mb-20 relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-12 text-sky-500/5 rotate-12 transition-transform group-hover:rotate-0"><Luggage size={220} /></div>
           <div className="flex items-center space-x-6 mb-12 relative z-10">
              <div className="w-16 h-16 bg-sky-600 rounded-3xl flex items-center justify-center text-white shadow-xl"><Luggage size={32} /></div>
              <div>
                <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Pro Packing Logic</h2>
                <p className="text-gray-400 font-black uppercase tracking-widest text-[10px]">AI-Generated Checklist</p>
              </div>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 relative z-10">
              <input 
                type="text" 
                placeholder="Destination (e.g. Nuwara Eliya)"
                value={packingInput.dest}
                onChange={(e) => setPackingInput({...packingInput, dest: e.target.value})}
                className="p-6 bg-gray-50 dark:bg-slate-800 border-none rounded-2xl font-bold text-lg focus:ring-4 focus:ring-sky-500/10"
              />
              <input 
                type="number" 
                placeholder="Days"
                value={packingInput.days}
                onChange={(e) => setPackingInput({...packingInput, days: parseInt(e.target.value)})}
                className="p-6 bg-gray-50 dark:bg-slate-800 border-none rounded-2xl font-bold text-lg focus:ring-4 focus:ring-sky-500/10"
              />
              <select 
                value={packingInput.vibe}
                onChange={(e) => setPackingInput({...packingInput, vibe: e.target.value})}
                className="p-6 bg-gray-50 dark:bg-slate-800 border-none rounded-2xl font-black text-xs uppercase tracking-widest cursor-pointer"
              >
                <option value="beach">Beach / Coast</option>
                <option value="hiking">Hiking / Hill Country</option>
                <option value="luxury">Luxury / City</option>
                <option value="spiritual">Spiritual / Heritage</option>
              </select>
           </div>
           
           <button 
             onClick={handlePacking}
             disabled={loading.packing || !packingInput.dest}
             className="w-full py-8 bg-sky-600 text-white rounded-[2.5rem] font-black uppercase tracking-widest text-xs shadow-2xl hover:bg-gray-900 transition-all disabled:opacity-50 mb-10"
           >
             {loading.packing ? <Loader2 className="animate-spin mx-auto" /> : 'Generate Packing Protocol'}
           </button>

           {results.packing && (
             <div className="p-10 bg-sky-50/50 dark:bg-sky-950/20 rounded-[3rem] border border-sky-100 dark:border-sky-900/30 text-sky-900 dark:text-sky-100 whitespace-pre-line leading-relaxed font-medium">
               {results.packing}
             </div>
           )}
        </section>

        {/* Comparison Engine */}
        <section className="bg-white dark:bg-slate-900 p-12 rounded-[4rem] shadow-5xl border border-gray-100 dark:border-slate-800 mb-20 relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-12 text-indigo-500/5 rotate-12 transition-transform group-hover:rotate-0"><Scale size={180} /></div>
           <div className="flex items-center space-x-6 mb-12 relative z-10">
              <div className="w-16 h-16 bg-indigo-600 rounded-3xl flex items-center justify-center text-white shadow-xl"><Scale size={32} /></div>
              <div>
                <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Strategic Comparison</h2>
                <p className="text-gray-400 font-black uppercase tracking-widest text-[10px]">Head-to-Head Location Intelligence</p>
              </div>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 relative z-10">
              <input 
                type="text" 
                placeholder="First Location (e.g. Ella)"
                value={compInput.d1}
                onChange={(e) => setCompInput({...compInput, d1: e.target.value})}
                className="p-6 bg-gray-50 dark:bg-slate-800 border-none rounded-2xl font-bold text-xl focus:ring-4 focus:ring-indigo-500/10"
              />
              <input 
                type="text" 
                placeholder="Second Location (e.g. Kandy)"
                value={compInput.d2}
                onChange={(e) => setCompInput({...compInput, d2: e.target.value})}
                className="p-6 bg-gray-50 dark:bg-slate-800 border-none rounded-2xl font-bold text-xl focus:ring-4 focus:ring-indigo-500/10"
              />
           </div>
           
           <button 
             onClick={handleCompare}
             disabled={loading.comparison || !compInput.d1 || !compInput.d2}
             className="w-full py-8 bg-gray-900 text-white rounded-[2.5rem] font-black uppercase tracking-widest text-xs shadow-2xl hover:bg-indigo-600 transition-all disabled:opacity-50 mb-10"
           >
             {loading.comparison ? <Loader2 className="animate-spin mx-auto" /> : 'Run Comparison Matrix'}
           </button>

           {results.comparison && (
             <div className="p-10 bg-indigo-50/50 dark:bg-indigo-950/20 rounded-[3rem] border border-indigo-100 dark:border-indigo-900/30 text-indigo-900 dark:text-indigo-100 whitespace-pre-line leading-relaxed font-medium">
               {results.comparison}
             </div>
           )}
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start mb-20">
          <section className="bg-white dark:bg-slate-900 p-8 md:p-10 rounded-[3.5rem] shadow-xl border border-gray-100 dark:border-slate-800 group hover:border-indigo-200 transition-all">
            <div className="flex items-center space-x-5 mb-10">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-3xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform"><MessageSquare size={32} /></div>
              <div>
                <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Phrase AI</h2>
                <p className="text-gray-400 font-black uppercase tracking-widest text-[9px]">Local Translation</p>
              </div>
            </div>
            <div className="space-y-4 mb-6">
              <textarea 
                value={translateInput}
                onChange={(e) => setTranslateInput(e.target.value)}
                placeholder="Type phrase (e.g. How much is this?)"
                className="w-full bg-gray-50 dark:bg-slate-800 border-none rounded-2xl p-4 font-bold text-sm focus:ring-2 focus:ring-indigo-500"
                rows={2}
              ></textarea>
              <button onClick={handleTranslate} disabled={loading.translation || !translateInput} className="w-full py-5 bg-indigo-600 text-white rounded-[2rem] font-black uppercase tracking-widest text-[10px] disabled:opacity-50">
                {loading.translation ? <Loader2 className="animate-spin mx-auto" /> : 'Translate to Sinhala'}
              </button>
            </div>
            {results.translation && <div className="p-6 bg-indigo-50/50 dark:bg-indigo-950/20 rounded-[2rem] text-sm text-indigo-900 dark:text-indigo-100 font-bold border border-indigo-100 dark:border-indigo-900/30">{results.translation}</div>}
          </section>

          <section className="bg-white dark:bg-slate-900 p-8 md:p-10 rounded-[3.5rem] shadow-xl border border-gray-100 dark:border-slate-800 group hover:border-rose-200 transition-all">
            <div className="flex items-center space-x-5 mb-10">
              <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-3xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform"><HeartPulse size={32} /></div>
              <div>
                <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Health Guard</h2>
                <p className="text-gray-400 font-black uppercase tracking-widest text-[9px]">Medical Intelligence</p>
              </div>
            </div>
            <button onClick={() => triggerAI('health', getHealthAdvice, genericInput)} disabled={loading.health || !genericInput} className="w-full py-5 bg-rose-500 text-white rounded-[2rem] font-black uppercase tracking-widest text-[10px] mb-6 disabled:opacity-50">
              {loading.health ? <Loader2 className="animate-spin mx-auto" /> : 'Scan Medical Protocols'}
            </button>
            {results.health && <div className="p-6 bg-rose-50/50 dark:bg-rose-950/20 rounded-[2rem] text-sm text-gray-600 dark:text-slate-300 whitespace-pre-line leading-relaxed border border-rose-100 dark:border-rose-900/30">{results.health}</div>}
          </section>

          <section className="bg-white dark:bg-slate-900 p-8 md:p-10 rounded-[3.5rem] shadow-xl border border-gray-100 dark:border-slate-800 group hover:border-emerald-200 transition-all h-full">
            <div className="flex items-center space-x-5 mb-10">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-3xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform"><Coins size={32} /></div>
              <div>
                <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Fin-Scan</h2>
                <p className="text-gray-400 font-black uppercase tracking-widest text-[9px]">Financial Curation</p>
              </div>
            </div>
            <button onClick={() => triggerAI('currency', getCurrencyIntel, genericInput)} disabled={loading.currency || !genericInput} className="w-full py-5 bg-emerald-500 text-white rounded-[2rem] font-black uppercase tracking-widest text-[10px] mb-6 disabled:opacity-50">
              {loading.currency ? <Loader2 className="animate-spin mx-auto" /> : 'Audit Financial Status'}
            </button>
            {results.currency && <div className="p-6 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-[2rem] text-sm text-gray-600 dark:text-slate-300 whitespace-pre-line leading-relaxed border border-emerald-100 dark:border-emerald-900/30">{results.currency.text}</div>}
          </section>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2">
            <section className="bg-gray-900 text-white p-12 rounded-[4rem] shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-12 text-white/5 group-hover:scale-150 transition-transform duration-1000"><Wand2 size={200} /></div>
               <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 mb-16 relative z-10">
                  <div className="flex items-center space-x-6">
                    <div className="p-5 bg-white/10 rounded-3xl backdrop-blur-xl border border-white/20"><Wand2 size={40} className="text-sky-300" /></div>
                    <div>
                      <h3 className="text-4xl font-black tracking-tight text-white">Master Planner</h3>
                      <p className="text-sky-300 font-black uppercase tracking-[0.4em] text-[10px]">Generative Schedule Studio</p>
                    </div>
                  </div>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 mb-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Duration (Days)</label>
                    <input type="number" value={itineraryInput.days} onChange={(e) => setItineraryInput({...itineraryInput, days: parseInt(e.target.value)})} className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 font-black text-2xl focus:ring-4 focus:ring-sky-500/20 outline-none" />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Primary Interest</label>
                    <select value={itineraryInput.interest} onChange={(e) => setItineraryInput({...itineraryInput, interest: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 font-black text-xl focus:ring-4 focus:ring-sky-500/20 outline-none">
                      <option value="adventure">High Adventure</option>
                      <option value="heritage">Heritage & Culture</option>
                      <option value="wellness">Wellness & Zen</option>
                      <option value="streetfood">Culinary & Street Food</option>
                    </select>
                  </div>
               </div>
               <button onClick={() => triggerAI('itinerary', generateItinerary, genericInput || itineraryInput.dest, itineraryInput.days, itineraryInput.interest, itineraryInput.language)} disabled={loading.itinerary || (!genericInput && !itineraryInput.dest)} className="w-full py-8 bg-sky-500 hover:bg-sky-400 text-white rounded-[2.5rem] font-black flex items-center justify-center space-x-4 transition-all shadow-3xl disabled:opacity-50">
                 {loading.itinerary ? <Loader2 className="animate-spin" /> : <Sparkles />}
                 <span className="uppercase tracking-[0.2em] text-xs">Curate Master Plan</span>
               </button>
               {results.itinerary && (
                 <div className="mt-12 p-10 bg-white/5 rounded-[3rem] border border-white/10 backdrop-blur-md max-h-[500px] overflow-y-auto">
                   <div className="prose dark:prose-invert max-w-none whitespace-pre-line text-sky-50 text-lg leading-relaxed font-medium mb-8">{results.itinerary.text}</div>
                 </div>
               )}
            </section>
          </div>
          <div className="lg:col-span-1">
             <section className="bg-indigo-600 text-white p-10 rounded-[3.5rem] shadow-4xl h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-black mb-4">Dreamscape</h3>
                  <p className="text-indigo-100 text-sm font-medium leading-relaxed mb-8">AI visualization of your next target destination.</p>
                  <div className="bg-white/5 p-4 rounded-[2.5rem] border border-white/10 mb-8 aspect-video flex items-center justify-center overflow-hidden">
                    {visualResult ? <img src={visualResult} className="w-full h-full object-cover rounded-3xl" alt="AI Destination" /> : <ImageIcon className="text-white/20" size={64} />}
                  </div>
                </div>
                <button onClick={handleVisualize} disabled={loading.visualize || !genericInput} className="w-full py-5 bg-white text-indigo-600 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-sky-50 transition-all disabled:opacity-50">
                  {loading.visualize ? <Loader2 className="animate-spin mx-auto" /> : 'Visualize Potential'}
                </button>
             </section>
          </div>
        </div>
        
        <div className="mt-24"><AdUnit type="Leaderboard" /></div>
      </div>
    </div>
  );
};
