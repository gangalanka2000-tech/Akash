
import React, { useState, useEffect } from 'react';
import { Shield, X } from 'lucide-react';

export const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent-v1');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('cookie-consent-v1', 'accepted');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 md:bottom-8 left-4 md:left-8 right-4 md:right-8 z-[100] animate-in fade-in slide-in-from-bottom-10 duration-700">
      <div className="max-w-4xl mx-auto glass p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] shadow-4xl border-white/50 flex flex-col md:flex-row items-center gap-6 md:gap-8">
        <div className="w-12 h-12 md:w-16 md:h-16 bg-indigo-600 rounded-xl md:rounded-2xl flex items-center justify-center text-white shrink-0 shadow-xl">
          <Shield className="size-6 md:size-7" />
        </div>
        <div className="flex-grow text-center md:text-left">
          <h4 className="text-lg md:text-xl font-black text-gray-900 dark:text-white mb-1 md:mb-2 tracking-tight">Privacy Settings</h4>
          <p className="text-gray-500 dark:text-slate-400 text-[11px] md:text-sm font-medium leading-relaxed">
            We use high-precision algorithms to optimize your experience. By continuing, you agree to our data strategy.
          </p>
        </div>
        <div className="flex items-center space-x-4 shrink-0 w-full md:w-auto justify-center md:justify-start">
          <button
            onClick={() => setIsVisible(false)}
            className="px-4 md:px-6 py-3 md:py-4 text-gray-400 font-bold text-[10px] md:text-xs uppercase tracking-widest hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            Decline
          </button>
          <button
            onClick={accept}
            className="px-8 md:px-10 py-3 md:py-4 bg-indigo-600 text-white rounded-lg md:rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:bg-sky-500 transition-all active:scale-95"
          >
            Accept Intel
          </button>
        </div>
      </div>
    </div>
  );
};
