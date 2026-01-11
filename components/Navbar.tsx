
import React, { useState, useEffect } from 'react';
import { Menu, X, Compass, Map, CreditCard, BookOpen, Moon, Sun, Heart, Search, Image as ImageIcon, Bed, Globe } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [vaultCount, setVaultCount] = useState(0);
  const [lang, setLang] = useState<'en' | 'si'>('en');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);

    const updateVaultCount = () => {
      const saved = localStorage.getItem('wanderluxe_vault');
      if (saved) setVaultCount(JSON.parse(saved).length);
    };

    updateVaultCount();
    window.addEventListener('vault-updated', updateVaultCount);

    const savedLang = localStorage.getItem('wanderluxe_lang') as 'en' | 'si';
    if (savedLang) setLang(savedLang);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('vault-updated', updateVaultCount);
    };
  }, []);

  const toggleDark = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    document.documentElement.classList.toggle('dark');
    window.dispatchEvent(new CustomEvent('theme-changed', { detail: newDark }));
  };

  const navItems = [
    { name: lang === 'en' ? 'Home' : 'මුල', id: 'home', icon: <Compass size={18} /> },
    { name: lang === 'en' ? 'Map' : 'සිතියම', id: 'map', icon: <Map size={18} /> },
    { name: lang === 'en' ? 'Heritage' : 'උරුමය', id: 'destinations', icon: <Globe size={18} /> },
    { name: lang === 'en' ? 'Stay' : 'නවාතැන්', id: 'hotels', icon: <Bed size={18} /> },
    { name: lang === 'en' ? 'Blog' : 'බ්ලොග්', id: 'blog', icon: <BookOpen size={18} /> },
    { name: lang === 'en' ? 'Tools' : 'මෙවලම්', id: 'tools', icon: <CreditCard size={18} /> },
  ];

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 md:px-8 py-4 ${scrolled ? 'translate-y-0' : 'translate-y-2'}`}>
      <nav className={`max-w-7xl mx-auto transition-all duration-500 rounded-[2.5rem] px-6 md:px-10 py-4 ${scrolled ? 'glass shadow-2xl border-white/50' : 'bg-transparent'
        }`}>
        <div className="flex justify-between items-center">
          <div
            className="flex items-center cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mr-3 shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-transform">
              <Compass size={22} />
            </div>
            <span className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tighter">
              Wander<span className="text-indigo-600">Luxe</span>
            </span>
          </div>

          <div className="hidden xl:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] transition-all rounded-full ${currentPage === item.id
                    ? 'bg-indigo-600 text-white shadow-xl'
                    : 'text-gray-500 hover:text-indigo-600 hover:bg-white/50'
                  }`}
              >
                {item.icon}
                <span className={lang === 'si' ? 'si-text' : ''}>{item.name}</span>
              </button>
            ))}

            <div className="h-6 w-px bg-gray-200 dark:bg-white/10 mx-4"></div>

            <LanguageSelector />

            <button
              onClick={() => window.dispatchEvent(new CustomEvent('toggle-search'))}
              className="p-3 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-all"
            >
              <Search size={20} />
            </button>

            <button
              onClick={() => onNavigate('vault')}
              className={`relative p-3 rounded-full transition-all ${currentPage === 'vault' ? 'bg-rose-500 text-white shadow-lg' : 'text-gray-400 hover:text-rose-500 hover:bg-rose-50'}`}
            >
              <Heart size={20} fill={currentPage === 'vault' ? 'currentColor' : 'none'} />
              {vaultCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-600 text-white text-[10px] font-black flex items-center justify-center rounded-full border-2 border-white dark:border-slate-900 animate-in zoom-in">
                  {vaultCount}
                </span>
              )}
            </button>

            <button
              onClick={toggleDark}
              className="p-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all text-gray-500"
              title="Appearance"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          <div className="xl:hidden flex items-center space-x-2">
            <button onClick={() => window.dispatchEvent(new CustomEvent('toggle-search'))} className="p-3 bg-white/50 dark:bg-gray-800 rounded-2xl text-gray-500">
              <Search size={20} />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-3 bg-white/50 dark:bg-gray-800 backdrop-blur-md rounded-2xl border border-white/50 text-gray-900 dark:text-white focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="xl:hidden mt-4 glass rounded-[2.5rem] p-4 sm:p-6 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsOpen(false);
                  }}
                  className={`flex flex-col items-center justify-center space-y-2 sm:space-y-3 p-4 sm:p-6 rounded-[2rem] transition-all border ${currentPage === item.id
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/20'
                      : 'bg-white/50 dark:bg-slate-800 border-transparent text-gray-600 dark:text-gray-300 hover:border-indigo-100'
                    }`}
                >
                  <div className={currentPage === item.id ? 'text-white' : 'text-indigo-500'}>{item.icon}</div>
                  <span className={`text-[9px] sm:text-[10px] font-black uppercase tracking-widest ${lang === 'si' ? 'si-text' : ''}`}>{item.name}</span>
                </button>
              ))}
              <div className="col-span-2 pt-4 border-t border-gray-100 dark:border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
                <LanguageSelector />
                <div className="flex items-center space-x-2">
                  <button
                    onClick={toggleDark}
                    className="p-4 bg-gray-100 dark:bg-slate-800 rounded-2xl text-gray-500"
                  >
                    {isDark ? <Sun size={20} /> : <Moon size={20} />}
                  </button>
                  <button
                    onClick={() => onNavigate('vault')}
                    className={`p-4 rounded-2xl transition-all ${currentPage === 'vault' ? 'bg-rose-500 text-white shadow-lg' : 'bg-gray-100 dark:bg-slate-800 text-gray-400 hover:text-rose-500'}`}
                  >
                    <Heart size={20} fill={currentPage === 'vault' ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};
