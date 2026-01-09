
import React from 'react';
import { RefreshCw, Zap, Calendar, ShieldCheck, Sparkles, ArrowRight, History, Globe, Cpu } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';

const UPDATES = [
  {
    version: "v3.6.0",
    date: "June 2025",
    status: "Active",
    title: "Live Intelligence Grounding",
    description: "Gemini Search Grounding තාක්ෂණය මඟින් සජීවී සංචාරක පුවත් සහ කාලගුණ දත්ත හෝම් පේජ් එකට එක් කරන ලදී.",
    features: ["Real-time News Feed", "Source Citation Links", "Contextual Translation"]
  },
  {
    version: "v3.5.0",
    date: "May 2025",
    status: "Deployed",
    title: "Cinematic Vision Gen",
    description: "Google Veo තාක්ෂණය භාවිතයෙන් 4K සංචාරක වීඩියෝ නිර්මාණය කිරීමේ හැකියාව පද්ධතියට එක් කරන ලදී.",
    features: ["High-Res Video Synthesis", "Custom Prompts", "Veo 3.1 Fast Integration"]
  },
  {
    version: "v3.4.2",
    date: "May 2025",
    status: "Deployed",
    title: "Sovereign Content Grid",
    description: "දේශීය සහ ජාත්‍යන්තර ලිපි 1,000 ක් SEO ප්‍රශස්තකරණය සහිතව පද්ධතියට ඇතුළත් කරන ලදී.",
    features: ["1,000 Articles Index", "AdSense Ready Placements", "Dual-Language Content"]
  },
  {
    version: "v4.0.0",
    date: "Q3 2025",
    status: "Upcoming",
    title: "Strategic Booking Engine",
    description: "සජීවීව හෝටල් සහ ගුවන් ගමන් වෙන් කරවා ගැනීමේ හැකියාව (Full Integration) ඇතුළත් කිරීමට නියමිතයි.",
    features: ["Live Booking API", "Financial Transaction Grid", "Premium Reward System"]
  }
];

export const Changelog: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen py-40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-24">
          <div className="inline-flex items-center space-x-3 px-6 py-2 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-[0.5em] mb-8 border border-indigo-100">
            <RefreshCw size={16} className="animate-spin-slow" />
            <span>Continuous Deployment Grid</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter leading-none mb-8">
            Update <span className="text-gradient">Logs.</span>
          </h1>
          <p className="text-xl text-gray-500 dark:text-slate-400 font-medium">
            වෙබ් අඩවියේ සිදුවන සියලුම තාක්ෂණික සහ අන්තර්ගත යාවත්කාලීන කිරීම් මෙහි සටහන් වේ.
          </p>
        </header>

        <div className="space-y-12 relative">
          <div className="absolute left-10 top-0 bottom-0 w-1 bg-gray-100 dark:bg-slate-900 hidden md:block"></div>
          
          {UPDATES.map((update, idx) => (
            <div key={idx} className="relative pl-0 md:pl-28 group">
              <div className="absolute left-8 top-10 w-5 h-5 bg-indigo-600 rounded-full hidden md:block border-4 border-white dark:border-slate-950 z-10 group-hover:scale-150 transition-transform"></div>
              
              <div className="bg-white dark:bg-slate-900 p-10 md:p-16 rounded-[4rem] shadow-xl border border-gray-100 dark:border-slate-800 transition-all hover:shadow-5xl hover:border-indigo-200">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                  <div className="flex items-center space-x-6">
                    <span className="text-3xl font-black text-indigo-600">{update.version}</span>
                    <div className="flex items-center space-x-3 text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 dark:bg-slate-800 px-6 py-2 rounded-xl">
                      <Calendar size={14} /> <span>{update.date}</span>
                    </div>
                  </div>
                  <span className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest ${
                    update.status === 'Upcoming' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'
                  }`}>
                    {update.status}
                  </span>
                </div>

                <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-6 tracking-tight">{update.title}</h3>
                <p className="text-lg text-gray-500 dark:text-slate-400 font-medium leading-relaxed mb-10">
                  {update.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {update.features.map((f, i) => (
                    <div key={i} className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-slate-800/50 rounded-2xl border border-gray-100 dark:border-white/5">
                      <Zap size={14} className="text-indigo-500" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-600 dark:text-gray-300">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 p-12 bg-indigo-600 rounded-[4rem] text-white text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-12 text-white/10 group-hover:scale-150 transition-transform duration-1000"><Cpu size={250} /></div>
          <h2 className="text-4xl font-black mb-6 relative z-10">Always Evolving.</h2>
          <p className="text-indigo-100 text-lg font-medium mb-12 relative z-10">WanderLuxe යනු හුදෙක් වෙබ් අඩවියක් නොවේ; එය නිරන්තරයෙන් වර්ධනය වන බුද්ධිමත් පද්ධතියකි.</p>
          <button onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'home' }))} className="px-16 py-6 bg-white text-indigo-600 rounded-3xl font-black uppercase tracking-widest text-xs relative z-10 hover:bg-sky-50 transition-all flex items-center justify-center space-x-4 mx-auto">
            <span>Back to Grid</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
