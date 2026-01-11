
import React, { useMemo, useState, useEffect } from 'react';
import { Hero } from '../components/Hero';
import { DestinationCard } from '../components/DestinationCard';
import { DESTINATIONS, BLOG_POSTS } from '../constants';
import { AdUnit } from '../components/AdUnit';
import { getLiveTravelAlerts } from '../services/gemini';
import {
  Map, Globe, Sparkles, Zap, BookOpen, ArrowRight, HelpCircle, Plus, Minus, Navigation, History, CloudRain, Activity, Flame, Compass, MapPin, Star, ShieldAlert, Coins, Radio, Fingerprint, Layers, BarChart3, ShieldCheck, Quote, Globe2, Network, Calendar, ExternalLink, Loader2, AlertCircle, RefreshCw
} from 'lucide-react';

const FAQ_DATA = [
  { q: "Is travel to Sri Lanka safe in 2025?", a: "Absolutely. Sri Lanka has entered a new era of stability and luxury. Our AI-monitored safety grid reports high security compliance for all 450 local heritage nodes." },
  { q: "What is the best way to get around the island?", a: "For the best experience, we recommend private luxury SUVs for the hill country and the 'Ella Odyssey' observation deck for scenic beauty." }
];

const VOICES = [
  { name: "Elena R.", role: "Global Nomad", text: "The AI concierge pinpointed a secret tea bungalow in Ella that wasn't on any map. Transformative experience.", rating: 5 },
  { name: "Marcus T.", role: "Heritage Scholar", text: "WanderLuxe's archive on Sigiriya is the most accurate digital record I've encountered in a decade.", rating: 5 }
];

export const Home: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [liveAlerts, setLiveAlerts] = useState<{ text: string, sources: any[] } | null>(null);
  const [loadingAlerts, setLoadingAlerts] = useState(true);
  const [lang, setLang] = useState<'en' | 'si'>(() => (localStorage.getItem('wanderluxe_lang') as 'en' | 'si') || 'en');

  const featuredDestinations = useMemo(() => DESTINATIONS.slice(0, 3), []);
  const [livePulse, setLivePulse] = useState(0);

  useEffect(() => {
    const handleLangChange = (e: any) => setLang(e.detail);
    window.addEventListener('lang-changed', handleLangChange);
    return () => window.removeEventListener('lang-changed', handleLangChange);
  }, []);

  const fetchAlerts = async () => {
    setLoadingAlerts(true);
    const data = await getLiveTravelAlerts(lang);
    setLiveAlerts(data);
    setLoadingAlerts(false);
  };

  useEffect(() => {
    fetchAlerts();
  }, [lang]);

  const mixedPosts = useMemo(() => {
    const locals = BLOG_POSTS.filter(p => p.location !== undefined).slice(0, 3);
    const globals = BLOG_POSTS.filter(p => p.location === undefined).slice(0, 3);
    return [...locals, ...globals];
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setLivePulse(p => (p + 1) % 4), 3000);
    return () => clearInterval(interval);
  }, []);

  const pulseData = [
    { label: "Weather Alert", val: "Scanning Ella Node", icon: <CloudRain className="text-sky-400" /> },
    { label: "Currency Intel", val: "LKR Exchange Active", icon: <Coins className="text-emerald-400" /> },
    { label: "Safety Status", val: "Galle Fort Secure", icon: <ShieldAlert className="text-rose-400" /> },
    { label: "Trending Node", val: "Sigiriya Uplinked", icon: <Zap className="text-amber-400" /> }
  ];

  return (
    <div className="pb-32 overflow-hidden bg-white dark:bg-slate-950">
      <Hero onSearch={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'destinations' }))} />

      {/* Live Intelligence Feed Bar */}
      <section className="relative z-20 -mt-12 max-w-7xl mx-auto px-4">
        <div className="glass p-6 md:p-8 rounded-[3rem] shadow-5xl border-white/40 flex flex-col lg:flex-row items-center justify-between gap-8 group transition-all hover:border-indigo-500/30">
          <div className="flex items-center space-x-6">
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-500 rounded-2xl animate-ping opacity-20"></div>
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-2xl relative z-10 transition-transform group-hover:rotate-12">
                <Radio size={28} className="animate-pulse" />
              </div>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-500 mb-1">Bureau Pulse</p>
              <h3 className="text-xl font-black text-gray-900 dark:text-white tracking-tight uppercase">Live Intelligence</h3>
            </div>
          </div>

          <div className="flex-grow overflow-hidden relative h-14 flex items-center">
            <div className="flex items-center space-x-8 animate-in fade-in slide-in-from-right-8 duration-700" key={livePulse}>
              <div className="p-3 bg-indigo-50 dark:bg-slate-900 rounded-2xl border border-indigo-100 dark:border-indigo-900/30">
                {pulseData[livePulse].icon}
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">{pulseData[livePulse].label}</span>
                <span className="text-sm font-black text-gray-900 dark:text-white">{pulseData[livePulse].val}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={fetchAlerts}
              className="p-5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm active:scale-95"
              title="Manual Refresh"
            >
              <RefreshCw size={20} className={loadingAlerts ? 'animate-spin' : ''} />
            </button>
            <button onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'emergency' }))} className="px-10 py-5 bg-gray-900 dark:bg-white dark:text-gray-900 text-white rounded-3xl font-black text-[10px] uppercase tracking-widest hover:bg-rose-600 hover:text-white transition-all flex items-center space-x-3 shadow-2xl active:scale-95">
              <ShieldAlert size={16} />
              <span>Access Protocols</span>
            </button>
          </div>
        </div>
      </section>

      {/* NEW: Live Intelligence Bulletin Section (Real-time Google Grounding) */}
      <section className="max-w-7xl mx-auto px-4 py-32">
        <div className="bg-indigo-50 dark:bg-slate-900/50 rounded-[4rem] p-10 md:p-20 border border-indigo-100 dark:border-indigo-900/30 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-12 text-indigo-500/5 rotate-12 group-hover:rotate-0 transition-transform duration-1000">
            <Globe2 size={300} />
          </div>

          <div className="flex flex-col lg:flex-row gap-16 items-start relative z-10">
            <div className="lg:w-1/3">
              <div className="inline-flex items-center space-x-3 text-indigo-600 font-black text-[11px] uppercase tracking-[0.6em] mb-8">
                <Zap size={20} className="animate-pulse" /> <span>Real-Time News Stream</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter leading-[0.85] mb-8">
                {lang === 'si' ? 'සජීවී බුද්ධි පුවත්.' : 'Intelligence Bulletin.'}
              </h2>
              <p className="text-xl text-gray-500 dark:text-slate-400 font-medium leading-relaxed mb-10">
                {lang === 'si'
                  ? 'Gemini AI සහ සජීවී ගෝලීය දත්ත මඟින් පිරික්සන ලද නවතම සංචාරක තොරතුරු සහ අනතුරු ඇඟවීම්.'
                  : 'Live travel alerts and safety news cross-referenced with real-time global satellite grounding for maximum accuracy.'}
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white shadow-lg">AI</div>)}
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Verified by WanderLuxe Bureau</span>
              </div>
            </div>

            <div className="lg:w-2/3 w-full">
              {loadingAlerts ? (
                <div className="bg-white/50 dark:bg-slate-800/50 rounded-[3rem] p-12 flex flex-col items-center justify-center text-center space-y-6 min-h-[400px] border-2 border-dashed border-indigo-100 dark:border-indigo-900/30">
                  <Loader2 className="animate-spin text-indigo-600" size={48} />
                  <p className="text-indigo-600 font-black uppercase tracking-[0.4em] text-xs animate-pulse">Syncing Global Intelligence Grid...</p>
                </div>
              ) : (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-700">
                  <div className="bg-white dark:bg-slate-800 p-10 md:p-14 rounded-[3.5rem] shadow-6xl border border-gray-100 dark:border-white/5 group-hover:border-indigo-300 transition-all">
                    <div className="prose prose-xl dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 font-medium leading-relaxed whitespace-pre-line mb-10">
                      {liveAlerts?.text}
                    </div>

                    {liveAlerts?.sources && liveAlerts.sources.length > 0 && (
                      <div className="pt-8 border-t border-gray-100 dark:border-white/5">
                        <p className="text-[10px] font-black uppercase tracking-widest text-indigo-500 mb-6 flex items-center">
                          <History size={14} className="mr-3" /> Intel Sources Identified:
                        </p>
                        <div className="flex flex-wrap gap-4">
                          {liveAlerts.sources.map((source: any, i: number) => (
                            source.web && (
                              <a
                                key={i}
                                href={source.web.uri}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center space-x-3 bg-gray-50 dark:bg-slate-900/50 px-6 py-3 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-indigo-300 transition-all group/source"
                              >
                                <span className="text-[10px] font-bold text-gray-500 group-hover/source:text-indigo-600 truncate max-w-[150px]">{source.web.title}</span>
                                <ExternalLink size={12} className="text-gray-300 group-hover/source:text-indigo-600" />
                              </a>
                            )
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between px-10">
                    <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 px-6 py-2 rounded-full">
                      <ShieldCheck size={14} /> <span>Live Security Protocols Active</span>
                    </div>
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest italic">Updated every session</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Archives */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-8 md:gap-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-3 text-indigo-600 font-black text-[10px] md:text-[11px] uppercase tracking-[0.4em] md:tracking-[0.7em] mb-6 md:mb-8">
              <Sparkles size={16} className="animate-pulse" /> <span>Premier Heritage Bureau</span>
            </div>
            <h2 className="text-5xl sm:text-7xl md:text-[9rem] font-black text-gray-900 dark:text-white tracking-tighter leading-[0.85] md:leading-[0.82] mb-6 md:mb-10">
              The Ceylon <br className="hidden sm:block" /> <span className="text-gradient">Archives.</span>
            </h2>
            <p className="text-lg md:text-2xl text-gray-400 font-medium leading-relaxed max-w-xl">
              Discover the strategic depths of 450 verified heritage nodes curated with high-precision AI.
            </p>
          </div>
          <button onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'destinations' }))} className="group px-8 md:px-12 py-6 md:py-8 bg-white dark:bg-slate-900 text-gray-900 dark:text-white border-2 border-gray-100 dark:border-slate-800 rounded-[2rem] md:rounded-[2.5rem] font-black text-[10px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.3em] hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all flex items-center justify-between md:justify-start md:space-x-8 shadow-5xl active:scale-95">
            <span>Explore All Nodes</span>
            <ArrowRight size={20} className="md:size-6 group-hover:translate-x-4 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-16">
          {featuredDestinations.map(dest => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </section>

      {/* Cultural Intel Bureau */}
      <section className="py-20 md:py-40 bg-gray-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-600/5 -z-10 blur-[150px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
            <div>
              <div className="inline-flex items-center space-x-3 text-sky-400 font-black text-[10px] md:text-[11px] uppercase tracking-[0.4em] md:tracking-[0.6em] mb-6 md:mb-8">
                <Sparkles size={16} md:size={20} /> <span>Wisdom & Heritage</span>
              </div>
              <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-none mb-6 md:mb-10 text-center lg:text-left">Cultural <br /> <span className="text-sky-400">Bureau.</span></h2>
              <p className="text-lg md:text-2xl text-gray-400 font-medium leading-relaxed mb-10 md:mb-12 text-center lg:text-left">
                Deep-dive into the spiritual rituals and ancient practices that define the Ceylon grid. Every heritage node is synchronized with real-world cultural significance.
              </p>
              <div className="grid grid-cols-2 gap-4 md:gap-8">
                <div className="p-6 md:p-8 bg-white/5 rounded-[2rem] md:rounded-[2.5rem] border border-white/10 text-center lg:text-left">
                  <p className="text-2xl md:text-3xl font-black mb-1 md:mb-2 text-white">450</p>
                  <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-gray-500">Local Nodes</p>
                </div>
                <div className="p-6 md:p-8 bg-white/5 rounded-[2rem] md:rounded-[2.5rem] border border-white/10 text-center lg:text-left">
                  <p className="text-2xl md:text-3xl font-black mb-1 md:mb-2 text-white">1,000</p>
                  <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-gray-500">Articles</p>
                </div>
              </div>
            </div>
            <div className="relative aspect-square max-w-lg mx-auto w-full">
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 to-transparent rounded-[3rem] md:rounded-[4rem] animate-pulse"></div>
              <div className="w-full h-full bg-indigo-600/10 rounded-[3rem] md:rounded-[4rem] border border-white/10 flex items-center justify-center group overflow-hidden shadow-5xl p-8">
                <History className="size-48 sm:size-64 md:size-80 text-white/5 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-1000" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 md:p-12">
                  <p className="text-2xl md:text-4xl font-black mb-6 md:mb-8 tracking-tighter text-white">Synchronized Heritage Intelligence</p>
                  <button onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'blog' }))} className="px-8 md:px-10 py-5 bg-white text-gray-900 rounded-2xl md:rounded-3xl font-black uppercase tracking-widest text-[10px] md:text-xs flex items-center justify-center space-x-3 shadow-2xl hover:bg-sky-400 hover:text-white transition-all active:scale-95">
                    <span>Access Archive</span>
                    <ArrowRight size={14} md:size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ & CTA */}
      <section className="max-w-7xl mx-auto px-4 py-20 md:py-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 items-center">
          <div className="bg-white dark:bg-slate-900 p-8 md:p-24 rounded-[3rem] md:rounded-[5rem] shadow-5xl border border-gray-100 dark:border-slate-800">
            <h2 className="text-4xl md:text-5xl font-black mb-12 md:mb-20 tracking-tighter flex items-center">
              <HelpCircle className="mr-4 md:mr-6 text-indigo-500" size={32} md:size={48} /> Intelligence FAQ
            </h2>
            <div className="space-y-6 md:space-y-8">
              {FAQ_DATA.map((faq, idx) => (
                <div key={idx} className={`rounded-[2rem] md:rounded-[3rem] transition-all overflow-hidden ${openFaq === idx ? 'bg-indigo-50 dark:bg-indigo-950/20 shadow-inner' : 'bg-gray-50 dark:bg-slate-800/50 hover:bg-gray-100'}`}>
                  <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)} className="w-full px-8 md:px-12 py-6 md:py-10 flex items-center justify-between text-left">
                    <span className="text-xl md:text-2xl font-black tracking-tight text-gray-900 dark:text-white">{faq.q}</span>
                    <div className={`p-3 md:p-4 rounded-xl md:rounded-2xl transition-all ${openFaq === idx ? 'bg-indigo-600 text-white rotate-180' : 'bg-white dark:bg-slate-800 text-gray-400'}`}>
                      {openFaq === idx ? <Minus size={18} md:size={24} /> : <Plus size={18} md:size={24} />}
                    </div>
                  </button>
                  {openFaq === idx && (
                    <div className="px-8 md:px-12 pb-8 md:pb-12 text-lg md:text-xl text-gray-500 dark:text-slate-400 font-medium leading-relaxed animate-in slide-in-from-top-4 duration-500">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center lg:text-left space-y-12 md:space-y-16">
            <div className="inline-flex items-center px-8 md:px-10 py-3 md:py-4 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 rounded-full text-[10px] md:text-[12px] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] mb-4">
              <ShieldCheck size={18} md:size={20} className="mr-3 md:mr-4" /> Secure Exploration
            </div>
            <h2 className="text-5xl sm:text-7xl md:text-[8.5rem] font-black text-gray-900 dark:text-white leading-[0.9] md:leading-[0.82] tracking-tighter">Ready for <br /> the <span className="text-indigo-600">Ascent?</span></h2>
            <p className="text-xl md:text-3xl text-gray-400 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
              Join the elite network exploring global heritage through the lens of AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 md:gap-8 justify-center lg:justify-start">
              <button onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'destinations' }))} className="px-12 md:px-20 py-8 md:py-10 bg-indigo-600 text-white rounded-[2rem] md:rounded-[3rem] font-black uppercase tracking-[0.4em] text-[10px] md:text-xs shadow-5xl hover:scale-105 transition-all active:scale-95">
                Start Scanning
              </button>
              <button onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'quiz' }))} className="px-12 md:px-20 py-8 md:py-10 bg-white dark:bg-slate-800 text-gray-900 dark:text-white border-2 border-gray-100 dark:border-slate-700 rounded-[2rem] md:rounded-[3rem] font-black uppercase tracking-[0.4em] text-[10px] md:text-xs hover:bg-gray-50 transition-all flex items-center justify-center space-x-4 shadow-xl active:scale-95">
                <Zap size={18} /> <span>Find My Destiny</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
