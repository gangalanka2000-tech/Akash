
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Blog } from './pages/Blog';
import { Tools } from './pages/Tools';
import { Gallery } from './pages/Gallery';
import { Archive } from './pages/Archive';
import { BlogPostDetail } from './pages/BlogPostDetail';
import { Emergency } from './pages/Emergency';
import { Destinations } from './pages/Destinations';
import { Vault } from './pages/Vault';
import { Quiz } from './pages/Quiz';
import { SitemapPage } from './pages/SitemapPage';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { VisitorVoices } from './pages/VisitorVoices';
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';
import { Disclaimer } from './pages/Disclaimer';
import { CookiePolicy } from './pages/CookiePolicy';
import { Hotels } from './pages/Hotels';
import { InteractiveMap } from './pages/InteractiveMap';
import { Cinematic } from './pages/Cinematic';
import { Events } from './pages/Events';
import { PublisherHub } from './pages/PublisherHub';
import { Changelog } from './pages/Changelog';
import { CookieConsent } from './components/CookieConsent';
import { LiveGuide } from './components/LiveGuide';
import { TextConcierge } from './components/TextConcierge';
import { SearchOverlay } from './components/SearchOverlay';
import { Sparkles as SparklesIcon, ShieldCheck as ShieldIcon, Zap as ZapIcon, BookOpen as BookIcon } from 'lucide-react';
import { DESTINATIONS } from './constants';
import { DestinationDetail } from './components/DestinationDetail';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(() => sessionStorage.getItem('wl_page') || 'home');
  const [selectedPostId, setSelectedPostId] = useState<string | null>(() => sessionStorage.getItem('wl_post_id'));
  const [selectedDestId, setSelectedDestId] = useState<string | null>(() => sessionStorage.getItem('wl_dest_id'));
  const [lang, setLang] = useState<'en' | 'si'>(() => (localStorage.getItem('wanderluxe_lang') as 'en' | 'si') || 'en');
  
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    sessionStorage.setItem('wl_page', currentPage);
    if (selectedPostId) sessionStorage.setItem('wl_post_id', selectedPostId);
    else sessionStorage.removeItem('wl_post_id');
    
    if (selectedDestId) sessionStorage.setItem('wl_dest_id', selectedDestId);
    else sessionStorage.removeItem('wl_dest_id');
  }, [currentPage, selectedPostId, selectedDestId]);

  useEffect(() => {
    const handleLangChange = (e: any) => setLang(e.detail);
    window.addEventListener('lang-changed', handleLangChange);
    return () => window.removeEventListener('lang-changed', handleLangChange);
  }, []);

  const handlePageChange = useCallback((page: string) => {
    setCurrentPage(page);
    setSelectedPostId(null);
    setSelectedDestId(null);
    setIsSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const handleNavigate = (e: any) => {
      if (e.detail) {
        if (typeof e.detail === 'object') {
          if (e.detail.page === 'blog-post') {
            setSelectedPostId(e.detail.id);
            setCurrentPage('blog-post');
          } else if (e.detail.page === 'destinations' && e.detail.sub === 'detail') {
            setSelectedDestId(e.detail.id);
            setCurrentPage('destinations');
          } else if (e.detail.page) {
            handlePageChange(e.detail.page);
          }
        } else {
          handlePageChange(e.detail);
        }
      }
    };
    window.addEventListener('navigate', handleNavigate);
    window.addEventListener('toggle-search', () => setIsSearchOpen(prev => !prev));
    return () => {
      window.removeEventListener('navigate', handleNavigate);
    };
  }, [handlePageChange]);

  const pageContent = useMemo(() => {
    if (currentPage === 'blog-post' && selectedPostId) {
      return <BlogPostDetail id={selectedPostId} onBack={() => handlePageChange('blog')} />;
    }
    if (currentPage === 'destinations' && selectedDestId) {
      const dest = DESTINATIONS.find(d => d.id === selectedDestId);
      if (dest) return <DestinationDetail destination={dest} onBack={() => {
        setSelectedDestId(null);
        handlePageChange('destinations');
      }} />;
    }
    
    switch (currentPage) {
      case 'home': return <Home />;
      case 'map': return <InteractiveMap />;
      case 'destinations': return <Destinations />;
      case 'gallery': return <Gallery />;
      case 'archive': return <Archive />;
      case 'blog': return <Blog />;
      case 'tools': return <Tools />;
      case 'emergency': return <Emergency />;
      case 'vault': return <Vault />;
      case 'quiz': return <Quiz />;
      case 'sitemap': return <SitemapPage />;
      case 'about': return <About />;
      case 'contact': return <Contact />;
      case 'voices': return <VisitorVoices />;
      case 'privacy': return <Privacy />;
      case 'terms': return <Terms />;
      case 'disclaimer': return <Disclaimer />;
      case 'cookies': return <CookiePolicy />;
      case 'hotels': return <Hotels />;
      case 'cinematic': return <Cinematic />;
      case 'events': return <Events />;
      case 'publisher': return <PublisherHub />;
      case 'changelog': return <Changelog />;
      default: return <Home />;
    }
  }, [currentPage, selectedPostId, selectedDestId, handlePageChange]);

  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'dark' : ''}`}>
      <Navbar onNavigate={handlePageChange} currentPage={currentPage} />
      <main className="flex-grow">{pageContent}</main>
      <Footer onNavigate={handlePageChange} />
      <div className="bg-gray-950 py-4 overflow-hidden border-t border-white/5">
        <div className="flex animate-marquee whitespace-nowrap text-white font-black text-[10px] uppercase tracking-widest space-x-12">
          <span className="flex items-center text-sky-400"><SparklesIcon size={14} className="mr-2" /> AI POWERED HERITAGE GUIDE</span>
          <span className="flex items-center text-rose-400"><ShieldIcon size={14} className="mr-2" /> VERIFIED SAFETY PROTOCOLS</span>
          <span className="flex items-center text-emerald-400"><BookIcon size={14} className="mr-2" /> 1,000+ STRATEGIC ARTICLES INDEXED</span>
          <span className="flex items-center text-amber-400"><ZapIcon size={14} className="mr-2" /> REAL-TIME TRAVEL INTELLIGENCE</span>
        </div>
      </div>
      {isSearchOpen && <SearchOverlay onClose={() => setIsSearchOpen(false)} />}
      <TextConcierge />
      <LiveGuide />
      <CookieConsent />
    </div>
  );
};

export default App;
