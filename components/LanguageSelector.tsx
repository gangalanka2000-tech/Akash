
import React, { useState, useEffect } from 'react';
import { Globe, Check } from 'lucide-react';

export const LanguageSelector: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'si'>(() => {
    return (localStorage.getItem('wanderluxe_lang') as 'en' | 'si') || 'en';
  });

  const toggleLang = (newLang: 'en' | 'si') => {
    if (newLang === lang) return;
    setLang(newLang);
    localStorage.setItem('wanderluxe_lang', newLang);
    
    // Notify the entire app about the language change without reloading the page
    window.dispatchEvent(new CustomEvent('lang-changed', { detail: newLang }));
  };

  return (
    <div className="flex bg-gray-100 dark:bg-white/5 backdrop-blur-md p-1 rounded-2xl border border-gray-200 dark:border-white/10">
      <button 
        onClick={() => toggleLang('en')}
        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center space-x-2 ${lang === 'en' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-500 hover:text-indigo-600'}`}
      >
        <span>EN</span>
        {lang === 'en' && <Check size={10} />}
      </button>
      <button 
        onClick={() => toggleLang('si')}
        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center space-x-2 ${lang === 'si' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-500 hover:text-indigo-600'}`}
      >
        <span className="si-text">සිංහල</span>
        {lang === 'si' && <Check size={10} />}
      </button>
    </div>
  );
};
