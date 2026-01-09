
import React from 'react';
import { AlertTriangle, ShieldCheck, Scale, Info } from 'lucide-react';

export const Disclaimer: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-950 py-40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-rose-50 dark:bg-rose-950/30 text-rose-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-rose-100 dark:border-rose-900">
            <AlertTriangle size={14} />
            <span>Operational Safeguard</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter mb-8 leading-none">
            Disclaimer <span className="text-rose-600">Protocol.</span>
          </h1>
          <p className="text-xl text-gray-500 font-bold uppercase tracking-widest">Legal Notice v1.0</p>
        </header>

        <div className="space-y-12 text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
          <section className="bg-gray-50 dark:bg-slate-900 p-10 rounded-[3rem] border border-gray-100 dark:border-slate-800">
             <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6 flex items-center">
               <Info className="mr-3 text-indigo-500" /> AI Intelligence Accuracy
             </h2>
             <p>All information provided on WanderLuxe is generated with the assistance of Artificial Intelligence (Google Gemini). While we strive for surgical precision, the nature of travel data (weather, prices, safety) changes rapidly. We do not guarantee 100% accuracy of the information provided.</p>
          </section>

          <section>
             <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6">No Professional Advice</h2>
             <p>The content provided is for informational and inspirational purposes only. It does not constitute professional travel, financial, medical, or legal advice. Users are encouraged to verify critical information (like visa requirements and health protocols) with official government sources.</p>
          </section>

          <section className="bg-rose-50 dark:bg-rose-950/20 p-10 rounded-[3rem] border border-rose-100 dark:border-rose-900/30">
             <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6 flex items-center">
               <ShieldCheck className="mr-3 text-rose-600" /> External Links
             </h2>
             <p>Our platform contains links to external websites and resources. WanderLuxe is not responsible for the content, privacy policies, or practices of any third-party sites or services.</p>
          </section>

          <div className="p-8 bg-gray-900 text-white rounded-[2.5rem] flex items-center space-x-6">
             <Scale className="text-indigo-400 shrink-0" size={40} />
             <p className="text-sm font-bold opacity-80 leading-relaxed italic">
               By using this site, you acknowledge that you take full responsibility for any travel decisions made based on our AI-generated intelligence grid.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};
