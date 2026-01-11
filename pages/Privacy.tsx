
import React from 'react';
import { Shield, Lock, Eye, Globe, Info } from 'lucide-react';

export const Privacy: React.FC = () => {
  return (
    <div className="bg-white py-40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-20">
          <div className="inline-flex items-center space-x-3 px-6 py-2 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-indigo-100">
            <Shield size={16} />
            <span>Privacy Shield v2.1</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter mb-8 leading-none">
            Privacy <span className="text-indigo-600">Policy.</span>
          </h1>
          <p className="text-xl text-gray-500 font-bold">Last updated: June 2025</p>
        </header>

        <div className="space-y-16 prose prose-xl max-w-none text-gray-600 font-medium leading-relaxed">
          <section className="bg-slate-50 p-12 rounded-[3.5rem] border border-slate-100">
             <div className="flex items-center space-x-4 mb-6">
               <Info className="text-indigo-500" size={32} />
               <h2 className="text-3xl font-black text-gray-900 m-0">Introduction</h2>
             </div>
             <p>At WanderLuxe, accessible from wanderluxe.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by WanderLuxe and how we use it.</p>
          </section>

          <section>
            <h2 className="text-3xl font-black text-gray-900 mb-6 flex items-center">
               <Globe className="mr-4 text-sky-500" size={28} />
               Log Files
            </h2>
            <p>WanderLuxe follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this and a part of hosting services' analytics. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks.</p>
          </section>

          <section className="bg-indigo-50/50 p-12 rounded-[3.5rem] border border-indigo-100">
            <h2 className="text-3xl font-black text-gray-900 mb-6 flex items-center">
               <Eye className="mr-4 text-indigo-600" size={28} />
               Google AdSense & DoubleClick Cookie
            </h2>
            <p>Google is one of the third-party vendors on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to our site and other sites on the internet. However, visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at the following URL – <a href="https://policies.google.com/technologies/ads" target="_blank" className="text-indigo-600 underline">https://policies.google.com/technologies/ads</a></p>
          </section>

          <section>
            <h2 className="text-3xl font-black text-gray-900 mb-6 flex items-center">
               <Lock className="mr-4 text-emerald-500" size={28} />
               Data Protection Rights (GDPR/CCPA)
            </h2>
            <p>We would like to make sure you are fully aware of all of your data protection rights. Every user is entitled to the following: The right to access, The right to rectification, The right to erasure, The right to restrict processing, The right to object to processing, and The right to data portability.</p>
          </section>

          <div className="p-8 bg-gray-900 text-white rounded-[2.5rem] flex items-center space-x-6">
             <Shield className="text-indigo-400 shrink-0" size={40} />
             <p className="text-sm font-bold opacity-80 leading-relaxed italic">
               Note: This policy is designed to be fully compliant with Google AdSense requirements. Ensure your publisher ID is correctly placed in index.html for verification.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};
