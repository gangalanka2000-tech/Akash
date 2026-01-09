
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
    <div className="fixed bottom-8 left-8 right-8 z-[100] animate-in fade-in slide-in-from-bottom-10 duration-700">
      <div className="max-w-4xl mx-auto glass p-8 rounded-[2.5rem] shadow-4xl border-white/50 flex flex-col md:flex-row items-center gap-8">
        <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-xl">
          <Shield size={28} />
        </div>
        <div className="flex-grow text-center md:text-left">
          <h4 className="text-xl font-black text-gray-900 mb-2 tracking-tight">Privacy Settings</h4>
          <p className="text-gray-500 text-sm font-medium leading-relaxed">
            We use cookies and high-precision algorithms to optimize your travel experience and personalize premium AdSense content. By continuing, you agree to our data strategy.
          </p>
        </div>
        <div className="flex items-center space-x-4 shrink-0">
          <button 
            onClick={() => setIsVisible(false)}
            className="px-6 py-4 text-gray-400 font-bold text-xs uppercase tracking-widest hover:text-gray-900 transition-colors"
          >
            Decline
          </button>
          <button 
            onClick={accept}
            className="px-10 py-4 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:bg-sky-500 transition-all active:scale-95"
          >
            Accept Intel
          </button>
        </div>
      </div>
    </div>
  );
};
