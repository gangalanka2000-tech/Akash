
import React, { useState, useMemo } from 'react';
import { BLOG_POSTS } from '../constants';
import { Search, Hash, MapPin, Globe, ArrowRight } from 'lucide-react';

export const Archive: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    if (!searchQuery) return BLOG_POSTS;
    const lowerQuery = searchQuery.toLowerCase();
    return BLOG_POSTS.filter(post => 
      post.title.toLowerCase().includes(lowerQuery) ||
      (post.location && post.location.toLowerCase().includes(lowerQuery))
    );
  }, [searchQuery]);

  return (
    <div className="bg-transparent min-h-screen pb-32">
      <section className="pt-32 pb-20 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 tracking-tighter">Article Archive.</h1>
          <p className="text-xl text-gray-500 mb-12">Browse our collection of travel guides.</p>
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..." 
              className="w-full pl-16 pr-6 py-6 bg-white border border-gray-100 rounded-3xl focus:ring-4 focus:ring-indigo-500/10 outline-none font-bold"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-[3rem] border border-gray-100 overflow-hidden shadow-sm">
          {filteredPosts.map((post) => (
            <div key={post.id} className="p-8 border-b border-gray-50 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'blog-post', id: post.id } }))}>
              <div className="flex items-center space-x-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${post.location ? 'bg-emerald-500' : 'bg-rose-500'}`}>
                  {post.location ? <MapPin size={20} /> : <Globe size={20} />}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{post.title}</h3>
              </div>
              <ArrowRight size={20} className="text-gray-300" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
