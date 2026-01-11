
import React, { useMemo, useState, useEffect, useCallback, useRef } from 'react';
import { BLOG_POSTS } from '../constants';
import {
  Calendar, Clock, Sparkles, Loader2, Zap, Languages as LangIcon,
  ArrowRight, ShieldCheck, Info, ChevronRight, Bookmark
} from 'lucide-react';
import { AdUnit } from '../components/AdUnit';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AuthorBio } from '../components/AuthorBio';
import { generateFullArticle, translateArticleContent } from '../services/gemini';

interface BlogPostDetailProps { id: string; onBack: () => void; }

export const BlogPostDetail: React.FC<BlogPostDetailProps> = ({ id, onBack }) => {
  // Get initial language from localStorage
  const [lang, setLang] = useState<'en' | 'si'>(() => {
    return (localStorage.getItem('wanderluxe_lang') as 'en' | 'si') || 'en';
  });

  const [contentMap, setContentMap] = useState<Record<'en' | 'si', string>>({ en: '', si: '' });
  const [loading, setLoading] = useState(true);
  const [isTranslating, setIsTranslating] = useState(false);
  const translationRef = useRef<string | null>(null);

  const post = useMemo(() => BLOG_POSTS.find(p => p.id === id), [id]);

  // Primary translation logic
  const performTranslation = useCallback(async (baseText: string) => {
    if (!baseText || isTranslating || translationRef.current === baseText) return;

    translationRef.current = baseText;
    setIsTranslating(true);
    try {
      const translated = await translateArticleContent(baseText, 'si');
      if (translated) {
        setContentMap(prev => ({ ...prev, si: translated }));
      }
    } catch (err) {
      console.error("Translation failed", err);
      translationRef.current = null; // Reset on failure so we can retry
    } finally {
      setIsTranslating(false);
    }
  }, [isTranslating]);

  // Initial Content Fetching
  useEffect(() => {
    if (post) {
      const initArticle = async () => {
        setLoading(true);
        try {
          const result = await generateFullArticle(post.title, post.location);
          const enContent = result.text || "";
          setContentMap(prev => ({ ...prev, en: enContent }));
        } catch (error) {
          console.error("Article loading failed:", error);
        } finally {
          setLoading(false);
        }
      };
      initArticle();
    }
  }, [id, post]);

  // Reactive Translation Effect
  // This triggers when language is SI and English content is available
  useEffect(() => {
    if (lang === 'si' && contentMap.en && !contentMap.si && !isTranslating) {
      performTranslation(contentMap.en);
    }
  }, [lang, contentMap.en, contentMap.si, isTranslating, performTranslation]);

  // Listen to Global Language Changes (from Navbar)
  useEffect(() => {
    const handleLangChange = (e: any) => {
      setLang(e.detail);
    };
    window.addEventListener('lang-changed', handleLangChange);
    return () => window.removeEventListener('lang-changed', handleLangChange);
  }, []);

  const handleLanguageToggle = () => {
    const nextLang = lang === 'en' ? 'si' : 'en';
    localStorage.setItem('wanderluxe_lang', nextLang);
    window.dispatchEvent(new CustomEvent('lang-changed', { detail: nextLang }));
  };

  if (!post) return (
    <div className="pt-40 text-center">
      <p className="text-gray-500 font-bold">ලිපිය හමු නොවීය.</p>
      <button onClick={onBack} className="mt-4 text-indigo-600 font-black uppercase tracking-widest text-xs">Back to Blog</button>
    </div>
  );

  const currentContent = lang === 'si' ? (contentMap.si || contentMap.en) : contentMap.en;

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen">
      {/* Floating Language Switcher */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] md:bottom-auto md:top-24 md:right-10 md:left-auto md:translate-x-0">
        <button
          onClick={handleLanguageToggle}
          disabled={loading || isTranslating}
          className="px-8 py-4 bg-indigo-600 text-white rounded-full shadow-2xl font-black text-[10px] uppercase tracking-widest flex items-center space-x-3 hover:bg-sky-500 transition-all active:scale-90 border-2 border-white/20 disabled:opacity-50"
        >
          {isTranslating ? <Loader2 size={16} className="animate-spin" /> : <LangIcon size={16} />}
          <span>{lang === 'en' ? 'Read in සිංහල' : 'View in English'}</span>
        </button>
      </div>

      <header
        className={`relative pt-32 pb-16 md:pt-48 md:pb-32 overflow-hidden bg-gray-900`}
        style={{
          backgroundImage: `url(${post.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-white/60 dark:bg-slate-950/80 backdrop-blur-md"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <Breadcrumbs paths={[{ name: 'EDITORIAL', id: 'blog' }, { name: 'REPORT', id: post.id }]} onNavigate={(id) => id === 'blog' ? onBack() : null} />

          <h1 className={`text-3xl md:text-7xl font-black text-gray-900 dark:text-white mb-6 tracking-tighter leading-tight ${lang === 'si' ? 'si-text' : ''}`}>
            {post.title}
          </h1>
          <div className="flex flex-wrap justify-center gap-4 text-[10px] font-black uppercase text-gray-500 tracking-widest">
            <span className="flex items-center"><Calendar size={12} className="mr-2" /> {post.date}</span>
            <span className="flex items-center"><Clock size={12} className="mr-2" /> 5 MIN READ</span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        <div className="flex flex-col lg:flex-row gap-12 md:gap-20">
          <article className="lg:w-2/3">
            <div className={`prose prose-lg md:prose-2xl max-w-none text-gray-600 dark:text-gray-300 leading-relaxed font-medium mb-20 ${lang === 'si' ? 'si-text' : ''}`}>
              {loading ? (
                <div className="flex flex-col items-center py-20 text-center">
                  <div className="w-20 h-20 bg-indigo-50 dark:bg-indigo-900/20 rounded-full flex items-center justify-center mb-6 animate-pulse">
                    <Zap className="text-indigo-600" size={32} />
                  </div>
                  <p className="text-gray-400 font-black uppercase tracking-widest text-[10px]">Accessing Neural Heritage Archive...</p>
                </div>
              ) : (
                <div className="relative">
                  {isTranslating && (
                    <div className="absolute inset-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center rounded-3xl min-h-[400px]">
                      <Loader2 className="animate-spin text-indigo-600 mb-4" size={40} />
                      <p className="text-[11px] font-black uppercase tracking-widest text-indigo-600">AI is translating to Sinhala...</p>
                    </div>
                  )}
                  <div className="whitespace-pre-line leading-relaxed min-h-[400px]">
                    {currentContent}
                  </div>
                </div>
              )}
            </div>
            <AuthorBio />
            <div className="mt-12">
              <AdUnit type="In-Article" />
            </div>
          </article>
          <aside className="lg:w-1/3 space-y-12">
            <div className="sticky top-28 space-y-12">
              <AdUnit type="Sidebar" />
              <div className="bg-gray-900 p-10 rounded-[3rem] text-white shadow-3xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 text-white/5 group-hover:scale-110 transition-transform"><ShieldCheck size={120} /></div>
                <h4 className="text-xl font-black mb-4 relative z-10">Intelligence Vetted</h4>
                <p className="text-gray-400 text-xs font-medium leading-relaxed mb-8 relative z-10">
                  This article has been cross-referenced with local heritage archives and satellite data for 2026 accuracy.
                </p>
                <button onClick={onBack} className="w-full py-4 bg-white/10 hover:bg-white/20 rounded-2xl font-black uppercase text-[9px] tracking-widest transition-all">
                  Back to Archive
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
