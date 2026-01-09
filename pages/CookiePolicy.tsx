
import React from 'react';
import { Shield, Eye, Lock, Database, Info } from 'lucide-react';

export const CookiePolicy: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-950 py-40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-sky-50 dark:bg-sky-950/30 text-sky-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-sky-100 dark:border-sky-900">
            <Shield size={14} />
            <span>Data Transparency</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter mb-8 leading-none">
            Cookie <span className="text-sky-600">Strategy.</span>
          </h1>
          <p className="text-xl text-gray-500 font-bold uppercase tracking-widest">Effective: June 2025</p>
        </header>

        <div className="space-y-16 text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
          <section>
             <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-6 flex items-center">
               <Database className="mr-4 text-sky-500" /> What are Cookies?
             </h2>
             <p>Cookies are small text files that are used to store small pieces of information. They are stored on your device when the website is loaded on your browser. These cookies help us make the website function properly, make it more secure, provide better user experience, and analyze what works and where it needs improvement.</p>
          </section>

          <section className="bg-indigo-50/50 dark:bg-indigo-950/10 p-12 rounded-[4rem] border border-indigo-100 dark:border-indigo-900/30">
            <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-6 flex items-center">
               <Eye className="mr-4 text-indigo-600" /> How we use Cookies
            </h2>
            <p>As most of the online services, our website uses first-party and third-party cookies for several purposes. First-party cookies are mostly necessary for the website to function the right way, and they do not collect any of your personally identifiable data.</p>
            <p className="mt-4">The third-party cookies used on our website are mainly for understanding how the website performs, how you interact with our website, keeping our services secure, providing advertisements that are relevant to you (Google AdSense), and all in all providing you with a better and improved user experience.</p>
          </section>

          <section>
            <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-6 flex items-center">
               <Lock className="mr-4 text-emerald-500" /> Types of Cookies we use
            </h2>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 shrink-0"></div>
                <div><span className="font-black text-gray-900 dark:text-white">Essential:</span> Some cookies are essential for you to be able to experience the full functionality of our site.</div>
              </li>
              <li className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-sky-500 rounded-full mt-2 shrink-0"></div>
                <div><span className="font-black text-gray-900 dark:text-white">Marketing:</span> These cookies are used to personalize the advertisements that we show to you (AdSense) so that they are meaningful to you.</div>
              </li>
            </ul>
          </section>

          <div className="p-8 bg-gray-900 text-white rounded-[2.5rem] flex items-center space-x-6">
             <Info className="text-sky-400 shrink-0" size={40} />
             <p className="text-sm font-bold opacity-80 leading-relaxed italic">
               You can manage your cookie preferences at any time by clicking the "Privacy Settings" link in the footer of our website.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};
