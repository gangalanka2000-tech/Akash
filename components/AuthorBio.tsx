
import React from 'react';
import { Users, ShieldCheck, Award, Linkedin, Globe, Sparkles } from 'lucide-react';

export const AuthorBio: React.FC = () => {
  return (
    <div className="mt-20 p-10 bg-indigo-50/30 rounded-[3rem] border border-indigo-100 flex flex-col md:flex-row items-center gap-10">
      <div className="w-24 h-24 bg-gray-900 rounded-[2rem] flex items-center justify-center text-white shrink-0 shadow-2xl">
        <Users size={40} />
      </div>
      <div className="flex-grow text-center md:text-left">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-3">
          <h4 className="text-2xl font-black text-gray-900 tracking-tight">WanderLuxe Editorial Bureau</h4>
          <div className="flex items-center px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-[9px] font-black uppercase tracking-widest">
            <ShieldCheck size={12} className="mr-1" /> Quality Verified
          </div>
        </div>
        <p className="text-gray-500 text-sm font-medium leading-relaxed mb-6 max-w-2xl">
          Our editorial team combines human expertise with advanced data-driven intelligence to curate premium travel guides. Every piece of content is analyzed for accuracy, safety, and high-value travel insights.
        </p>
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-6">
          <div className="flex items-center text-xs font-bold text-gray-400">
            <Globe size={16} className="mr-2 text-sky-500" /> Global Intelligence Network
          </div>
          <div className="flex items-center text-xs font-bold text-amber-500">
            <Sparkles size={16} className="mr-2" /> AI-Enhanced Research
          </div>
          <div className="flex items-center text-xs font-bold text-indigo-600">
            <Award size={16} className="mr-2" /> Content Standards v2.0
          </div>
        </div>
      </div>
    </div>
  );
};
