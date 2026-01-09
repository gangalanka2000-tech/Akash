
import React, { useMemo } from 'react';
import { BLOG_POSTS, DESTINATIONS } from '../constants';
import { LayoutGrid, MapPin, Globe, BookOpen, Compass, ArrowRight } from 'lucide-react';

export const SitemapPage: React.FC = () => {
  const localDestinations = useMemo(() => DESTINATIONS.filter(d => d.category === 'Local'), []);
  const intDestinations = useMemo(() => DESTINATIONS.filter(d => d.category === 'International'), []);
  
  const groupedPosts = useMemo(() => {
    const groups: Record<string, typeof BLOG_POSTS> = {};
    BLOG_POSTS.forEach(post => { 
      const letter = post.title.charAt(0).toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(post);
    });
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, []);

  const handleNavigate = (page: string, id?: string) => {
    const detail = id ? { page, id } : page;
    window.dispatchEvent(new CustomEvent('navigate', { detail }));
  };

  return (
    <div className="bg-white min-h-screen py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-20 text-center">
          <div className="inline-flex items-center space-x-3 px-6 py-2 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-[0.4em] mb-8">
            <Compass size={16} />
            <span>Full Digital Asset Index</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-gray-900 tracking-tighter mb-6">
            Site <span className="text-indigo-600">Map.</span>
          </h1>
          <p className="text-xl text-gray-500 font-medium max-w-2xl mx-auto">
            ලිපි 1,000 කින් සමන්විත පූර්ණ දත්ත නාමාවලිය.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
          <section className="space-y-12">
            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center">
                <LayoutGrid className="mr-3 text-indigo-600" /> Navigator
              </h2>
              <ul className="space-y-4">
                {['Home', 'Destinations', 'Blog', 'Tools', 'Emergency', 'Quiz', 'Gallery', 'Voices', 'About', 'Contact', 'Privacy', 'Terms'].map(item => (
                  <li key={item}>
                    <button 
                      onClick={() => handleNavigate(item.toLowerCase())}
                      className="text-gray-500 hover:text-indigo-600 font-bold transition-colors flex items-center group"
                    >
                      <ArrowRight size={14} className="mr-3 opacity-0 group-hover:opacity-100 transition-all" />
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center">
                <MapPin className="mr-3 text-emerald-500" /> Sri Lanka Archive (450)
              </h2>
              <div className="grid grid-cols-1 gap-2 max-h-96 overflow-y-auto pr-4 custom-scrollbar">
                {localDestinations.map(d => (
                  <button 
                    key={d.id}
                    onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'destinations', sub: 'detail', id: d.id } }))}
                    className="text-left text-[11px] font-bold text-gray-500 hover:text-emerald-600 transition-colors"
                  >
                    • {d.name}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="lg:col-span-2">
            <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center">
              <BookOpen className="mr-3 text-rose-500" /> Global Strategy Archive (1,000 Articles Indexed)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {groupedPosts.map(([letter, posts]) => (
                <div key={letter} className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                  <h3 className="text-4xl font-black text-indigo-200 mb-6">{letter}</h3>
                  <ul className="space-y-4">
                    {posts.map(post => (
                      <li key={post.id}>
                        <button 
                          onClick={() => handleNavigate('blog-post', post.id)}
                          className="text-left text-[10px] font-bold text-gray-600 hover:text-indigo-600 transition-all line-clamp-2 leading-relaxed"
                        >
                          {post.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
