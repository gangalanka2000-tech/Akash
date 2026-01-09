
import React from 'react';
import { ShieldCheck, FileText, Scale, Lock } from 'lucide-react';

export const Terms: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pt-40 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-indigo-100">
            <Scale size={14} />
            <span>Legal Framework v1.0</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter mb-8 leading-none">
            Terms of <span className="text-gradient">Service.</span>
          </h1>
        </header>

        <div className="space-y-16 prose prose-xl max-w-none text-gray-500 font-medium">
          <section>
            <h2 className="text-3xl font-black text-gray-900 mb-6 flex items-center">
               <FileText className="mr-4 text-indigo-500" size={28} />
               1. Acceptance of Strategy
            </h2>
            <p>By accessing WanderLuxe, you agree to bound by our algorithmic content delivery system and travel intelligence protocols. These terms govern your use of the entire high-CPC network.</p>
          </section>

          <section>
            <h2 className="text-3xl font-black text-gray-900 mb-6 flex items-center">
               <Lock className="mr-4 text-emerald-500" size={28} />
               2. Intellectual Asset Use
            </h2>
            <p>All content generated via Gemini AI and our editorial team is the property of WanderLuxe. Unauthorized scraping or redistribution of our travel intelligence assets is strictly prohibited under global digital protection acts.</p>
          </section>

          <section>
            <h2 className="text-3xl font-black text-gray-900 mb-6 flex items-center">
               <ShieldCheck className="mr-4 text-sky-500" size={28} />
               3. AdSense Compliance
            </h2>
            <p>You acknowledge that our site utilizes Google AdSense. Users must not engage in fraudulent click behavior or artificial traffic generation. We reserve the right to terminate access for users compromising our advertising ecosystem health.</p>
          </section>

          <div className="bg-gray-50 p-12 rounded-[3.5rem] border border-gray-100 mt-20 text-sm italic">
            Disclaimer: WanderLuxe provides travel guidance based on current available data and AI modeling. We are not responsible for external travel risks or financial outcomes derived from our "High-CPC" insights.
          </div>
        </div>
      </div>
    </div>
  );
};
