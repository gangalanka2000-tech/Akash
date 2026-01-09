
import React from 'react';
import { 
  Globe, 
  Zap, 
  ShieldCheck, 
  Fingerprint, 
  Cpu, 
  Layers, 
  History, 
  CheckCircle2, 
  ArrowRight,
  BookOpen,
  Sparkles,
  Award,
  Scale,
  Users
} from 'lucide-react';
import { AdUnit } from '../components/AdUnit';

export const About: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen pb-32">
      {/* Cinematic Hero Section */}
      <section className="relative pt-64 pb-48 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552423150-14e91054366e?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-20 grayscale"></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950 via-gray-950 to-sky-950 opacity-90"></div>
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-500/10 blur-[180px] rounded-full"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-3 px-8 py-3 bg-white/5 backdrop-blur-3xl text-sky-400 rounded-full text-[12px] font-black uppercase tracking-[0.5em] mb-12 border border-white/10 shadow-2xl animate-in fade-in slide-in-from-top-6 duration-1000">
            <Fingerprint size={18} className="animate-pulse" />
            <span>Digital Identity & Heritage Intelligence</span>
          </div>
          <h1 className="text-6xl md:text-[10rem] font-black text-white mb-12 tracking-tighter leading-none animate-in fade-in zoom-in duration-1000">
            The <span className="text-gradient">Luxe</span> Story.
          </h1>
          <p className="text-2xl md:text-5xl text-gray-300 max-w-5xl mx-auto leading-tight font-black mb-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300">
            Fusing the future of artificial intelligence with the eternal legacy of global heritage.
          </p>
          <div className="h-1 w-32 bg-indigo-600 mx-auto rounded-full mb-12"></div>
        </div>
      </section>

      {/* Strategic Mission Grid */}
      <section className="max-w-7xl mx-auto px-4 py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-indigo-600 p-12 md:p-20 rounded-[4rem] text-white flex flex-col justify-between relative overflow-hidden group shadow-5xl h-[600px]">
            <div className="absolute top-0 right-0 p-12 text-white/10 group-hover:scale-110 transition-transform duration-1000">
              <Globe size={300} />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center mb-10"><Zap className="text-sky-300" size={32} /></div>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-none tracking-tighter">Our Global <br/> Mission.</h2>
              <p className="text-xl text-indigo-50 font-medium max-w-xl leading-relaxed">
                We are on a journey to catalog the world's most significant nodes, starting with the spiritual heart of the Indian Ocean—Sri Lanka.
              </p>
            </div>
            <div className="flex items-center space-x-12 relative z-10">
              <div>
                <p className="text-5xl font-black">1,000</p>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-60">Verified Nodes</p>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div>
                <p className="text-5xl font-black">2.5M</p>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-60">Data Points</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-12 rounded-[4rem] border border-gray-100 dark:border-slate-800 shadow-xl flex flex-col justify-between h-[600px]">
            <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 rounded-3xl flex items-center justify-center"><ShieldCheck size={32} /></div>
            <div>
              <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-6">Verified by AI.</h3>
              <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed mb-10">
                Our intelligence layer is powered by Google Gemini, ensuring every recommendation is vetted against real-time satellite data and EEAT standards.
              </p>
              <div className="flex items-center text-indigo-600 font-black text-[10px] uppercase tracking-widest">
                <span>EEAT Standards</span> <ArrowRight size={14} className="ml-2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Excellence - CRITICAL FOR ADSENSE */}
      <section className="bg-gray-50 dark:bg-slate-900/50 py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="inline-flex items-center space-x-3 text-indigo-600 font-black text-[10px] uppercase tracking-[0.4em] mb-8">
                <Award size={20} /> <span>Journalistic Integrity</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tighter mb-8 leading-tight">Editorial <span className="text-indigo-600">Standards.</span></h2>
              <p className="text-xl text-gray-500 dark:text-gray-400 font-medium leading-relaxed mb-12">
                Every piece of intelligence on WanderLuxe undergoes a dual-layer verification process. We combine advanced LLM reasoning with expert human oversight to ensure accuracy, safety, and cultural sensitivity.
              </p>
              <div className="space-y-6">
                {[
                  { title: "Fact-Checked Intelligence", icon: <CheckCircle2 className="text-emerald-500" /> },
                  { title: "Unbiased Recommendations", icon: <Scale className="text-sky-500" /> },
                  { title: "Real-time Data Grounding", icon: <Layers className="text-indigo-500" /> }
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-4 p-6 bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-800">
                    {item.icon}
                    <span className="font-black text-gray-900 dark:text-white uppercase tracking-widest text-xs">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-indigo-600 rounded-[4rem] overflow-hidden shadow-5xl group">
                <img 
                  src="https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&q=80&w=1000" 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000" 
                  alt="Editorial Process" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/80 to-transparent flex flex-col justify-end p-12">
                  <p className="text-white font-black text-2xl mb-2">Expert Vetted.</p>
                  <p className="text-indigo-200 font-medium">Verified by our global board of travel journalists.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Bar */}
      <section className="bg-white dark:bg-slate-950 py-24 border-y border-gray-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
           <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all">
             <div className="flex items-center space-x-3 font-black text-xl text-gray-900 dark:text-white"><Cpu /> <span>GEMINI 3.0</span></div>
             <div className="flex items-center space-x-3 font-black text-xl text-gray-900 dark:text-white"><Globe /> <span>GOOGLE SEARCH</span></div>
             <div className="flex items-center space-x-3 font-black text-xl text-gray-900 dark:text-white"><Layers /> <span>SATELLITE GROUNDING</span></div>
             <div className="flex items-center space-x-3 font-black text-xl text-gray-900 dark:text-white"><Fingerprint /> <span>SECURE IDENTITY</span></div>
           </div>
        </div>
      </section>

      <AdUnit type="Leaderboard" className="my-32" />

      {/* Team Bureau */}
      <section className="max-w-7xl mx-auto px-4 py-32">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter mb-8">The Bureau.</h2>
          <p className="text-gray-500 font-black uppercase tracking-[0.5em] text-xs">Architects of the Heritage Grid</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="p-16 bg-gray-950 rounded-[4rem] text-white flex flex-col justify-between h-[550px] relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1000')] bg-cover opacity-10 group-hover:scale-110 transition-transform duration-1000"></div>
            <div className="relative z-10">
              <h4 className="text-3xl font-black mb-6">Editorial Unit</h4>
              <p className="text-gray-400 text-lg leading-relaxed">
                A collective of world-class travel journalists and local heritage experts vetting every syllable of our archives.
              </p>
            </div>
            <div className="relative z-10 flex items-center space-x-4">
               <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center"><CheckCircle2 className="text-indigo-400" /></div>
               <span className="text-[10px] font-black uppercase tracking-widest text-white/50">Human Vetted Content</span>
            </div>
          </div>

          <div className="p-16 bg-indigo-600 rounded-[4rem] text-white flex flex-col justify-between h-[550px] relative overflow-hidden group shadow-3xl">
            <div className="absolute top-0 right-0 p-12 text-white/10 group-hover:rotate-12 transition-transform duration-1000"><History size={250} /></div>
            <div className="relative z-10">
              <h4 className="text-3xl font-black mb-6">Cognitive Bureau</h4>
              <p className="text-indigo-100 text-lg leading-relaxed">
                Our AI engineering core dedicated to real-time safety, translation, and generative itinerary synthesis.
              </p>
            </div>
            <button onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'contact' }))} className="relative z-10 w-full py-6 bg-white text-indigo-600 rounded-3xl font-black uppercase tracking-widest text-xs hover:bg-sky-50 transition-all flex items-center justify-center space-x-3">
              <span>Connect with the Bureau</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
